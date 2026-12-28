/* RungOut: the virtual trainer. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Lights, stack light, horn, conveyor with a photo eye and a pusher, turntable, servo slide, operator buttons.
   Everything moves on the same clock as the controller. With wiring (js/cell.js) each signal goes through a circuit. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {};
  RO.IO = {
    in: {
      PB_Start: 'Green start button, normally open', PB_Stop: 'Red stop button, wired normally closed', EStop_OK: 'E-stop string, on when the E-stop is pulled out',
      SS_Auto: 'Selector switch, on in Auto', PB_Blue: 'Blue button, normally open', PB_Yellow: 'Yellow button, normally open',
      PE_Part: 'Photo eye at the pusher, on while a part is over it', LS_Ret: 'Pusher is all the way back', LS_Ext: 'Pusher is all the way out',
      PX_Index: 'Prox on the turntable, one pulse per turn', M1_Aux: 'Conveyor contactor is pulled in', M1_OL_OK: 'Conveyor overload is healthy', M2_OL_OK: 'Turntable overload is healthy'
    },
    out: {
      LT_Green: 'Green light', LT_Red: 'Red light', LT_Amber: 'Amber light', LT_Blue: 'Blue light', LT_White: 'White light',
      M1_Run: 'Conveyor motor', M2_Fwd: 'Turntable forward', M2_Rev: 'Turntable reverse', SOL_Push: 'Pusher air valve', Horn: 'Horn',
      ST_Red: 'Stack light, red', ST_Amber: 'Stack light, amber', ST_Green: 'Stack light, green'
    }
  };
  RO.IO.inputs = Object.keys(RO.IO.in); RO.IO.outputs = Object.keys(RO.IO.out);
  /* Rows for a program's tag list: every input, output and the slide. */
  RO.ioTags = function () {
    var t = [], k;
    for (k in RO.IO.in) t.push({ n: k, t: 'BOOL', v: 0, d: RO.IO.in[k] });
    for (k in RO.IO.out) t.push({ n: k, t: 'BOOL', v: 0, d: RO.IO.out[k] });
    t.push({ n: 'Slide', t: 'AXIS', v: 0, d: 'Servo slide, 0 to 500 mm' }); return t;
  };

  /* ---------- servo slide ---------- */
  var MAX = 500, HARD = 512, VMAX = 600;
  function Axis() { this.phys = 140; this.zero = 140; this.v = 0; this.on = false; this.powered = true; this.homed = false; this.faulted = false; this.up = 0; this.cmd = null; }
  Axis.prototype = {
    pos: function () { return this.phys - this.zero; },
    mirror: function (o) { o.Position = Math.round(this.pos() * 10) / 10; o.On = this.on ? 1 : 0; o.Homed = this.homed ? 1 : 0; o.Moving = Math.abs(this.v) > 0.5 ? 1 : 0; o.Faulted = this.faulted ? 1 : 0; },
    start: function (c) { if (this.cmd) this.cmd.state = 'stopped'; c.state = 'run'; return this.cmd = c; },
    enable: function (on) {
      if (on && (this.faulted || !this.powered)) return null;
      if (!on) { this.off(); return { state: 'done' }; }
      if (this.on) return { state: 'done' };
      return this.start({ type: 'on', t: 120, slow: 1 });
    },
    off: function () { this.on = false; if (this.cmd) { this.cmd.state = 'stopped'; this.cmd = null; } },
    home: function () { if (this.on) this.homed = false; return this.on ? this.start({ type: 'home', moves: 1, slow: 1, v: -150 }) : null; },
    move: function (p, v) { return this.on && v > 0 ? this.start({ type: 'move', moves: 1, to: p, v: Math.min(v, VMAX) }) : null; },
    jog: function (dir, v) { return this.on && v > 0 ? this.start({ type: 'jog', moves: 1, v: dir * Math.min(v, VMAX) }) : null; },
    stop: function () { return this.on ? this.start({ type: 'stop', moves: 1 }) : null; },
    reset: function () { this.faulted = false; return { state: 'done' }; },
    trip: function () { this.faulted = true; this.on = false; this.v = 0; if (this.cmd) { this.cmd.state = 'error'; this.cmd = null; } },
    step: function (dt) {
      var c = this.cmd, s = dt / 1000, want = 0, acc = 2400 * s;
      if (!this.powered && this.on) this.off();
      if (c && c.type === 'on') { c.t -= dt; if (c.t <= 0) { this.on = true; c.state = 'done'; this.cmd = null; } return; }
      if (c && c.type === 'home') want = c.v;
      if (c && c.type === 'jog') want = c.v;
      if (c && c.type === 'move') { var d = c.to - this.pos(), stopV = Math.sqrt(2 * 2000 * Math.abs(d)); want = Math.sign(d) * Math.min(c.v, stopV); if (Math.abs(d) < 0.6 || Math.abs(this.v * s) > Math.abs(d)) { this.phys = c.to + this.zero; this.v = 0; c.state = 'done'; this.cmd = null; want = 0; } }
      if (!this.on) want = 0;
      this.v += Math.max(-acc, Math.min(acc, want - this.v));
      if (c && c.type === 'stop' && Math.abs(this.v) < 0.5) { c.state = 'done'; this.cmd = null; }
      this.phys += this.v * s;
      if (c && c.type === 'home' && this.phys <= 0) { this.phys = 0; this.zero = 0; this.v = 0; this.homed = true; c.state = 'done'; this.cmd = null; }
      else if (this.phys > HARD || this.phys < -12) { this.phys = Math.max(-12, Math.min(HARD, this.phys)); this.trip(); }
    }
  };

  /* The photo eye sits in the belt and looks up. It sees a part only while some of that part is really over it:
     not one that is about to get there, and not one the pusher has already slid off the belt. */
  function seen(q) { return Math.abs(q.x - EYE) < HALF && RO.slid(q) < 0.4; }
  /* How far a part has been pushed, 0 on the belt to 1 in the bin. */
  RO.slid = function (q) { return q.push ? Math.min(1, q.push - 1) : 0; };

  /* ---------- the machine ---------- */
  function Machine(wiring) { this.outputs = RO.IO.outputs; this.wiring = wiring || null; this.reset(); }
  Machine.prototype = {
    reset: function () {
      this.t = 0; this.press = { PB_Start: 0, PB_Stop: 0, PB_Blue: 0, PB_Yellow: 0 }; this.estop = 0; this.auto = 1; this.eyeBlock = 0;
      this.cmd = {}; var s = this; RO.IO.outputs.forEach(function (k) { s.cmd[k] = 0; });
      this.on = Object.assign({}, this.cmd);                 /* what is really powered */
      this.m1 = { pull: 0, in: 0, v: 0, ol: 0 }; this.m2 = { f: 0, r: 0, v: 0, a: 0, ol: 0, both: 0, turns: 0 };
      this.cyl = 0; this.parts = []; this.gap = 0; this.bin = 0; this.missed = 0; this.bat = 0; this.belt = 0;
      this.axis = new Axis(); if (this.wiring) this.wiring.reset();
    },
    /* The state of each field device, before any wiring. */
    devices: function () {
      var p = this.press, eye = this.eyeBlock || this.parts.some(seen), a = ((this.m2.a % 360) + 360) % 360;
      return {
        PB_Start: p.PB_Start, PB_Stop: !p.PB_Stop, EStop_OK: !this.estop, SS_Auto: this.auto, PB_Blue: p.PB_Blue, PB_Yellow: p.PB_Yellow,
        PE_Part: eye, LS_Ret: this.cyl < 0.03, LS_Ext: this.cyl > 0.97, PX_Index: a < 24, M1_Aux: this.m1.in, M1_OL_OK: !this.m1.ol, M2_OL_OK: !this.m2.ol
      };
    },
    readInputs: function () { var d = this.devices(); this.axis.powered = !this.estop; return this.wiring ? this.wiring.inputs(d) : d; },
    writeOutputs: function (o) { for (var k in o) this.cmd[k] = o[k] ? 1 : 0; },
    step: function (dt) {
      this.t += dt; var s = dt / 1000, me = this, k, live = !this.estop;
      if (this.wiring) this.on = this.wiring.outputs(this.cmd, this.devices(), this, dt);
      else for (k in this.cmd) this.on[k] = this.cmd[k] && (live || LAMPS[k]) ? 1 : 0;
      /* contactors take about 30 ms to pull in, so a chattering output never gets there */
      var m = this.m1; m.pull = Math.max(0, Math.min(40, m.pull + (this.on.M1_Run ? dt : -2 * dt))); m.in = m.pull >= 30 ? 1 : 0;
      var run1 = m.in && !m.ol && (this.wiring ? this.wiring.motor(1) : live); m.v += Math.max(-600 * s, Math.min(600 * s, (run1 ? 100 : 0) - m.v));
      var n = this.m2; n.f = Math.max(0, Math.min(40, n.f + (this.on.M2_Fwd ? dt : -2 * dt))); n.r = Math.max(0, Math.min(40, n.r + (this.on.M2_Rev ? dt : -2 * dt)));
      var f = n.f >= 30, r = n.r >= 30, ok2 = !n.ol && (this.wiring ? this.wiring.motor(2) : live);
      if (f && r && ok2) { n.both += dt; if (n.both > 120) n.ol = 1; } else n.both = 0;
      n.v += Math.max(-500 * s, Math.min(500 * s, (ok2 && f !== r ? (f ? 150 : -150) : 0) - n.v));
      var a0 = Math.floor(n.a / 360); n.a += n.v * s; if (Math.floor(n.a / 360) !== a0) n.turns++;
      this.cyl = Math.max(0, Math.min(1, this.cyl + (this.on.SOL_Push ? 1 : -1) * s / 0.4));
      /* parts */
      var dx = m.v * s; this.belt += dx; this.gap += dx;
      var tail = this.parts[this.parts.length - 1];
      if (this.gap >= 150 && (!tail || tail.x >= -20 + ROOM)) { this.gap = 0; this.parts.push({ x: -20, id: ++this.bat }); }
      /* Oldest first, so each part can only close up to the one ahead of it. A pusher left out holds back what has not reached it yet. */
      var ahead = Infinity;
      this.parts = this.parts.filter(function (q) {
        if (q.push) { q.push += s * 3; if (q.push > 2) { me.bin++; return false; } if (RO.slid(q) < 0.4) ahead = q.x; return true; }
        if (me.cyl > 0.3 && Math.abs(q.x - EYE) < HALF + 6) { q.push = 1; ahead = q.x; return true; }
        var held = me.cyl > 0.15 && q.x < EYE && q.x > EYE - HALF - 18;
        if (!held) q.x = Math.max(q.x, Math.min(q.x + dx, ahead - ROOM)); ahead = q.x; if (q.x > LEN + 20) { me.missed++; return false; } return true;
      });
      this.axis.powered = live; this.axis.step(dt);
    }
  };
  var LAMPS = { LT_Green: 1, LT_Red: 1, LT_Amber: 1, LT_Blue: 1, LT_White: 1, ST_Red: 1, ST_Amber: 1, ST_Green: 1, Horn: 1 };
  var EYE = 200, HALF = 14, LEN = 300, ROOM = 34;   /* a part is 28 long, and two never sit closer than ROOM */
  RO.GEOM = { EYE: EYE, HALF: HALF, LEN: LEN, MAX: MAX }; RO.LAMPS = LAMPS;
  RO.Machine = Machine; RO.Axis = Axis;

  /* Controller plus machine on one 10 ms clock. */
  function Rig(prog, wiring) { this.m = new Machine(wiring); this.prog = prog; this.c = new RO.Controller(prog, this.m); this.c.mode = 'run'; }
  Rig.prototype = {
    tick: function () { this.c.scan(10); this.m.step(10); },
    run: function (ms) { for (var i = 0; i < ms; i += 10) this.tick(); return this; },
    restart: function () { this.m.reset(); this.c.mode = 'run'; this.c.load(this.c.prog); }
  };
  RO.Rig = Rig;
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
