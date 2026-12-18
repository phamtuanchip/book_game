'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('./game.js');
const near = (a,b) => assert.ok(Math.abs(a-b)<1e-7, a+' != '+b);
test('camera follows in middle, clamps at edges, and handles a small map', () => {
  assert.deepEqual(G.camera({x:620,y:310}), {x:380,y:160});
  assert.deepEqual(G.camera({x:0,y:0}), {x:0,y:0});
  assert.deepEqual(G.camera({x:1200,y:720}), {x:720,y:420});
  assert.deepEqual(G.camera({x:95,y:95},{w:98,h:98},G.VIEW), {x:0,y:0});
});
test('world and screen translations are inverses', () => {
  const p = {x:590,y:250}, a = {x:400,y:170}, b = {x:435,y:170};
  assert.deepEqual(G.worldToScreen(p,a), {x:190,y:80});
  assert.deepEqual(G.worldToScreen(p,b), {x:155,y:80});
  assert.deepEqual(G.screenToWorld(G.worldToScreen(p,a),a), p);
});
test('diagonal input normalizes magnitude; opposite inputs cancel', () => {
  const v=G.inputVector({right:true,down:true}); near(Math.hypot(v.x,v.y),1);
  assert.deepEqual(G.inputVector({left:true,right:true}),{x:0,y:0});
});
test('one second at 30/60/120 FPS moves the same in empty corridor', () => {
  for (const fps of [30,60,120]) {
    const s=G.create('playing'), clock=G.createClock(), start=s.player.x;
    for(let i=0;i<=fps;i++)clock.advance(i*1000/fps,dt=>G.update(s,{right:true},dt));
    near(s.player.x-start,G.PLAYER.speed);
  }
});
test('ready is frozen, each battery counts once, and exit remains locked', () => {
  const s=G.create(); G.update(s,{right:true}); assert.equal(s.player.x,108);
  s.phase='playing'; Object.assign(s.player,{x:G.EXIT.x,y:G.EXIT.y}); G.update(s,{}); assert.equal(s.phase,'playing');
  const b=s.batteries[0]; Object.assign(s.player,{x:b.x,y:b.y});
  G.update(s,{});G.update(s,{});assert.equal(s.picked,1);assert.equal(b.taken,true);
});
test('three batteries and exit win; restart restores state', () => {
  const s=G.create('playing');
  for(const b of s.batteries){Object.assign(s.player,{x:b.x,y:b.y});G.update(s,{});}
  Object.assign(s.player,{x:G.EXIT.x,y:G.EXIT.y});G.update(s,{});
  assert.equal(s.phase,'won');assert.equal(s.picked,3);
  const fresh=G.create('playing');assert.equal(fresh.picked,0);assert.ok(fresh.batteries.every(b=>!b.taken));
});
test('collision and timeout both lose, and terminal state is frozen', () => {
  const a=G.create('playing');Object.assign(a.player,G.hazards(G.STEP)[0]);G.update(a,{});
  assert.equal(a.phase,'lost');assert.equal(a.reason,'hit');const x=a.player.x;G.update(a,{right:true});assert.equal(a.player.x,x);
  const b=G.create('playing');b.elapsed=G.TIME-G.STEP/2;G.update(b,{});
  assert.equal(b.reason,'timeout');assert.equal(b.timeLeft,0);
});
test('a reachable route genuinely wins by feeding movement, not teleporting', () => {
  const s=G.create('playing');
  const route=[{x:297,y:206},{x:375,y:390},{x:540,y:387},{x:557,y:444},
    {x:875,y:444},{x:940,y:550},{x:940,y:637},{x:1095,y:637},{x:1095,y:570}];
  for(const p of route){
    for(let tries=0;tries<1000&&s.phase==='playing';tries++){
      const dx=p.x-s.player.x,dy=p.y-s.player.y;
      if(Math.abs(dx)<3&&Math.abs(dy)<3)break;
      G.update(s,{right:dx>=3,left:dx<=-3,down:dy>=3,up:dy<=-3});
    }
  }
  assert.equal(s.phase,'won');assert.equal(s.picked,3);
});
