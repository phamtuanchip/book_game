'use strict';
(() => {
  const G=globalThis.LampGame, $=id=>document.getElementById(id);
  const ctx=$('scene').getContext('2d'), clock=G.createClock();
  const keys={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',
    KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down'};
  const held=new Set(), pointers=new Map(), buttons=[...document.querySelectorAll('[data-dir]')];
  let s=G.create(), previousPhase='';
  function clearInput(){
    held.clear();pointers.clear();clock.reset();
    for(const b of buttons)b.setAttribute('aria-pressed','false');
  }
  function begin(){
    if(s.phase==='playing')return;
    clearInput();s=G.create('playing');
  }
  $('start').onclick=begin;
  addEventListener('keydown',e=>{
    if(e.code==='KeyR'&&!e.repeat&&(s.phase==='won'||s.phase==='lost')){begin();return;}
    if(s.phase==='playing'&&keys[e.code]){e.preventDefault();held.add(e.code);}
  });
  addEventListener('keyup',e=>held.delete(e.code));
  addEventListener('blur',clearInput);
  document.addEventListener('visibilitychange',clearInput);
  for(const b of buttons){
    b.addEventListener('pointerdown',e=>{
      if(s.phase!=='playing')return;
      e.preventDefault();b.setPointerCapture(e.pointerId);pointers.set(e.pointerId,b.dataset.dir);
      b.setAttribute('aria-pressed','true');
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,e=>{
      pointers.delete(e.pointerId);
      b.setAttribute('aria-pressed',String([...pointers.values()].includes(b.dataset.dir)));
    });
  }
  function readInput(){
    return Object.fromEntries([...held].map(code=>[keys[code],true]).concat([...pointers.values()].map(dir=>[dir,true])));
  }
  function block(r,color){
    ctx.fillStyle=color;ctx.fillRect(r.x,r.y,r.w,r.h);
  }
  function draw(){
    const p=s.player,c=G.camera({x:p.x+p.w/2,y:p.y+p.h/2});
    ctx.fillStyle='#293653';ctx.fillRect(0,0,G.VIEW.w,G.VIEW.h);
    ctx.save();
    // World objects move together; HUD is HTML outside this transform.
    ctx.translate(-c.x,-c.y);
    ctx.strokeStyle='#384968';ctx.lineWidth=1;ctx.beginPath();
    for(let x=0;x<=G.WORLD.w;x+=40){ctx.moveTo(x,0);ctx.lineTo(x,G.WORLD.h);}
    for(let y=0;y<=G.WORLD.h;y+=40){ctx.moveTo(0,y);ctx.lineTo(G.WORLD.w,y);}
    ctx.stroke();ctx.strokeStyle='#adbcee';ctx.lineWidth=3;ctx.strokeRect(0,0,G.WORLD.w,G.WORLD.h);
    ctx.fillStyle='#cbdaf1';ctx.font='13px system-ui';
    ctx.fillText('TRẠM KHỞI ĐỘNG',78,75);ctx.fillText('CỬA THOÁT',1064,535);
    const door=G.EXIT;
    block(door,s.picked===s.batteries.length?'#62c4a8':'#66778f');ctx.fillStyle='#172436';
    ctx.fillText(s.picked===s.batteries.length?'MỞ':'KHÓA',door.x+5,door.y+32);
    for(const b of s.batteries)if(!b.taken){block(b,'#ffd574');block({x:b.x+6,y:b.y+3,w:5,h:11},'#6b4a17');}
    for(const h of G.hazards(s.elapsed)){block(h,'#b34e64');block({x:h.x+4,y:h.y+h.h/2-1,w:h.w-8,h:3},'#ffe9e7');}
    block(p,'#88e3df');ctx.strokeStyle='#182b3b';ctx.lineWidth=2;ctx.strokeRect(p.x,p.y,p.w,p.h);
    ctx.restore();
    const text='Pin '+s.picked+'/3 · '+Math.ceil(s.timeLeft)+' giây';
    if($('hud').textContent!==text)$('hud').textContent=text;
    if(previousPhase!==s.phase){
      const text={ready:'Sẵn sàng. Nhấn Bắt đầu để chơi.',
        playing:'Đang chơi. Cửa chỉ mở sau khi nhặt đủ 3 pin.',
        won:'Thắng! Bạn đã thoát khỏi trạm.',
        lost:s.reason==='hit'?'Thua: bạn chạm khối đỏ.':'Thua: đã hết giờ.'};
      $('status').textContent=text[s.phase];
      $('start').hidden=s.phase==='playing';
      $('start').textContent=s.phase==='ready'?'Bắt đầu':'Chơi lại';
      previousPhase=s.phase;
    }
  }
  function frame(ms){
    if(!document.hidden)clock.advance(ms,dt=>G.update(s,readInput(),dt));
    draw();requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
