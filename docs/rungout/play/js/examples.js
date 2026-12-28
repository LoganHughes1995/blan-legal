/* RungOut: the programs behind the element library. Copyright (c) 2026 BLAN Services, LLC. All rights reserved. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {};
  /* A library example. Lights it uses are the real ones on the trainer. */
  RO.libraryProgram = function (op) { var ex = RO.INS[op].ex, io = RO.ioTags(), have = {}; io.forEach(function (t) { have[(t.n || t).split(':')[0]] = 1; }); return RO.program(io.concat(ex[0].filter(function (t) { return !have[t.split(':')[0]]; })), [].concat(ex[1]).map(function (r) { return ['', r]; })); };
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
