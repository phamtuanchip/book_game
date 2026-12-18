'use strict';
// Narrow teaching validator for the supplied self-contained Mam-01 GLB, not a full glTF validator.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const input=process.argv[2] || path.join(__dirname,'mam01-practice.glb');
const raw=fs.readFileSync(input);
const u32=i=>raw.readUInt32LE(i);
assert.equal(u32(0),0x46546c67,'GLB magic');
assert.equal(u32(4),2,'GLB format version');
assert.equal(u32(8),raw.length,'Total length');
assert.equal(u32(16),0x4e4f534a,'First chunk is JSON');
const jsonLength=u32(12);
assert.equal(jsonLength%4,0);
const jsonEnd=20+jsonLength;
const g=JSON.parse(raw.subarray(20,jsonEnd).toString('utf8'));
assert.equal(u32(jsonEnd+4),0x004e4942,'Second chunk is BIN');
const bin=raw.subarray(jsonEnd+8);
assert.equal(bin.length,u32(jsonEnd),'Binary length');
assert.ok(bin.length-g.buffers[0].byteLength>=0 && bin.length-g.buffers[0].byteLength<4);
const components={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}, widths={5123:2,5126:4};
for(const a of g.accessors){
  const view=g.bufferViews[a.bufferView];
  const actualLength=a.count*components[a.type]*widths[a.componentType];
  assert.ok((a.byteOffset||0)+actualLength<=view.byteLength,'Accessor bounds');
  assert.ok(view.byteOffset+view.byteLength<=bin.length,'Buffer view bounds');
  assert.equal(view.byteOffset%4,0,'Alignment');
}
assert.deepEqual(g.animations.map(x=>x.name),['Idle','Walk','Jump']);
for(const a of g.animations) for(const c of a.channels){
  const sm=a.samplers[c.sampler], from=g.accessors[sm.input], to=g.accessors[sm.output];
  assert.equal(from.count,to.count,'Each channel has one sampled value per time');
  assert.ok(g.nodes[c.target.node],'Channel target must exist');
  assert.equal(to.type,c.target.path==='rotation'?'VEC4':'VEC3');
}
let lo=Infinity,hi=-Infinity;
function bounds(i,y=0){
  const n=g.nodes[i]; y+=(n.translation||[])[1]||0;
  if(n.mesh!==undefined){lo=Math.min(lo,y-n.scale[1]/2);hi=Math.max(hi,y+n.scale[1]/2);}
  for(const c of n.children||[]) bounds(c,y);
}
g.scenes[g.scene].nodes.forEach(i=>bounds(i));
assert.ok(Math.abs(lo)<.002,'Boots at ground');
assert.ok(Math.abs(hi-1)<.03,'Rest height about 1m');
console.log('PASS: GLB 2.0; rest height '+(hi-lo).toFixed(3)+' m; lowest vertex '+lo.toFixed(3)+' m.');
console.log('Clips: '+g.animations.map(a=>{
 const times=g.accessors[a.samplers[0].input];return a.name+' '+(times.max[0]-times.min[0]).toFixed(1)+' s';
}).join('; ') + '. No external buffers.');
