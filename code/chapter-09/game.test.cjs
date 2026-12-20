'use strict';
const {test}=require('node:test'), assert=require('node:assert/strict'), G=require('./game.js');
test('map and blocked boundary',()=>{const s=G.create();assert.equal(s.total,3);assert.ok(G.blocked(s,2,20));assert.throws(()=>G.create(['S..','..']),/hợp lệ/);});
test('wall prevents entry and keeps x from crossing tile',()=>{const s=G.create();for(let i=0;i<90;i++)G.update(s,1,0);assert.ok(s.player.x<=(4*G.TILE-G.R+.001));});
test('normalized diagonal speed and fixed step; pose is idle after stop',()=>{const s=G.create();const {x,y}=s.player;G.update(s,1,1);assert.ok(Math.abs(Math.hypot(s.player.x-x,s.player.y-y)-G.SPEED/60)<1e-8);assert.equal(G.pose(s.player),1);G.update(s,0,0);assert.equal(G.pose(s.player),0);});
test('brief playthrough with real movement, including wall route and true win',()=>{const s=G.create();let sparks=0,wins=0;function to(c,r){
 const target={x:(c+.5)*32,y:(r+.5)*32};
 for(let i=0;i<160&&!s.won&&Math.hypot(target.x-s.player.x,target.y-s.player.y)>3;i++){
  const p=s.player,d=G.update(s,Math.abs(target.x-p.x)>2?Math.sign(target.x-p.x):0,Math.abs(target.y-p.y)>2?Math.sign(target.y-p.y):0);
  sparks+=d.filter(e=>e==='spark').length;wins+=d.filter(e=>e==='win').length;
 }
}
to(2,3);to(2,4);to(5,4);to(5,2);to(7,2);to(9,2);to(9,5);to(9,2);to(10,2);to(10,1);
assert.equal(sparks,3);assert.equal(wins,1);assert.equal(s.won,true);const ticks=s.ticks;assert.deepEqual(G.update(s,1,1),[]);assert.equal(s.ticks,ticks);
});
test('best validates and only replaces a slower score; blocked storage is harmless',()=>{const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};assert.equal(G.best(storage),null);assert.equal(G.best(storage,60),60);assert.equal(G.best(storage,61),60);assert.equal(G.best(storage,42),42);assert.equal(G.best(storage,NaN),42);assert.equal(G.best({getItem(){throw Error('blocked');}},null),null);});

test('gate reports missing pieces only on entry and wins after return with all pieces',()=>{
 const s=G.create(['######','#SG*.#','######']);
 const advance=(direction,n)=>Array.from({length:n},()=>G.update(s,direction,0)).flat();
 assert.deepEqual(advance(1,18),['locked']);
 assert.deepEqual(advance(0,20),[]);
 assert.deepEqual(advance(1,12),['spark']);
 assert.deepEqual(advance(-1,13),['win']);
 assert.ok(s.won);
});
test('best survives failed writes and never replaces a faster session time',()=>{
 let persisted='900', fail=true;
 const storage={getItem:()=>persisted,setItem(_key,value){if(fail)throw Error('quota');persisted=value;}};
 const first=G.best(storage,300);
 assert.equal(first,300); assert.equal(persisted,'900');
 const second=G.best(storage,600,first); assert.equal(second,300);
 fail=false; assert.equal(G.best(storage,601,second),300); assert.equal(persisted,'300');
 assert.equal(G.best(null,350,second),300);
});
test('destination-only collision can skip a full tile with the real hitbox',()=>{
 const s=G.create(['#######','#S.#G.#','#######']);
 assert.equal(G.blocked(s,85,48),false);
 assert.equal(G.blocked(s,115,48),true);
 assert.equal(G.blocked(s,145,48),false);
});
