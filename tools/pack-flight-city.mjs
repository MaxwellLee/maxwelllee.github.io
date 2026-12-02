import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {forEachCityLine} from '../fly/src/city-coordinates.mjs';

const city = JSON.parse(readFileSync(new URL('../fly/city.json', import.meta.url), 'utf8'));
const output = new URL('../fly/data/regions/', import.meta.url);
mkdirSync(output, {recursive:true});
const size = 3200, originX = -1600, originZ = -1100;
const keys = ['buildings','roads','areas','waterLines','rails'];
const empty = () => Object.fromEntries(keys.map(key=>[key,[]]));
const starter = {...city,...empty()}, tiles = new Map();
const overview = {...empty(), roadClasses:city.roadClasses,sea:city.sea,bounds:city.bounds};
const names = [];
const spatialKey = (x,z) => Math.floor((x-originX)/size)+','+Math.floor((z-originZ)/size);
const bounds = points => {
  let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity,x=0,z=0;
  for(let i=0;i<points.length;i+=2){
    x+=points[i];z+=points[i+1];x0=Math.min(x0,points[i]);x1=Math.max(x1,points[i]);z0=Math.min(z0,points[i+1]);z1=Math.max(z1,points[i+1]);
  }
  return {x:x/(points.length/2),z:z/(points.length/2),x0,x1,z0,z1};
};
function simplify(points,tolerance) {
  // Douglas-Peucker line generalization in local metres, for the distant ground texture.
  const last=points.length-2;
  if(last<4)return [...points];
  const keep=new Set([0,last]), stack=[[0,last]];
  while(stack.length){
    const [a,b]=stack.pop(),dx=points[b]-points[a],dz=points[b+1]-points[a+1],len=dx*dx+dz*dz;
    let best=tolerance*tolerance,at=-1;
    for(let i=a+2;i<b;i+=2){
      const x=points[i]-points[a],z=points[i+1]-points[a+1];
      const t=len?Math.max(0,Math.min(1,(x*dx+z*dz)/len)):0;
      const d=(x-t*dx)**2+(z-t*dz)**2;
      if(d>best){best=d;at=i;}
    }
    if(at>=0){keep.add(at);stack.push([a,at],[at,b]);}
  }
  return [...keep].sort((a,b)=>a-b).flatMap(i=>[Math.round(points[i]),Math.round(points[i+1])]);
}
for(const key of keys) for(const feature of city[key]){
  const line=key==='buildings'?feature[4][0]:key==='roads'?feature[4]:key==='areas'?feature[1][0]:feature[1];
  const b=bounds(line), cell=spatialKey(b.x,b.z);
  const touchesStart=b.x0<=originX+size && b.x1>=originX && b.z0<=originZ+size && b.z1>=originZ;
  const special=key==='buildings' && (feature[1]>=95 ||
    b.x>-13250 && b.x< -13020 && b.z>-100 && b.z<2040 ||
    b.x>-12425 && b.x< -12255 && b.z>-4190 && b.z< -4105);
  if(touchesStart || special) starter[key].push(feature);
  else{
    if(!tiles.has(cell))tiles.set(cell,empty());
    tiles.get(cell)[key].push(feature);
    if(key==='buildings' && feature[5])names.push([feature[5],Math.round(b.x*10)/10,Math.round(b.z*10)/10,feature[1]]);
  }
  if(key==='roads' && ['motorway','trunk','primary','secondary'].includes(city.roadClasses[feature[0]])){
    overview.roads.push([feature[0],feature[1],feature[2],feature[3],simplify(line,35)]);
  }
  if(key==='areas' && (b.x1-b.x0)*(b.z1-b.z0)>90000){
    const rings=feature[1].map(points=>simplify(points,25)).filter(points=>points.length>=6);
    if(rings.length)overview.areas.push([feature[0],rings]);
  }
  if(key==='waterLines'&& feature[0]>=10)overview.waterLines.push([feature[0],simplify(line,25)]);
}
function pack(data) {
  forEachCityLine(data,points=>{
    let x=0,z=0;
    for(let i=0;i<points.length;i+=2){
      const nextX=Math.round(points[i]*10),nextZ=Math.round(points[i+1]*10);
      points[i]=nextX-x;points[i+1]=nextZ-z;x=nextX;z=nextZ;
    }
  });
}
function save(prefix, data){
  const text=JSON.stringify(data), hash=createHash('sha256').update(text).digest('hex').slice(0,16);
  const file=prefix+'-'+hash+'.json';
  writeFileSync(new URL(file,output),text);
  writeFileSync(new URL(file+'.gz',output),gzipSync(text,{level:9}));return file;
}
const manifest={size,originX,originZ,start:'0,0',tiles:{}};
for(const [cell,data] of tiles){pack(data);manifest.tiles[cell]=save('area',data);}
pack(starter);pack(overview);starter.overview=overview;starter.namedBuildings=names;
starter.regions=manifest;
const initial=save('launch',starter);
writeFileSync(new URL('index.json',output),JSON.stringify({launch:initial})+'\n');
console.log(initial,starter.buildings.length,starter.roads.length,Object.keys(manifest.tiles).length,names.length);
