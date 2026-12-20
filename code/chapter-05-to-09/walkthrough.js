'use strict';
const $ = id => document.getElementById(id);
const ctx = $('scene').getContext('2d');
const TILE = 32;
const MAP = ['#########', '#S.*#..G#', '#...#.*.#', '#.*.....#', '#########'];
const STAGES = [
 ['Vẽ hình', 'Mầm-01 xuất hiện tại ô xuất phát. Chưa có điều khiển.'],
 ['Điều khiển', 'Mỗi lần bấm đi một ô. Nền chưa có tường bên trong.'],
 ['Sân và tường', 'Tường ở giữa sân chặn đường; đi vòng ở hàng dưới.'],
 ['Mảnh sáng và cửa', 'Nhặt đủ ba mảnh mới thắng. Đi tới cửa với hai mảnh hoặc ít hơn để thử.'],
 ['Phản hồi', 'Theo dõi thời gian, thử bật âm và chơi lại để kiểm kỷ lục tốt nhất trong phiên.']
];
const DIRS = { up:[0,-1], left:[-1,0], down:[0,1], right:[1,0] };
const KEYS = {ArrowUp:'up',w:'up',ArrowLeft:'left',a:'left',ArrowDown:'down',s:'down',ArrowRight:'right',d:'right'};
const art = new Image();
art.src = 'robot.png';
let stage = 1, state, best = null, audio = null, sound = false;
const key = 'qua-san-five-stages-v1';
try { const n = Number(localStorage.getItem(key)); if(Number.isFinite(n)&&n>0) best=n; } catch {}
function start(message = 'Bắt đầu ở ô góc trái phía trên.') {
 state = { x:1, y:1, pose:0, face:1, atGate:false, won:false, start:performance.now(), sparks:new Set(['3,1','6,2','2,3']) };
 $('status').textContent = message;
 draw();
}
function ping(won) {
 if (!sound || audio?.state !== 'running') return;
 const now=audio.currentTime, osc=audio.createOscillator(), gain=audio.createGain();
 osc.frequency.value=won?720:480; gain.gain.setValueAtTime(.07,now);
 gain.gain.exponentialRampToValueAtTime(.001,now+.18);
 osc.connect(gain);gain.connect(audio.destination);osc.start(now);osc.stop(now+.18);
}
function move(dir) {
 if(stage<2||state.won||!DIRS[dir]) return;
 const [dx,dy]=DIRS[dir], x=state.x+dx, y=state.y+dy, tile=MAP[y]?.[x];
 if(!tile||y===0||y===MAP.length-1||x===0||x===MAP[0].length-1||(stage>=3&&tile==='#')){
  $('status').textContent='Có tường ngay trước mặt.'; return;
 }
 state.x=x;state.y=y;state.pose=state.pose===1?2:1;
 if(dx) state.face=Math.sign(dx);
 if(stage>=4) {
  if(state.sparks.delete(x+','+y)){
   $('status').textContent=state.sparks.size?'Còn '+state.sparks.size+' mảnh sáng.':'Đã đủ ba mảnh. Hãy đến cửa!';
   ping(false);
  }
  if(tile==='G'&&!state.atGate){
   if(state.sparks.size) $('status').textContent='Cửa khóa: còn thiếu '+state.sparks.size+' mảnh sáng.';
   else {
    state.won=true;
    $('status').textContent='Đã qua sân!';
    ping(true);
    if(stage===5) {
     const elapsed=Math.max(1,performance.now()-state.start);
     state.elapsed=elapsed;
     if(best===null||elapsed<best) best=elapsed;
     try { localStorage.setItem(key,String(best)); } catch {}
    }
   }
  }
  state.atGate=tile==='G';
 }
 draw();
}
function draw() {
 ctx.imageSmoothingEnabled=false;
 MAP.forEach((row,y)=>[...row].forEach((tile,x)=>{
  const border=y===0||y===MAP.length-1||x===0||x===row.length-1;
  ctx.fillStyle=border||stage>=3&&tile==='#'?'#396167':(x+y)%2?'#142d3a':'#1b3b48';
  ctx.fillRect(x*TILE,y*TILE,TILE,TILE);
  if(stage>=4&&tile==='G'){
   ctx.fillStyle=state.sparks.size?'#cb8180':'#7ee1b2'; ctx.fillRect(x*TILE+7,y*TILE+5,18,22);
  }
  if(stage>=4&&state.sparks.has(x+','+y)){
   ctx.fillStyle='#f3cb65';ctx.beginPath();ctx.arc(x*TILE+16,y*TILE+16,5,0,Math.PI*2);ctx.fill();
  }
 }));
 ctx.save();ctx.translate(state.x*TILE+16,state.y*TILE+16);ctx.scale(state.face,1);
 if(art.complete&&art.naturalWidth)ctx.drawImage(art,state.pose*24,0,24,24,-12,-12,24,24);
 else {ctx.fillStyle='#9ad2bb';ctx.fillRect(-9,-9,18,18);}
 ctx.restore();
 updateHud();
}
function updateHud() {
 if(stage!==5)return;
 const elapsed=state.elapsed??(performance.now()-state.start);
 const msg='Mảnh: '+(3-state.sparks.size)+'/3 · Thời gian: '+(elapsed/1000).toFixed(1)+' s · Kỷ lục: '+(best===null?'—':(best/1000).toFixed(1)+' s');
 if($('hud').textContent!==msg)$('hud').textContent=msg;
}
function changeStage(number) {
 stage = Number.isInteger(number)&&number>=1&&number<=5?number:1;
 for(const b of $('stages').children){if(Number(b.dataset.stage)===stage)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');}
 $('lesson').textContent=STAGES[stage-1][1];
 $('directions').hidden=stage<2; $('sound').hidden=stage!==5; $('hud').hidden=stage!==5;
 start();
}
for(const [i,data] of STAGES.entries()){
 const num=i+1,b=document.createElement('button');b.textContent=num+'. '+data[0];b.type='button';b.dataset.stage=num;
 b.onclick=()=>changeStage(num);$('stages').append(b);
}
$('directions').addEventListener('click',e=>{if(e.target.dataset.dir)move(e.target.dataset.dir);});
$('scene').addEventListener('keydown',e=>{const dir=KEYS[e.key]||KEYS[e.key.toLowerCase()];if(dir){e.preventDefault();move(dir);}});
$('reset').onclick=()=>start();
$('sound').onclick=async()=>{
 if(sound){sound=false;}else{
  try{audio??=new AudioContext();await audio.resume();sound=audio.state==='running';}catch{sound=false;}
  if(!sound)$('status').textContent='Không bật được âm thanh trên trình duyệt này.';
 }
 $('sound').setAttribute('aria-pressed',String(sound));
 $('sound').textContent=sound?'Tắt âm':'Bật âm';
};
art.addEventListener('load',draw);
changeStage(Number(new URLSearchParams(location.search).get('moc')));
setInterval(updateHud,100);
