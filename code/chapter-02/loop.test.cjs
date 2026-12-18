'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const { tick } = require('./loop.js');

for (const fps of [30, 60, 120]) {
  test('moves 120 px in one second at ' + fps + ' FPS', () => {
    const s = { x: 20, accumulator: 0 };
    for (let i = 0; i < fps; i++) tick(s, 1, 1 / fps, 600, 26);
    assert.equal(s.x, 140);
  });
}
test('does not move without input or beyond either boundary', () => {
  const s = { x: 10, accumulator: 0 };
  tick(s, 0, 0.1, 100, 26);
  assert.equal(s.x, 10);
  tick(s, -1, 0.2, 100, 26);
  assert.equal(s.x, 0);
  for (let i = 0; i < 10; i++) tick(s, 1, 0.2, 100, 26);
  assert.equal(s.x, 74);
});
test('long stalls are capped rather than fully caught up', () => {
  const s = { x: 0, accumulator: 0 };
  tick(s, 1, 30, 1000, 26);
  assert.equal(s.x, 30);
});
