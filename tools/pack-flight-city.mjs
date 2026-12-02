import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {forEachCityLine} from '../fly/src/city-coordinates.mjs';

const source = new URL('../fly/city.json', import.meta.url);
const output = new URL('../fly/data/', import.meta.url);
const city = JSON.parse(readFileSync(source, 'utf8'));
forEachCityLine(city, points => {
  let x = 0, z = 0;
  for (let i = 0; i < points.length; i += 2) {
    const nextX = Math.round(points[i] * 10);
    const nextZ = Math.round(points[i + 1] * 10);
    if (nextX / 10 !== points[i] || nextZ / 10 !== points[i + 1]) throw Error('Unexpected map precision');
    points[i] = nextX - x;
    points[i + 1] = nextZ - z;
    x = nextX;
    z = nextZ;
  }
});
const data = gzipSync(JSON.stringify(city), {level:9});
const partSize = 768 * 1024;
mkdirSync(output, {recursive:true});
const parts = [];
for (let i = 0; i < data.length; i += partSize) {
  const part = data.subarray(i, i + partSize);
  const key = createHash('sha256').update(part).digest('hex').slice(0,16) + '.bin';
  writeFileSync(new URL(key, output), part);
  parts.push(key);
}
writeFileSync(new URL('parts.json', output), JSON.stringify(parts) + '\n');
console.log(parts.length, 'parts,', data.length, 'compressed bytes');
