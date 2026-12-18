'use strict';
(() => {
  const WORLD = { w: 1200, h: 720 };
  const VIEW = { w: 480, h: 300 };
  const PLAYER = { w: 20, h: 20, speed: 172 };
  const TIME = 24, STEP = 1 / 60;
  const BATTERIES = [{ x: 300, y: 208 }, { x: 543, y: 390 }, { x: 880, y: 450 }];
  const EXIT = { x: 1090, y: 553, w: 42, h: 56 };
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  function camera(center, world = WORLD, view = VIEW) {
    return {
      x: clamp(center.x - view.w / 2, 0, Math.max(0, world.w - view.w)),
      y: clamp(center.y - view.h / 2, 0, Math.max(0, world.h - view.h)),
    };
  }
  function worldToScreen(point, cam) { return { x: point.x - cam.x, y: point.y - cam.y }; }
  function screenToWorld(point, cam) { return { x: point.x + cam.x, y: point.y + cam.y }; }
  function inputVector(input = {}) {
    const x = Number(Boolean(input.right)) - Number(Boolean(input.left));
    const y = Number(Boolean(input.down)) - Number(Boolean(input.up));
    const length = Math.hypot(x, y);
    return length ? { x: x / length, y: y / length } : { x: 0, y: 0 };
  }
  function overlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }
  function hazards(time) {
    return [
      { x: 420, y: 180 + 105 * Math.sin(time * 1.7), w: 26, h: 26 },
      { x: 650 + 120 * Math.sin(time * 1.2), y: 345, w: 29, h: 29 },
      { x: 988, y: 455 + 61 * Math.sin(time * 2.5), w: 27, h: 27 },
    ];
  }
  function create(phase = 'ready') {
    return {
      phase, reason: null, elapsed: 0, timeLeft: TIME, picked: 0,
      player: { x: 108, y: 100, w: PLAYER.w, h: PLAYER.h },
      batteries: BATTERIES.map(p => ({ ...p, w: 17, h: 17, taken: false })),
    };
  }
  function update(s, input, dt = STEP) {
    if (s.phase !== 'playing') return;
    const dir = inputVector(input), p = s.player;
    p.x = clamp(p.x + dir.x * PLAYER.speed * dt, 0, WORLD.w - p.w);
    p.y = clamp(p.y + dir.y * PLAYER.speed * dt, 0, WORLD.h - p.h);
    s.elapsed += dt;
    s.timeLeft = Math.max(0, TIME - s.elapsed);
    if (hazards(s.elapsed).some(h => overlap(p, h))) {
      s.phase = 'lost'; s.reason = 'hit'; return;
    }
    for (const b of s.batteries) {
      if (!b.taken && overlap(p, b)) { b.taken = true; s.picked++; }
    }
    if (s.picked === s.batteries.length && overlap(p, EXIT)) {
      s.phase = 'won'; return;
    }
    if (s.timeLeft <= 1e-8) { s.timeLeft = 0; s.phase = 'lost'; s.reason = 'timeout'; }
  }
  function createClock() {
    let last = null, rest = 0;
    return {
      advance(ms, step) {
        if (last === null) { last = ms; return; }
        rest += Math.min(.1, Math.max(0, (ms - last) / 1000));
        last = ms;
        while (rest + 1e-10 >= STEP) {
          step(STEP); rest = Math.max(0, rest - STEP);
        }
      },
      reset() { last = null; rest = 0; },
    };
  }
  const api = { WORLD, VIEW, PLAYER, TIME, STEP, EXIT, camera, worldToScreen, screenToWorld,
    inputVector, overlap, hazards, create, update, createClock };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else globalThis.LampGame = api;
})();
