/* RungOut: the logic troubleshooter's work orders. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   good is the working program. bad lists the rungs or presets that were changed. test() runs the machine and returns
   the first thing an operator would complain about, or null. Any repair that makes the machine right passes. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {};
  function rig(r) { var m = r.m; return {
    r: r, m: m, run: function (ms) { r.run(ms); }, tap: function (k, ms) { m.press[k] = 1; r.run(ms || 150); m.press[k] = 0; r.run(100); },
    hold: function (k) { m.press[k] = 1; r.run(200); }, let: function (k) { m.press[k] = 0; r.run(200); }, on: function (k) { return !!m.on[k]; },
    sees: function (fn, ms) { for (var i = 0; i < ms; i += 10) { r.tick(); if (fn()) return true; } return false; },
    flash: function (k, ms) { var n = 0, w = m.on[k], on = 0; for (var i = 0; i < ms; i += 10) { r.tick(); if (m.on[k] !== w) { n++; w = m.on[k]; } if (w) on += 10; } return { n: n, on: on / ms }; }
  }; }
  /* Start it, hit the E-stop, pull it back out. Nothing may move until Start is tapped again. */
  function restarts(r) {
    r.restart(); r.run(200); var t = rig(r), m = r.m; m.auto = 1; t.tap('PB_Start'); t.run(4000); m.estop = 1; t.run(5000); if (m.m1.v > 5 || m.m2.v > 5) return 'The E-stop does not stop it.';
    m.estop = 0; t.run(4000); return m.m1.v > 5 || m.m2.v > 5 || t.on('Horn') ? 'It starts again by itself after an E-stop.' : null;
  }
  function k(id, level, title, op, should, tags, rungs, bad, test, hints, found) {
    var stays = id !== 'seal' && tags.some(function (t) { return t.indexOf('Conv_Run:') === 0; }); if (stays) should = should.concat('After an E-stop nothing runs until Start is tapped again.');
    return { id: id, kind: 'logic', level: level, title: title, op: op, should: should, tags: tags, rungs: rungs, bad: bad, test: function (r) { r.restart(); r.run(200); if (r.c.mode === 'faulted') return 'The controller faults.'; return test(rig(r), r.m, r.c) || (stays ? restarts(r) : null); }, hints: hints, found: found };
  }
  var SAFE = ['Stop button is not pushed and the E-stop is out.', 'XIC(PB_Stop)XIC(EStop_OK)OTE(Safe)'];

  RO.LOGIC = [
    k('seal', 1, 'It only runs while I hold the button', 'Conveyor runs while I am on the green button. Let go and it quits.',
      ['Tap Start and the conveyor runs and stays running.', 'Tap Stop and it stops and stays stopped.', 'Green light while it runs.'],
      ['Conv_Run:BOOL::Conveyor is told to run'],
      [['Start and stop for the conveyor.', 'XIC(PB_Stop)XIC(EStop_OK)[XIC(PB_Start),XIC(Conv_Run)]OTE(Conv_Run)'], ['Run the conveyor.', 'XIC(Conv_Run)OTE(M1_Run)'], ['Running light.', 'XIC(Conv_Run)OTE(LT_Green)']],
      { rungs: { 0: 'XIC(PB_Stop)XIC(EStop_OK)[XIC(PB_Start),XIC(LT_Blue)]OTE(Conv_Run)' } },
      function (t, m) {
        if (m.m1.v > 5) return 'The conveyor runs before anyone pushes Start.'; t.tap('PB_Start', 400); if (!t.on('LT_Green') && m.m1.v < 5) return 'The conveyor quits when Start is let go.'; t.run(1000); if (m.m1.v < 50) return 'The conveyor quits when Start is let go.'; if (!t.on('LT_Green')) return 'The green light is not on while it runs.';
        t.hold('PB_Stop'); t.let('PB_Stop'); t.run(600); if (m.m1.v > 5) return 'Stop does not stop it.'; if (t.on('LT_Green')) return 'The green light stays on after it stops.'; t.tap('PB_Start'); t.run(500); m.estop = 1; t.run(300); m.estop = 0; t.run(600); return m.m1.v > 5 ? 'It starts again by itself after an E-stop.' : null;
      }, ['Watch rung 0 while you hold Start and again when you let go. What has to take over?', 'The contact around the Start button is there to hold the rung in. Which tag should it be looking at?', 'The seal-in contact should examine Conv_Run, the same bit the rung drives.'],
      'The seal-in contact on rung 0 looked at LT_Blue, which nothing turns on. It should look at Conv_Run.'),
    k('ncstop', 1, 'Start does nothing', 'I hit Start and nothing happens. But if I lean on Stop and hit Start, it runs. Makes no sense.',
      ['Tap Start and the conveyor runs and stays running.', 'Tap Stop and it stops.', 'Red light on when it is stopped.'],
      ['Conv_Run:BOOL::Conveyor is told to run'],
      [['Start and stop for the conveyor. The Stop button is wired normally closed.', 'XIC(PB_Stop)XIC(EStop_OK)[XIC(PB_Start),XIC(Conv_Run)]OTE(Conv_Run)'], ['Run the conveyor.', 'XIC(Conv_Run)OTE(M1_Run)'], ['Red light when stopped.', 'XIO(Conv_Run)OTE(LT_Red)']],
      { rungs: { 0: 'XIO(PB_Stop)XIC(EStop_OK)[XIC(PB_Start),XIC(Conv_Run)]OTE(Conv_Run)' } },
      function (t, m) { t.tap('PB_Start'); t.run(600); if (m.m1.v < 50) return 'Nothing happens when Start is pushed.'; t.tap('PB_Stop'); t.run(600); if (m.m1.v > 5) return 'Stop does not stop it.'; if (!t.on('LT_Red')) return 'The red light is not on when it is stopped.'; t.tap('PB_Start'); t.run(600); return m.m1.v < 50 ? 'It will not start a second time.' : null; },
      ['Look at PB_Stop with nobody touching the button. Is the bit on or off?', 'A normally closed button gives the controller a 1 when it is not pushed. What should the contact be looking for?', 'Change the XIO on PB_Stop to an XIC.'],
      'The Stop button is wired normally closed, so its bit is on when it is healthy. Rung 0 was looking for it to be off.')
  ];
  /* The program a player starts with. */
  RO.logicProgram = function (c, good) {
    var p = RO.program(RO.ioTags().concat(c.tags), c.rungs), b = c.bad, i; if (good) return p;
    for (i in b.rungs || {}) p.rungs[i].e = RO.parseRung(b.rungs[i]);
    if (b.swap) { var t = p.rungs[b.swap[0]]; p.rungs[b.swap[0]] = p.rungs[b.swap[1]]; p.rungs[b.swap[1]] = t; }
    if (b.add) p.rungs.push({ c: b.add[0], e: RO.parseRung(b.add[1]) });
    p.tags.forEach(function (x) { if (b.tags && x.n in b.tags) x.v = b.tags[x.n]; }); return p;
  };
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
