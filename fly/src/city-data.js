import {restoreCityCoordinates} from './city-coordinates.mjs';

const base = './data/regions/';
async function json(file, compressed = false) {
  const response = await fetch(base + file);
  if (!response.ok) throw Error(file + ' (' + response.status + ')');
  if (!compressed) return response.json();
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes[0] === 31 && bytes[1] === 139) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).json();
  }
  // Some hosts already remove the gzip transport layer before handing data to fetch.
  return JSON.parse(new TextDecoder().decode(bytes));
}
async function loadPacket(file) {
  if ('DecompressionStream' in globalThis) {
    try { return restoreCityCoordinates(await json(file + '.gz', true)); }
    catch (error) { console.warn('使用同一街区的普通 JSON。', file, error); }
  }
  return restoreCityCoordinates(await json(file));
}
export const cityDownload = json('index.json').then(({launch}) => loadPacket(launch)).then(city => {
  restoreCityCoordinates(city.overview);
  return city;
});
cityDownload.catch(() => {});

// Keep detail requests within a flight's vicinity. A failed transfer leaves the known area playable.
export function streamCity(manifest, getPosition, install) {
  const {size, originX, originZ, tiles} = manifest;
  const pending = new Map(), ready = new Set([manifest.start]), failed = new Map();
  const cell = (x,z) => Math.floor((x-originX)/size) + ',' + Math.floor((z-originZ)/size);
  function passable(x,z) { const key=cell(x,z); return !tiles[key] || ready.has(key); }
  let installing = Promise.resolve(), blocking;
  function start(key) {
    if (pending.has(key) || performance.now() < (failed.get(key)||0)) return;
    const [i,j]=key.split(',').map(Number);
    const district = {key,i,j,x:originX+size*i,z:originZ+size*j};
    pending.set(key,true);
    loadPacket(tiles[key]).then(data=>{
      const next = installing.then(()=>install(data,district));
      installing = next.catch(()=>{});
      return next;
    }).then(()=>{
      ready.add(key);failed.delete(key);
    }).catch(err=>{
      failed.set(key,performance.now()+4000);console.warn('街区暂未载入，将自动重试。',key,err);
    }).finally(()=>{pending.delete(key);});
  }
  function prioritise(x,z) {
    blocking = cell(x,z);
    // Reserve a second slot for the requested crossing if a neighbouring sector is already in flight.
    if (!ready.has(blocking) && pending.size < 2) start(blocking);
  }
  function pump() {
    if (blocking && !ready.has(blocking)) { if (pending.size < 2) start(blocking); return; }
    blocking = undefined;
    if (document.hidden || pending.size) return;
    const p=getPosition();
    let nearest, least=Infinity;
    for(const key of Object.keys(tiles)){
      if(ready.has(key) || performance.now() < (failed.get(key)||0)) continue;
      const [i,j]=key.split(',').map(Number),x=originX+size*i,z=originZ+size*j;
      const dist=Math.hypot(Math.max(x-p.x,0,p.x-x-size),Math.max(z-p.z,0,p.z-z-size));
      if(dist<4700 && dist<least){least=dist; nearest={key,i,j,x,z};}
    }
    if(!nearest)return;
    start(nearest.key);
  }
  const timer=setInterval(pump,350);
  return {passable,prioritise,ready,pending,stop:()=>clearInterval(timer)};
}
