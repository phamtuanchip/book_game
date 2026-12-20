'use strict';
const $=id=>document.getElementById(id), c=$('scene').getContext('2d'), T=Game.TILE;
const art=new Image();art.src='robot.svg';
const keys=new Map(), contacts=new Map();
const direction={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
function clear(){keys.clear();contacts.clear();}
addEventListener('keydown',e=>{if(direction[e.code]){e.preventDefault(); keys.set(e.code,direction[e.code]);}});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',clear);
document.addEventListener('visibilitychange',()=>{clear();last=null;acc=0;});
for(const b of document.querySelectorAll('#pad button')){
 b.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;b.setPointerCapture(e.pointerId);contacts.set(e.pointerId,b.dataset.dir);});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>contacts.delete(e.pointerId));
}
let s=Game.create(), active=false,last=null,acc=0,audio=null,sound=false;
function storage(){try{return window.localStorage;}catch{return null;}}
let record=Game.best(storage());
const sec=t=>(t/60).toFixed(1)+' s';
function text(id,msg){const e=$(id);if(e.textContent!==msg)e.textContent=msg;}
$('start').onclick=()=>{s=Game.create();active=true;clear();last=null;acc=0;text('status','Tìm ba mảnh sáng.');text('start','Chơi lại');};
$('audio').onclick=async()=>{
 if(sound){sound=false;text('audio','Bật âm');$('audio').setAttribute('aria-pressed','false');return;}
 if(!window.AudioContext){text('status','Trình duyệt không có Web Audio.');return;}
 try{audio??=new AudioContext();await audio.resume();sound=audio.state==='running';}catch{}
 if(sound){text('audio','Tắt âm');$('audio').setAttribute('aria-pressed','true');}
};
function ping(event){
 if(!sound||audio?.state!=='running')return;
 const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
 o.type='triangle';o.frequency.value=event==='win'?740:440;
 g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);
 o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.15);
}
function draw(){
 c.imageSmoothingEnabled=false;
 s.rows.forEach((row,y)=>[...row].forEach((type,x)=>{
  c.fillStyle=type==='#'?'#2f4964':(x+y)%2?'#192e46':'#173047';c.fillRect(x*T,y*T,T,T);
  if(type==='#'){c.fillStyle='#58728a';c.fillRect(x*T,y*T,T,3);}
 }));
 c.fillStyle=s.sparks.size?'#d58e91':'#69eebc';
 c.fillRect(s.gate.x-11,s.gate.y-12,22,24);
 c.fillStyle='#ffdc66';for(const {x,y} of s.sparks.values()){c.beginPath();c.arc(x,y,6,0,Math.PI*2);c.fill();}
 const p=s.player;c.save();c.translate(Math.round(p.x),Math.round(p.y));c.scale(p.face,1);
 if(art.complete&&art.naturalWidth) c.drawImage(art,Game.pose(p)*24,0,24,24,-12,-12,24,24);
 else{c.fillStyle='#57ead2';c.fillRect(-9,-9,18,18);}
 c.restore();
 text('count','Mảnh: '+(s.total-s.sparks.size)+'/'+s.total);text('time','Thời gian: '+sec(s.ticks));
 text('record','Kỷ lục: '+(record===null?'—':sec(record)));
}
function frame(now){
 if(last===null)last=now;
 if(active){
  acc+=Math.min(.1,(now-last)/1000);
  while(acc>=Game.STEP&&active){
   const d=new Set([...keys.values(),...contacts.values()]);
   const events=Game.update(s,Number(d.has('right'))-Number(d.has('left')),Number(d.has('down'))-Number(d.has('up')));
   for(const event of events) {
    ping(event);
    if(event==='locked') text('status','Còn thiếu '+s.sparks.size+' mảnh sáng.');
    if(event==='spark') text('status',s.sparks.size?'Còn '+s.sparks.size+' mảnh sáng.':'Đã đủ ba mảnh. Hãy đến cửa!');
   }
   if(events.includes('win')){active=false;record=Game.best(storage(),s.ticks,record);text('status','Đã qua sân! '+sec(s.ticks));clear();}
   acc-=Game.STEP;
  }
 } else acc=0;
 last=now; draw();requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
