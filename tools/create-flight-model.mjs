// Editable source for the original Fuyao flight model. Run with Node from any directory.
import { mkdirSync, writeFileSync } from "node:fs";

const tau = 2 * Math.PI;
const step = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const add = (a, b) => a.map((v, i) => v + b[i]);
const sub = (a, b) => a.map((v, i) => v - b[i]);
const scale = (a, s) => a.map(v => v * s);
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const unit = a => scale(a, 1 / (Math.hypot(...a) || 1));
// Author in aircraft coordinates (forward, port, up), export glTF (+Z forward, +Y up).
const gltf = ([x,y,z]) => [y,z,x];
const colors = {
  titanium: ["81939a", .64, .29], edge: ["e6ebdd", .63, .25], carbon: ["39454c", .19, .48],
  enamel: ["dfddc9", .22, .34], copper: ["c78147", .65, .33], rubber: ["232d32", .05, .74],
  lamp: ["99f9e3", .15, .30, [.19,.78,.63]], leather: ["495551", .02, .74],
  orange: ["bc5b35", .03, .65], visor: ["324f5a", .62, .16],
};
const materialNames = Object.keys(colors);
function linear(s) {
  const v = parseInt(s, 16) / 255;
  return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
}
const materials = Object.entries(colors).map(([name, [hex, metallicFactor, roughnessFactor, emission]]) => ({
  name, pbrMetallicRoughness: { baseColorFactor: [...hex.match(/../g).map(linear),1], metallicFactor, roughnessFactor },
  ...(emission ? { emissiveFactor: emission } : {}),
}));

