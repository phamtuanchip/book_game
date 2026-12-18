'use strict';
(function (root) {
  const STEP = 1 / 60;
  const SPEED = 120;
  const MAX_FRAME = 0.25;
  const EPSILON = 1e-10;

  function advance(state, axis, step, width, size) {
    const boundedAxis = Math.max(-1, Math.min(1, axis));
    state.x = Math.max(0, Math.min(width - size, state.x + boundedAxis * SPEED * step));
  }

  function tick(state, axis, elapsed, width, size) {
    state.accumulator += Math.max(0, Math.min(elapsed, MAX_FRAME));
    while (state.accumulator + EPSILON >= STEP) {
      advance(state, axis, STEP, width, size);
      state.accumulator = Math.max(0, state.accumulator - STEP);
    }
  }

  const api = { STEP, SPEED, advance, tick };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GameLoop = api;
})(globalThis);
