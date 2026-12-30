/* RungOut: a work order's clock, hints and score. Copyright (c) 2026 BLAN Services, LLC. All rights reserved. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {};
  /* What each thing costs, out of 100. */
  RO.COST = { swap: 15, hint: 10, safety: 5, fail: 5, late: 25 };
  function Job(o) { this.par = o.par || 300; this.time = 0; this.swaps = 0; this.good = 0; this.hints = 0; this.safety = 0; this.fails = 0; this.done = false; }
  Job.prototype = {
    /* One point for every 15 seconds past par, 25 at most. */
    late: function () { return Math.min(RO.COST.late, Math.max(0, Math.ceil((this.time - this.par) / 15))); },
    lines: function () {
      var C = RO.COST, l = []; function n(k, one, many) { return k === 1 ? one : k + many; }
      if (this.swaps) l.push([n(this.swaps, 'One good part swapped', ' good parts swapped'), -this.swaps * C.swap]); if (this.hints) l.push([n(this.hints, 'One hint', ' hints'), -this.hints * C.hint]);
      if (this.safety) l.push([n(this.safety, 'One safety mistake', ' safety mistakes'), -this.safety * C.safety]); if (this.fails) l.push([n(this.fails, 'One failed checkout', ' failed checkouts'), -this.fails * C.fail]);
      if (this.late()) l.push(['Slower than ' + Math.round(this.par / 60) + ' minutes', -this.late()]); return l;
    },
    score: function () { return Math.max(0, this.lines().reduce(function (s, x) { return s + x[1]; }, 100)); },
    result: function () { var s = this.score(); return { score: s, stars: s >= 90 ? 3 : s >= 70 ? 2 : 1, time: this.time }; }
  };
  RO.Job = Job;
  RO.PAR = { logic: [0, 240, 360, 480], hw: [0, 180, 300, 420], cell: 600, call: [0, 420, 600, 900] };
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