const hull = new Map(), rider = new Map(), impeller = new Map();
let target = hull;
// Keep a single indexed primitive per finish. Duplicate vertices only at deliberate creases.
function surface(mat, points, triangles) {
  if (!target.has(mat)) target.set(mat, { p: [], n: [], i: [] });
  const mesh = target.get(mat), first = mesh.p.length / 3;
  const normals = points.map(() => [0,0,0]);
  for (const tri of triangles) {
    const [a,b,c] = tri;
    const n = cross(sub(points[b],points[a]),sub(points[c],points[a]));
    for (const i of tri) normals[i] = add(normals[i],n);
    mesh.i.push(first+a, first+b, first+c);
  }
  points.forEach((p,i) => { mesh.p.push(...gltf(p)); mesh.n.push(...gltf(unit(normals[i]))); });
}
function face(mat,p) {
  const center=scale(p.reduce(add,[0,0,0]),1/p.length);
  surface(mat,[center,...p],step(p.length,i=>[0,i+1,(i+1)%p.length+1]));
}
function skin(mat,rings,closed=true) {
  const n = rings[0].length, triangles = [];
  for (let r=1; r<rings.length; r++) for (let i=0; i < n-(closed ? 0 : 1); i++) {
    const a=(r-1)*n+i, b=(r-1)*n+(i+1)%n;
    triangles.push([a,b,b+n], [a,b+n,a+n]);
  }
  surface(mat,rings.flat(),triangles);
}
function oval(row, n=24) {
  const [z,x,y,rx,ry] = row;
  return step(n,i => [x+rx*Math.cos(tau*i/n), y+ry*Math.sin(tau*i/n), z]);
}
function form(mat,rows,n=24) {
  const rings=rows.map(row=>oval(row,n));
  skin(mat,rings); face(mat,rings[0].slice().reverse()); face(mat,rings.at(-1));
}
function strut(mat,a,b,r1,r2=r1,n=12, squash=1) {
  const axis = unit(sub(b,a));
  const u = unit(cross(Math.abs(axis[2])>.8 ? [0,1,0] : [0,0,1],axis)), v = cross(axis,u);
  const ring=(c,r)=>step(n,i=>add(c,add(scale(u,r*Math.cos(tau*i/n)),scale(v,r*squash*Math.sin(tau*i/n)))));
  const start=ring(a,r1), end=ring(b,r2);
  skin(mat,[start,end]); face(mat,start.reverse()); face(mat,end);
}
// Each face of the blade gets its own normal: steel cutting edge, broad bevel and raised spine.
const stations = [[-1.32,.20,.108],[-.83,.41,.137],[.25,.355,.132],[.92,.30,.098],[2.74,.116,.045],[3.56,.008,.012]];
function bladeSection([x,w,h]) {
  return [[0,-.68], [.66,-.58], [1,-.12], [1,0], [.74,.48], [.17,.81], [0,1], [-.17,.81], [-.74,.48], [-1,0], [-1,-.12], [-.66,-.58]]
    .map(([y,z])=>[x,y*w,h*z]);
}
const blade=stations.map(bladeSection);
const faces=["carbon","titanium","edge","edge","titanium","enamel","enamel","titanium","edge","edge","titanium","carbon"];
for (let j=0;j<faces.length;j++) {
  const k=(j+1)%faces.length;
  skin(faces[j],blade.map(r=>[r[j],r[k]]),false);
}
face("carbon",blade[0].slice().reverse()); face("edge",blade.at(-1));
// Flush recessed rails and a fine brass pinstripe on each bevel.
for (const sign of [-1,1]) for (const [offset,width,mat] of [[.54,.068,"carbon"],[.53,.013,"lamp"],[.78,.016,"copper"]]) {
  const zAt=t=> t<.74 ? .81-(t-.17)*(.33/.57) : .48-(t-.74)*(.48/.26);
  const strip=stations.slice(1,-1).map(([x,w,h])=>[offset+width/2,offset-width/2].map(t=>[x,sign*t*w,zAt(t)*h+.0014]));
  if(sign<0) strip.forEach(r=>r.reverse());
  skin(mat,strip,false);
}
// Longitudinal cowlings with chamfered corners, used for the wing roots and the footboard.
function fairing(mat, rows) {
  const rings = rows.map(([x,y,z,w,h])=>[[0,-1],[.75,-1],[1,-.44],[1,.40],[.72,1],[-.72,1],[-1,.40],[-1,-.44],[-.75,-1]]
    .map(([sy,sz])=>[x,y+sy*w,z+sz*h]));
  for(let i=0;i<rings[0].length;i++) skin(mat,rings.map(r=>[r[i],r[(i+1)%r.length]]),false);
  face(mat,rings[0].slice().reverse()); face(mat,rings.at(-1));
}
fairing("carbon",[[-1.91,0,.018,.072,.063],[-1.45,0,.015,.171,.104],[-.82,0,.035,.28,.135],[.26,0,.105,.218,.061],[.65,0,.112,.115,.036]]);
fairing("rubber",[[-.86,0,.152,.165,.024],[-.70,0,.165,.25,.027],[.30,0,.157,.193,.029],[.49,0,.151,.10,.012]]);
for(let i=0;i<11;i++) {
  const x=-.70+i*.096, w=.216-Math.max(0,x+.25)*.089;
  strut("titanium",[x,-w,.190],[x,w,.190],.008,.008,6);
}
for(const s of [-1,1]) {
  fairing("titanium",[[-1.52,s*.568,.022,.033,.046],[-1.31,s*.536,.032,.114,.060],[-.76,s*.21,.037,.149,.085],[-.43,s*.22,.015,.055,.04]]);
  fairing("enamel",[[-1.48,s*.569,.083,.024,.013],[-1.25,s*.504,.091,.062,.021],[-.73,s*.235,.104,.068,.026]]);
  fairing("carbon",[[.02,s*.30,.024,.126,.059],[.37,s*.365,.023,.104,.055],[.63,s*.464,.006,.026,.041],[.79,s*.49,.004,.030,.035]]);
}
const ducts=[[-1.53,.84,.30],[-1.53,-.84,.30],[.64,.64,.207],[.64,-.64,.207]];
function duct(x,y,r) {
  const n=48;
  // A rounded inlet lip, dark recessed liner, and lower exhaust ring. The bore is open.
  const profile=[[.84,-.30],[.92,-.36],[.98,-.26],[1,.03],[.98,.22],[.92,.28],[.80,.28],[.75,.21],[.74,-.16],[.80,-.30],[.84,-.30]];
  const finish=["carbon","titanium","carbon","enamel","enamel","copper","edge","carbon","titanium","carbon"];
  const rings=profile.map(([rad,h])=>oval([h*r,x,y,rad*r,rad*r],n));
  for(let i=0;i<finish.length;i++) skin(finish[i],[rings[i],rings[i+1]]);
  for(let i=0;i<4;i++) {
    const t=tau*(i+.5)/4, c=Math.cos(t), s=Math.sin(t);
    strut("carbon",[x+c*r*.16,y+s*r*.16,-r*.17],[x+c*r*.78,y+s*r*.78,-r*.22],r*.047,r*.031,8);
    form("carbon",[[r*.276,x+c*r*.86,y+s*r*.86,.013,.013],[r*.29,x+c*r*.86,y+s*r*.86,.011,.011]],8);
  }
}
ducts.forEach(d=>duct(...d));
// Deflected airfoil shape on the seven turbine vanes; all four fans reuse this unit mesh.
target=impeller;
for(let k=0;k<7;k++) {
  const ring=(rad,t,z)=>[rad*Math.cos(t+tau*k/7),rad*Math.sin(t+tau*k/7),z];
  const ribs=[[.17,-.21,.23,.004],[.43,-.11,.34,.024],[.72,.11,.44,.035]].map(([r,l,h,z])=>[ring(r,l,z-.06),ring(r,h,z+.015)]);
  skin("titanium",ribs.map(r=>r.slice().reverse()),false);
  skin("carbon",ribs.map(r=>r.map(p=>add(p,[0,0,-.025]))),false);
}
form("titanium",[[-.14,0,0,.19,.19],[.05,0,0,.19,.19],[.16,0,0,.118,.118],[.20,0,0,.058,.058]],24);
target=hull;
for(let k=0;k<4;k++){
  const x=-1.77+.05*k;
  strut("copper",[x,0,.02],[x+.016,0,.02],.10,.103,16);
}
for(const s of [-1,1]) {
  strut("lamp",[-1.46,s*.15,.003],[-1.76,s*.085,-.004],.017,.008);
  fairing("titanium",[[-1.73,s*.07,.099,.023,.009],[-1.44,s*.116,.120,.038,.014],[-1.20,s*.141,.146,.038,.012],[-.95,s*.21,.150,.017,.014]]);
  for (let i=0;i<5;i++) {
    const x=-1.26+i*.073;
    strut("rubber",[x,s*.108,.145],[x+.041,s*.167,.145],.015,.012,8);
  }
}
for(let k=0;k<6;k++) {
  const x=-1.53+k*.065, h=.124+k*.005;
  strut("carbon",[x,-.083,h],[x,.083,h],.018,.018,8);
  strut("titanium",[x-.014,-.079,h+.006],[x-.014,.079,h+.006],.006,.006,6);
}

