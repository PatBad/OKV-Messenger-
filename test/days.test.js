'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Days = require('../src/renderer/days');

const at = (d, h, m = 0) => new Date(2026, 11, d, h, m).getTime(); // December 2026, local time

test('with no day start, a day runs midnight to midnight', () => {
  assert.equal(Days.dayKey(at(17, 23, 59)), '2026-11-17');
  assert.equal(Days.dayKey(at(18, 0, 0)), '2026-11-18');
  assert.deepEqual(Days.dayBounds(at(17, 14)), { start: at(17, 0), end: at(18, 0) });
  assert.equal(Days.daysAgo(at(17, 23), at(18, 1)), 1);
});

test('a day that starts at 08:00 keeps a night shift together', () => {
  const eight = 8 * 60;
  // 20:00 on the 17th and 03:00 on the 18th are the same shift; 08:00 on the 18th starts the next one.
  assert.equal(Days.dayKey(at(17, 20), eight), Days.dayKey(at(18, 3), eight));
  assert.equal(Days.dayKey(at(18, 7, 59), eight), '2026-11-17');
  assert.equal(Days.dayKey(at(18, 8, 0), eight), '2026-11-18');
  assert.deepEqual(Days.dayBounds(at(18, 3), eight), { start: at(17, 8), end: at(18, 8) });
  assert.equal(Days.dayStart(at(18, 8), eight), at(18, 8));
  // At 03:00 on the 18th, last evening is still "today", and the morning of the 17th was too.
  assert.equal(Days.daysAgo(at(17, 20), at(18, 3), eight), 0);
  assert.equal(Days.daysAgo(at(17, 9), at(18, 3), eight), 0);
  assert.equal(Days.daysAgo(at(17, 7), at(18, 3), eight), 1);
});

test('day starts work across the end of a month and year', () => {
  const eight = 8 * 60;
  const newYear = new Date(2027, 0, 1, 2).getTime();
  assert.equal(Days.dayKey(newYear, eight), '2026-11-31');
  assert.deepEqual(Days.dayBounds(newYear, eight), { start: at(31, 8), end: new Date(2027, 0, 1, 8).getTime() });
});

test('clock times are read as minutes after midnight', () => {
  assert.equal(Days.parseClock('08:00'), 480);
  assert.equal(Days.parseClock('00:00'), 0);
  assert.equal(Days.parseClock('8:00'), null);
  assert.equal(Days.parseClock('24:00'), null);
});
