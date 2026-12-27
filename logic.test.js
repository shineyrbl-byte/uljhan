import test from 'node:test'; import assert from 'node:assert/strict'; import * as L from './logic.js';
const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

test('every tangle can be undone', () => { for (let s = 1; s <= 60; s++) { const g = L.make(s % 5, rng(s)); assert.ok(L.knots(g).size >= g.p.length / 2); assert.ok(g.e.length >= g.p.length); g.way.forEach((q, i) => L.move(g, i, ...q)); assert.equal(L.knots(g).size, 0); } });
test('crossing is seen, touching ends are not', () => { assert.ok(L.cross([0, 0], [10, 10], [0, 10], [10, 0])); assert.ok(!L.cross([0, 0], [10, 10], [0, 0], [10, 0])); assert.ok(!L.cross([0, 0], [1, 1], [5, 0], [5, 9])); });