// A staggered, slightly crouched stance keeps the boots planted on the footboard.
target=rider;
for(const [foot,side] of [[.27,-1],[-.46,1]]) {
  const y=side*.103, knee=.065+foot*.56;
  form("rubber",[[.193,foot+.036,y,.146,.063],[.211,foot+.041,y,.15,.066],[.231,foot+.041,y,.149,.067]]);
  form("leather",[[.230,foot+.042,y,.148,.065],[.256,foot+.028,y,.14,.062],[.303,foot-.005,y,.102,.060],[.386,foot-.029,y,.070,.055]]);
  form("rubber",[[.306,foot-.009,y,.097,.062],[.324,foot-.012,y,.094,.062]],20);
  strut("copper",[foot+.010,y+side*.058,.317],[foot+.034,y+side*.058,.317],.011,.011,8);
  form("carbon",[[.359,foot-.029,y,.067,.056],[.421,foot-.026,y,.073,.059],[.53,foot*.92,y,.089,.070],[.63,knee,y,.079,.070],[.72,knee+.034,y,.080,.072],[.82,knee+.002,y,.088,.076],[.96,-.074+.18*foot,y*.82,.102,.081],[1.04,-.098,y*.78,.111,.090]]);
  form("leather",[[.62,knee+.041,y,.047,.052],[.69,knee+.067,y,.046,.065],[.745,knee+.066,y,.042,.055]]);
}
form("leather",[[.936,-.10,0,.131,.158],[1.01,-.098,0,.162,.180],[1.083,-.076,0,.151,.168]]);
form("carbon",[[1.053,-.073,0,.153,.171],[1.084,-.074,0,.155,.171],[1.103,-.069,0,.150,.166]]);
form("orange",[[1.096,-.07,0,.149,.167],[1.15,-.057,0,.160,.174],[1.30,-.014,0,.153,.194],[1.39,.010,0,.145,.204],[1.435,.020,0,.130,.196],[1.48,.041,0,.106,.108]]);
// Back protector; close to the body with padded channels and a small reflective flash.
form("leather",[[1.125,-.180,0,.036,.110],[1.20,-.183,0,.053,.136],[1.36,-.131,0,.068,.150],[1.411,-.109,0,.051,.134]]);
for(const s of [-1,1]){
  strut("rubber",[-.188,s*.101,1.36],[-.115,s*.124,1.448],.023,.027,12,.55);
  strut("rubber",[-.115,s*.124,1.448],[.035,s*.115,1.472],.027,.024,12,.46);
  strut("enamel",[-.178,s*.121,1.377],[-.201,s*.041,1.328],.006,.006,8);
  strut("rubber",[-.198,s*.117,1.298],[-.227,s*.10,1.192],.009,.007,8);
  for(let i=0;i<3;i++) {
    const x=-.205-i*.009,z=1.282-i*.032;
    strut("carbon",[x,s*.070,z],[x-.008,s*.017,z-.019],.008,.006,8);
  }
  const sh=[.017,s*.182,1.395], elbow=[.006,s*.287,1.185], wrist=[.155,s*.295,1.118];
  strut("orange",sh,elbow,.082,.060,20);
  strut("leather",[.017,s*.217,1.339],[.012,s*.244,1.282],.077,.070,22);
  form("orange",[[1.374,.018,s*.177,.081,.080],[1.427,.037,s*.177,.075,.075],[1.447,.040,s*.173,.052,.056]],20);
  form("leather",[[1.157,.008,s*.285,.050,.047],[1.191,.004,s*.286,.066,.057],[1.224,.007,s*.273,.062,.053]],20);
  strut("leather",elbow,wrist,.060,.041,20);
  strut("rubber",wrist,[.225,s*.302,1.105],.045,.035,16,.80);
  strut("rubber",[.19,s*.275,1.125],[.223,s*.262,1.118],.018,.011);
}
form("carbon",[[1.44,.055,0,.088,.083],[1.53,.062,0,.072,.071]]);
// Composite flight helmet with a wraparound smoked visor and crown stripe.
const helmet=[[1.491,.065,0,.101,.098],[1.531,.083,0,.137,.115],[1.60,.089,0,.147,.122],[1.677,.083,0,.137,.118],[1.72,.072,0,.107,.091],[1.747,.067,0,.055,.050],[1.752,.067,0,.011,.011]];
form("enamel",helmet,40);
const visorRows=[[1.548,.09,.140,.117,1.47],[1.582,.093,.151,.125,1.78],[1.65,.085,.149,.125,1.91],[1.673,.084,.140,.120,1.62]];
skin("visor",visorRows.map(([z,x,rx,ry,span])=>step(33,i=>[x+rx*Math.cos((i/16-1)*span),ry*Math.sin((i/16-1)*span),z])),false);
for(const s of [-1,1]) {
  strut("carbon",[.037,s*.109,1.59],[.037,s*.123,1.59],.040,.036,24);
  strut("copper",[.037,s*.123,1.59],[.037,s*.126,1.59],.016,.016,16);
}
skin("orange",helmet.slice(1,-1).map(([z,x,,rx,ry])=>[Math.PI-.11,Math.PI+.11].map(a=>[x+(rx+.001)*Math.cos(a),(ry+.001)*Math.sin(a),z])),false);

