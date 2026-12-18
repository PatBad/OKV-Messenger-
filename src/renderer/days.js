'use strict';

// Which "day" a message belongs to on the board. Most clinics use midnight to midnight, but an after-hours
// clinic can start its day at, say, 08:00 (brand.json "dayStartsAt"), so a whole night shift stays under one
// banner instead of being split at midnight. Shared by the page and the main process, and unit-tested.
// `startMinutes` is minutes after midnight when the day begins (0 = midnight, 480 = 08:00).

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Days = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const at = (y, m, d, startMinutes) => new Date(y, m, d, 0, startMinutes).getTime();

  /** When the day containing `ts` began. */
  function dayStart(ts, startMinutes = 0) {
    const d = new Date(ts);
    const start = at(d.getFullYear(), d.getMonth(), d.getDate(), startMinutes);
    return ts >= start ? start : at(d.getFullYear(), d.getMonth(), d.getDate() - 1, startMinutes);
  }

  /** The start and end (exclusive) of the day containing `ts`. */
  function dayBounds(ts, startMinutes = 0) {
    const start = dayStart(ts, startMinutes);
    const d = new Date(start);
    return { start, end: at(d.getFullYear(), d.getMonth(), d.getDate() + 1, startMinutes) };
  }

  /** A key that is the same for every moment of one day, e.g. '2026-11-17' (month is 0-based). */
  function dayKey(ts, startMinutes = 0) {
    const d = new Date(dayStart(ts, startMinutes));
    return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  }

  /** 0 when `ts` is in the same day as `now`, 1 the day before, and so on. */
  function daysAgo(ts, now, startMinutes = 0) {
    const calendar = (t) => {
      const d = new Date(dayStart(t, startMinutes));
      return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    };
    return Math.round((calendar(now) - calendar(ts)) / 86400000);
  }

  /** '08:00' -> 480, or null if it isn't a time. */
  function parseClock(text) {
    const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(text || ''));
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  }

  return { dayStart, dayBounds, dayKey, daysAgo, parseClock };
});
