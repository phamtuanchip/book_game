'use strict';
// Original low-poly practice asset. No third-party model, textures, or dependencies.
const fs = require('node:fs');
const path = require('node:path');
const document = {
  asset: {version:'2.0', generator:'book_game: Mam-01 original exercise'},
  scene:0, scenes:[{name:'Mam-01', nodes:[0]}],
  nodes:[], meshes:[], materials:[], accessors:[], bufferViews:[], buffers:[], animations:[]
};
const chunks = [];
let byteLength = 0;
const f32 = xs => {const b=Buffer.alloc(xs.length*4); xs.forEach((v,i)=>b.writeFloatLE(v,i*4)); return b;};
const u16 = xs => {const b=Buffer.alloc(xs.length*2); xs.forEach((v,i)=>b.writeUInt16LE(v,i*2)); return b;};
function accessor(values, type, components, target, extrema=false){
  const size={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[type];
  if(values.length%size) throw new Error('Non-integral accessor count');
  const pad=(4-(byteLength%4))%4;
  if(pad){chunks.push(Buffer.alloc(pad));byteLength+=pad;}
  const data=components===5126?f32(values):u16(values);
  const view={buffer:0,byteOffset:byteLength,byteLength:data.length};
  if(target)view.target=target;
  const index=document.bufferViews.push(view)-1;
  chunks.push(data);byteLength += data.length;
  const a={bufferView:index,componentType:components,count:values.length/size,type};
  if(extrema){
    const point=i=>values.filter((_,j)=>j%size===i);
    a.min=Array.from({length:size},(_,i)=>Math.min(...point(i)));
    a.max=Array.from({length:size},(_,i)=>Math.max(...point(i)));
  }
  return document.accessors.push(a)-1;
}
// Each face is wound counter-clockwise looking from outside. Face normals are split for low-poly shading.
const corners=[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],
               [-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]];
const faces=[[[0,3,2,1],[0,0,-1]],[[4,5,6,7],[0,0,1]],[[0,4,7,3],[-1,0,0]],
             [[1,2,6,5],[1,0,0]],[[0,1,5,4],[0,-1,0]],[[3,7,6,2],[0,1,0]]];