const chunks=[],views=[],accessors=[],meshes=[],nodes=[];
let byteLength=0;
function accessor(values,type,indices=false,bounds=false) {
  const bytes=indices?new Uint16Array(values):new Float32Array(values), width=indices?1:3;
  const pad=(4-byteLength%4)%4;
  chunks.push(Buffer.alloc(pad),Buffer.from(bytes.buffer)); byteLength+=pad;
  const view=views.push({buffer:0,byteOffset:byteLength,byteLength:bytes.byteLength,target:indices?34963:34962})-1;
  byteLength+=bytes.byteLength;
  const data={bufferView:view,componentType:indices?5123:5126,count:values.length/width,type};
  if(bounds) {
    const ext=step(width,i=>Array.from(bytes).filter((_,j)=>j%width===i));
    data.min=ext.map(a=>Math.min(...a)); data.max=ext.map(a=>Math.max(...a));
  }
  return accessors.push(data)-1;
}
for(const [name,group] of [["Airframe",hull],["Pilot",rider],["Turbine",impeller]]) {
  const primitives=[];
  for(const [mat,{p,n,i}] of group) {
    if (!p.every(Number.isFinite) || n.some((v,k)=>k%3===0 && Math.abs(Math.hypot(v,n[k+1],n[k+2])-1)>.01) || Math.max(...i)>=65536) throw Error("Invalid geometry: "+mat);
    primitives.push({attributes:{POSITION:accessor(p,"VEC3",false,true),NORMAL:accessor(n,"VEC3")}, indices:accessor(i,"SCALAR",true),material:materialNames.indexOf(mat)});
  }
  meshes.push({name,primitives});
}
nodes.push({name:"Airframe",mesh:0},{name:"Pilot",mesh:1});
ducts.forEach(([x,y,r],i)=>nodes.push({name:"Fan"+i,mesh:2,translation:gltf([x,y,0]),scale:[r,r,r]}));
const model={asset:{version:"2.0",generator:"Fuyao original mesh"},scene:0,scenes:[{nodes:nodes.map((_,i)=>i)}],nodes,meshes,materials,accessors,bufferViews:views,buffers:[{byteLength}]};
const json=Buffer.from(JSON.stringify(model)), bin=Buffer.concat(chunks), jsonLen=Math.ceil(json.length/4)*4, binLen=Math.ceil(bin.length/4)*4;
const glb=Buffer.alloc(28+jsonLen+binLen);
glb.write("glTF"); glb.writeUInt32LE(2,4); glb.writeUInt32LE(glb.length,8);
glb.writeUInt32LE(jsonLen,12); glb.write("JSON",16); glb.fill(32,20,20+jsonLen); json.copy(glb,20);
glb.writeUInt32LE(binLen,20+jsonLen); glb.write("BIN\0",24+jsonLen); bin.copy(glb,28+jsonLen);
const destination=new URL("../fly/models/",import.meta.url);
mkdirSync(destination,{recursive:true}); writeFileSync(new URL("fuyao.glb",destination),glb);
console.log(`Fuyao: ${glb.length} bytes, ${[hull,rider,impeller].reduce((s,g)=>s+[...g.values()].reduce((n,b)=>n+b.i.length/3,0),0)} unique-mesh triangles.`);
