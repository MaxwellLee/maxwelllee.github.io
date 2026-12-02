import {restoreCityCoordinates} from './city-coordinates.mjs';

async function request(path) {
  const response = await fetch(path);
  if (!response.ok) throw Error(path + ' (' + response.status + ')');
  return response;
}

async function loadCity() {
  if ('DecompressionStream' in window) {
    try {
      const parts = await (await request('./data/parts.json')).json();
      let complete = 0;
      const buffers = await Promise.all(parts.map(async file => {
        const buffer = await (await request('./data/' + file)).arrayBuffer();
        complete++;
        document.getElementById('loadmsg').textContent = '读取深圳地图 ' + complete + ' / ' + parts.length;
        return buffer;
      }));
      const stream = new Blob(buffers).stream().pipeThrough(new DecompressionStream('gzip'));
      return restoreCityCoordinates(await new Response(stream).json());
    } catch (error) {
      console.warn('切换至完整地图文件。', error);
    }
  }
  return (await request('./city.json')).json();
}

// Start downloading alongside the renderer. The game presents any startup error once it is ready.
export const cityDownload = loadCity();
cityDownload.catch(() => {});