let pos=[], normals=[], uv=[], indices=[];
faces.forEach(([ids,n],j)=>{
  ids.forEach((k,i)=>{pos.push(...corners[k]);normals.push(...n);uv.push(([0,1,1,0][i]+j%3)/3,([0,0,1,1][i]+Math.floor(j/3))/2);});
  const s=j*4;
  indices.push(s,s+1,s+2,s,s+2,s+3);
});
const attributes={POSITION:accessor(pos,'VEC3',5126,34962,true),NORMAL:accessor(normals,'VEC3',5126,34962),TEXCOORD_0:accessor(uv,'VEC2',5126,34962)};
const indexAccessor=accessor(indices,'SCALAR',5123,34963);
function material(name,color,metal,rough,emissive){
  const m={name,pbrMetallicRoughness:{baseColorFactor:[...color,1],metallicFactor:metal,roughnessFactor:rough}};
  if(emissive)m.emissiveFactor=emissive;
  return document.materials.push(m)-1;
}
const paints=[
  material('Jade enamel',[.035,.43,.31],.15,.57),
  material('Dark elastomer',[.035,.055,.067],.05,.8),
  material('Cream mail pouch',[.77,.61,.37],.03,.75),
  material('Indicator',[.24,.94,.44],0,.44,[.11,.64,.25])
];
for(let m of paints)document.meshes.push({primitives:[{attributes,indices:indexAccessor,material:m}]});
function node(name,parent,t=[0,0,0],scale,mesh){
  const v={name,translation:t};
  if(scale)v.scale=scale;
  if(mesh!==undefined)v.mesh=mesh;
  const ind=document.nodes.push(v)-1;
  if(parent!==null)(document.nodes[parent].children??=[]).push(ind);
  return ind;
}
const root=node('Mam01Root',null);
const hips=node('Pelvis',root,[0,.295,0]);
const torso=node('Body',hips,[0,.215,0]);
node('Jade torso',torso,[0,0,0],[.36,.37,.24],0);
node('Mail bag',torso,[0,.01,-.15],[.23,.22,.08],2);
node('Mail flap',torso,[0,.055,-.19],[.215,.085,.018],2);
const head=node('Head',torso,[0,.23,0]);
node('Jade helmet',head,[0,.12,0],[.29,.24,.22],0);
node('Dark visor',head,[0,.13,.115],[.20,.12,.022],1);
node('Eye.L',head,[-.044,.137,.131],[.034,.022,.012],3);
node('Eye.R',head,[.044,.137,.131],[.034,.022,.012],3);
const limbs={};
for(const [side,sgn] of [['L',-1],['R',1]]){
 const shoulder=node('UpperArm.'+side,torso,[sgn*.232,.125,0]);
 node('Shoulder shell.'+side,shoulder,[0,-.07,0],[.098,.14,.10],0);
 const elbow=node('Forearm.'+side,shoulder,[0,-.145,0]);
 node('Forearm shell.'+side,elbow,[0,-.064,0],[.084,.128,.092],1);
 const thigh=node('Thigh.'+side,hips,[sgn*.10,0,0]);
 node('Thigh shell.'+side,thigh,[0,-.066,0],[.105,.13,.12],0);
 const shin=node('Shin.'+side,thigh,[0,-.137,0]);
 node('Shin shell.'+side,shin,[0,-.053,0],[.087,.105,.106],1);
 const foot=node('Foot.'+side,shin,[0,-.112,.034]);
 node('Boot.'+side,foot,[0,-.011,.015],[.11,.07,.18],1);
 limbs[side]={shoulder,elbow,thigh,shin,foot};
}
const rad=d=>d*Math.PI/180;
const xq=d=>[Math.sin(rad(d)/2),0,0,Math.cos(rad(d)/2)];
const yq=d=>[0,Math.sin(rad(d)/2),0,Math.cos(rad(d)/2)];
function animation(name,times,channels){
  const input=accessor(times,'SCALAR',5126,undefined,true);
  const a={name,channels:[],samplers:[]};
  for(const [n,p,values] of channels){
    const output=accessor(values.flat(),p==='rotation'?'VEC4':'VEC3',5126);
    const sampler=a.samplers.push({input,output,interpolation:'LINEAR'})-1;
    a.channels.push({sampler,target:{node:n,path:p}});
  }
  document.animations.push(a);
}
animation('Idle',[0,1,2],[[head,'rotation',[yq(0),yq(9),yq(0)]],[torso,'translation',[[0,.215,0],[0,.225,0],[0,.215,0]]]]);
animation('Walk',[0,.25,.5,.75,1],Object.entries(limbs).flatMap(([side,l])=>{
 const k=side==='L'?1:-1;
 return [[l.thigh,'rotation',[20,0,-20,0,20].map(d=>xq(k*d))],
         [l.shoulder,'rotation',[-17,0,17,0,-17].map(d=>xq(k*d))],
         [l.shin,'rotation',(k>0?[0,31,7,2,0]:[7,2,0,31,7]).map(xq)]];
}));
animation('Jump',[0,.20,.49,.79,1],Object.values(limbs).flatMap(l=>[
 [l.thigh,'rotation',[0,-14,-39,-14,0].map(xq)],
 [l.shin,'rotation',[0,23,57,23,0].map(xq)],
 [l.shoulder,'rotation',[0,15,-39,-5,0].map(xq)]
]));
document.buffers.push({byteLength});
const json=Buffer.from(JSON.stringify(document));
const j=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);
const bin=Buffer.concat([...chunks,Buffer.alloc((4-byteLength%4)%4)]);
function header(...n){const b=Buffer.alloc(n.length*4);n.forEach((v,i)=>b.writeUInt32LE(v,i*4));return b;}
const total=12+8+j.length+8+bin.length;
const name=process.argv[2] || path.join(__dirname,'mam01-practice.glb');
fs.writeFileSync(name,Buffer.concat([header(0x46546c67,2,total),header(j.length,0x4e4f534a),j,header(bin.length,0x004e4942),bin]));
console.log('Created '+path.basename(name)+' ('+total+' bytes)');
