import {restoreCityCoordinates} from './city-coordinates.mjs';

const base = './data/regions/';
async function readJson(file, compressed, signal, progress, cache) {
  const response = await fetch(base + file, {signal,cache});
  if (!response.ok) throw Error(file + ' (' + response.status + ')');
  progress();
  const body = response.body && typeof TransformStream !== 'undefined'
    ? new Response(response.body.pipeThrough(new TransformStream({
        transform(chunk, controller) { progress(); controller.enqueue(chunk); }
      })))
    : response;
  if (!compressed) return body.json();
  const bytes = new Uint8Array(await body.arrayBuffer());
  if (bytes[0] === 31 && bytes[1] === 139) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).json();
  }
  // Some hosts already remove the gzip transport layer before handing data to fetch.
  return JSON.parse(new TextDecoder().decode(bytes));
}
async function json(file, compressed = false, signal, timeout = 60000, cache = 'default') {
  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (signal?.aborted) cancel();
  else signal?.addEventListener('abort', cancel, {once:true});
  // Reset on received bytes so a slow but progressing transfer can finish.
  let timer;
  const progress = () => { clearTimeout(timer); timer = setTimeout(cancel, timeout); };
  progress();
  try {
    return await readJson(file, compressed, controller.signal, progress, cache);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }
}
async function loadPacket(file, signal, timeout, cache) {
  if ('DecompressionStream' in globalThis) {
    try { return restoreCityCoordinates(await json(file + '.gz', true, signal, timeout, cache)); }
    catch (error) { if (signal?.aborted) throw error; }
  }
  return restoreCityCoordinates(await json(file, false, signal, timeout, cache));
}
export const cityDownload = json('index.json').then(({launch}) => loadPacket(launch)).then(city => {
  restoreCityCoordinates(city.overview);
  return city;
});
cityDownload.catch(() => {});

// The overview covers the world throughout flight. Detail follows the rider independently.
export function streamCity(manifest, getPosition, install, getVelocity) {
  const {size, originX, originZ, tiles} = manifest;
  const pending = new Map(), ready = new Set([manifest.start]), failed = new Map();
  const cell = (x,z) => Math.floor((x-originX)/size) + ',' + Math.floor((z-originZ)/size);
  const districts = Object.keys(tiles).map(key => {
    const [i,j] = key.split(',').map(Number);
    return {key,i,j,x:originX+size*i,z:originZ+size*j};
  });
  const distance = (area,p) => Math.hypot(Math.max(area.x-p.x,0,p.x-area.x-size),Math.max(area.z-p.z,0,p.z-area.z-size));
  let installing = Promise.resolve(), stopped = false;
  function status(x,z) {
    const key = cell(x,z);
    if (!tiles[key] || ready.has(key)) return '';
    return failed.has(key) ? '街区重试中' : '街区简图';
  }
  function start(district) {
    const {key} = district;
    const request = {district, controller:new AbortController(), downloaded:false};
    pending.set(key,request);
    loadPacket(tiles[key],request.controller.signal,15000,failed.has(key) ? 'reload' : 'default').then(data=>{
      request.downloaded = true;
      const next = installing.then(()=>{
        if (!stopped) return install(data,district);
      });
      installing = next.catch(()=>{});
      return next;
    }).then(()=>{
      if (!stopped) ready.add(key);
      failed.delete(key);
    }).catch(err=>{
      if (request.controller.signal.aborted) return;
      const delay = Math.min((failed.get(key)?.delay || 1000) * 2, 30000);
      failed.set(key,{delay, after:performance.now()+delay});
      console.warn('街区暂未载入，将自动重试。',key,err);
    }).finally(()=>{pending.delete(key);});
  }
  function pump(aim) {
    if (stopped || document.hidden) return;
    const p = getPosition(), v = getVelocity?.();
    const lead = v ? Math.min(6, size*.65/Math.max(1, Math.hypot(v.x,v.z))) : 0;
    const ahead = aim || {x:p.x+(v?.x || 0)*lead,z:p.z+(v?.z || 0)*lead};
    const here = cell(p.x,p.z), next = cell(ahead.x,ahead.z);
    for (const request of pending.values()) {
      if (!request.downloaded && distance(request.district,p)>4700 && request.district.key!==next) request.controller.abort();
    }
    if (pending.size >= 2) return;
    const now = performance.now();
    let closest, best = Infinity;
    for (const district of districts) {
      const {key} = district;
      if (ready.has(key) || pending.has(key) || now < (failed.get(key)?.after || 0)) continue;
      const dist = distance(district,p);
      if (dist > 4700 && key !== next) continue;
      const score = key===here ? -2 : key===next ? -1 : Math.min(dist, distance(district,ahead));
      if (score < best) { best=score; closest=district; }
    }
    // Allow another useful transfer alongside a slow current district; never pin the queue to an old crossing.
    if (closest) start(closest);
  }
  const reconnect = () => { for (const failure of failed.values()) failure.after=0; pump(); };
  window.addEventListener('online',reconnect);
  const timer = setInterval(pump,350);
  return {status,ready,pending,passable:(x,z)=>!status(x,z),prioritise:(x,z)=>pump({x,z}),stop(){
    stopped=true; clearInterval(timer); window.removeEventListener('online',reconnect);
    for (const request of pending.values()) request.controller.abort();
  }};
}
