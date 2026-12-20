'use strict';
const Game = (() => {
 const TILE = 32, SPEED = 144, STEP = 1 / 60, R = 9;
 const MAP = [
  '############', '#S..#.....G#', '#...#..*...#', '#.*.#.###..#',
  '#......#...#', '#.###..#.*.#', '#..........#', '############'
 ];
 function create(rows = MAP) {
  if (!rows.length || !rows[0].length || !rows.every(r => r.length === rows[0].length && /^[#.S*G]+$/.test(r))) throw new Error('Bản đồ không hợp lệ');
  const sparks = new Map(); let start, gate;
  rows.forEach((row,y) => [...row].forEach((tile,x) => {
   const p = { x:(x+.5)*TILE, y:(y+.5)*TILE };
   if (tile==='S') { if (start) throw Error('Có nhiều S'); start=p; }
   if (tile==='G') { if (gate) throw Error('Có nhiều G'); gate=p; }
   if (tile==='*') sparks.set(y*rows[0].length+x,p);
  }));
  if (!start || !gate) throw Error('Thiếu S hoặc G');
  return {rows:[...rows], player:{...start, face:1, moving:false, walk:0}, sparks, gate, total:sparks.size, ticks:0, won:false, atGate:false};
 }
 function wall(s,col,row) { return !s.rows[row] || !s.rows[row][col] || s.rows[row][col] === '#'; }
 function blocked(s,x,y) {
  const left=Math.floor((x-R)/TILE), right=Math.floor((x+R-.001)/TILE);
  const top=Math.floor((y-R)/TILE), bottom=Math.floor((y+R-.001)/TILE);
  for(let row=top;row<=bottom;row++) for(let col=left;col<=right;col++) if(wall(s,col,row))return true;
  return false;
 }
 function update(s,dx,dy) {
  if(s.won) return [];
  s.ticks++; const p=s.player, oldX=p.x, oldY=p.y;
  const length=Math.hypot(dx,dy)||1; dx=dx/length*SPEED*STEP; dy=dy/length*SPEED*STEP;
  if(!blocked(s,p.x+dx,p.y))p.x+=dx;
  if(!blocked(s,p.x,p.y+dy))p.y+=dy;
  p.moving=p.x!==oldX||p.y!==oldY;
  if(dx) p.face=Math.sign(dx);
  p.walk=p.moving?p.walk+STEP:0;
  const near=q=>Math.hypot(p.x-q.x,p.y-q.y) < 16;
  const events=[];
  for(const [id,gem] of s.sparks) if(near(gem)){s.sparks.delete(id);events.push('spark');}
  const atGate=near(s.gate);
  if(atGate&&!s.atGate){
   if(s.sparks.size) events.push('locked');
   else {s.won=true;events.push('win');}
  }
  s.atGate=atGate;
  return events;
 }
 function best(storage, next, sessionBest=null) {
  const key='qua-san-plus-v1', valid=n=>Number.isSafeInteger(n)&&n>0;
  let prior=valid(sessionBest)?sessionBest:null, persisted=null;
  try {
   const raw=storage.getItem(key), n=Number(raw);
   if(raw!==null&&valid(n)) persisted=n;
  } catch {}
  if(persisted!==null&&(prior===null||persisted<prior)) prior=persisted;
  if(valid(next)&&(prior===null||next<prior)) prior=next;
  if(prior!==null&&prior!==persisted) try {storage.setItem(key,String(prior));} catch {}
  return prior;
 }
 const pose=p=>p.moving?1+Math.floor((p.walk+1e-9)*8)%2:0;
 return { TILE,SPEED,STEP,R,MAP,create,blocked,update,best,pose };
})();
if(typeof module==='object')module.exports=Game;
