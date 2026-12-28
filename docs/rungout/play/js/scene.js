/* RungOut: draws the trainer and its operator buttons. Copyright (c) 2026 BLAN Services, LLC. All rights reserved. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {}, UI = RO.UI, h = UI.h, s = UI.s;
  var COL = { green: '#2fbf5b', red: '#e2382f', amber: '#f2a51f', blue: '#2f7de0', white: '#f6f3df' };
  RO.LAMP_COLOR = COL;
  var LT = [['LT_Green', 'green'], ['LT_Red', 'red'], ['LT_Amber', 'amber'], ['LT_Blue', 'blue'], ['LT_White', 'white']];

  /* o: { rig(), note(text), wired } */
  function Scene(o) {
    this.o = o; var me = this, g = this.g = {}; this.last = {}; this.partEls = {}; this.holdMode = false; this.min = {};
    var S = this.svg = s('svg', { viewBox: '0 0 390 212', class: 'scene', role: 'group', 'aria-label': 'The trainer' });
    S.appendChild(s('defs', null, s('radialGradient', { id: 'shine', cx: '35%', cy: '30%', r: '75%' }, s('stop', { offset: '0', 'stop-color': '#fff', 'stop-opacity': '.75' }), s('stop', { offset: '.6', 'stop-color': '#fff', 'stop-opacity': '0' }))));
    /* five lights */
    LT.forEach(function (l, i) { var x = 26 + i * 43; g[l[0]] = s('g', { class: 'lamp', 'data-lamp': l[0] }, s('circle', { cx: x, cy: 25, r: 17, class: 'bezel' }), s('circle', { cx: x, cy: 25, r: 20, class: 'halo', fill: COL[l[1]] }), s('circle', { cx: x, cy: 25, r: 13, class: 'lens', fill: COL[l[1]] }), s('circle', { cx: x, cy: 25, r: 13, fill: 'url(#shine)' }), s('text', { x: x, y: 54, class: 'lbl' }, l[1][0].toUpperCase() + l[1].slice(1))); S.appendChild(g[l[0]]); });
    /* stack light and horn */
    S.appendChild(s('path', { class: 'metal', d: 'M350 62h28v5h-28zM361 50h6v12h-6z' }));
    [['ST_Red', 'red', 5], ['ST_Amber', 'amber', 20], ['ST_Green', 'green', 35]].forEach(function (l) { g[l[0]] = s('g', { class: 'lamp' }, s('rect', { x: 349, y: l[2] - 3, width: 30, height: 20, rx: 6, class: 'halo', fill: COL[l[1]] }), s('rect', { x: 353, y: l[2], width: 22, height: 14, rx: 3, class: 'lens', fill: COL[l[1]] }), s('rect', { x: 356, y: l[2] + 2, width: 4, height: 10, rx: 2, fill: '#fff', opacity: '.35' })); S.appendChild(g[l[0]]); });
    g.Horn = s('g', { class: 'horn' }, s('path', { class: 'metal', d: 'M262 19h9l15-9v31l-15-9h-9z' }), s('path', { class: 'sound', d: 'M293 17q6 8 0 17M301 12q10 13 0 27M309 7q14 18 0 37' }), s('text', { x: 277, y: 54, class: 'lbl' }, 'Horn')); S.appendChild(g.Horn);
    /* conveyor: 300 units of belt drawn over 240 */
    var bx = function (x) { return 12 + x * 0.8; }; this.bx = bx;
    S.appendChild(s('path', { class: 'frame', d: 'M20 128v12M130 128v12M242 128v12M14 140h12M124 140h12M236 140h12' }));
    S.appendChild(s('rect', { x: 8, y: 108, width: 248, height: 20, rx: 10, class: 'belt' })); g.belt = s('path', { class: 'cleats', d: 'M18 108H246M18 128H246' }); S.appendChild(g.belt);
    g.roll = [s('path', { class: 'spoke', d: 'M11 118h14M18 111v14' }), s('path', { class: 'spoke', d: 'M239 118h14M246 111v14' })]; g.roll.forEach(function (r) { S.appendChild(r); });
    /* photo eye: it sits in the belt under the pusher and looks up. Tap it to put a hand over it. */
    g.eye = s('g', { class: 'tap eye', 'data-act': 'eye' }, s('rect', { x: 150, y: 86, width: 62, height: 47, class: 'hit' }), s('path', { class: 'beam', d: 'M172 110V90' }), s('path', { class: 'glow', d: 'M168 112L161 99H183L176 112z' }), s('rect', { x: 163, y: 111, width: 18, height: 13, rx: 3, class: 'body' }), s('circle', { cx: 172, cy: 117.5, r: 3.8, class: 'led' }), s('text', { x: 186, y: 122, class: 'tiny onbelt' }, 'Eye'));
    S.appendChild(g.eye); g.parts = s('g', { class: 'thru' }); S.appendChild(g.parts);
    /* bin, in front of the eye */
    S.appendChild(s('path', { class: 'bin thru', d: 'M146 134h52l-5 22h-42z' })); g.bin = s('text', { x: 172, y: 150, class: 'num' }, '0'); S.appendChild(g.bin);
    /* pusher */
    S.appendChild(s('rect', { x: 162, y: 60, width: 20, height: 24, rx: 3, class: 'metal' })); g.rod = s('g', { class: 'thru' }, s('path', { class: 'rod', d: 'M172 84v-14' }), s('rect', { x: 158, y: 82, width: 28, height: 6, rx: 2, class: 'plate' })); S.insertBefore(g.rod, g.parts);
    g.LS_Ret = s('circle', { cx: 190, cy: 66, r: 3.5, class: 'led end' }); g.LS_Ext = s('circle', { cx: 190, cy: 79, r: 3.5, class: 'led end' }); S.appendChild(g.LS_Ret); S.appendChild(g.LS_Ext); S.appendChild(s('text', { x: 197, y: 69, class: 'tiny' }, 'back')); S.appendChild(s('text', { x: 197, y: 82, class: 'tiny' }, 'out')); S.appendChild(s('text', { x: 156, y: 76, class: 'tiny end' }, 'Pusher'));
    g.hand = s('path', { class: 'hand thru', d: 'M166 97.5a4.5 4.5 0 0 1 4.5-4.5H186v-3h20v18h-20v-3h-9a2.5 2.5 0 0 1 0-3h-6.500a4.500 4.500 0 0 1-4.500-4.500z' }); S.appendChild(g.hand);
    UI.press(g.eye, 'Photo eye. Tap to block it or clear it.', function () { var m = o.rig().m; m.eyeBlock = m.eyeBlock ? 0 : 1; o.note && o.note(m.eyeBlock ? 'Your hand is over the photo eye. Tap it again to take it away.' : 'Photo eye clear.'); });
    /* motors with their overloads */
    /* A program that never looks at the overload has no way to know. Say so, or the ladder and the machine seem to disagree for no reason. */
    function blind(k) { var r = o.rig(), n = k === 'm1' ? 'M1_OL_OK' : 'M2_OL_OK', on = k === 'm1' ? r.c.val('M1_Run') : r.c.val('M2_Fwd') || r.c.val('M2_Rev'); return on && !RO.crossRef(r.prog, n).length ? ' This program never checks ' + n + ', so it still says run.' : ''; }
    function motor(x, y, name, k, label) {
      var q = s('g', { class: 'motor tap', 'data-act': k }, s('rect', { x: x - 24, y: y - 20, width: 54, height: 42, class: 'hit' }), s('rect', { x: x - 16, y: y - 11, width: 32, height: 22, rx: 5, class: 'body' }), s('path', { class: 'fins', d: 'M' + (x - 8) + ' ' + (y - 8) + 'v16M' + (x - 3) + ' ' + (y - 8) + 'v16M' + (x + 2) + ' ' + (y - 8) + 'v16' }), s('circle', { cx: x + 10, cy: y, r: 4.5, class: 'hub' }), k === 'm1' ? s('text', { x: x + 20, y: y - 3, class: 'tiny' }, name) : s('text', { x: x, y: y + 21, class: 'tiny mid' }, name));
      S.appendChild(q); UI.press(q, label + '. Tap to trip or reset its overload.', function () { var m = o.rig().m[k]; m.ol = m.ol ? 0 : 1; o.note && o.note(m.ol ? label + ' overload tripped.' + blind(k) + ' Tap the motor again to reset it.' : label + ' overload reset.'); }); return q;
    }
    g.m1 = motor(34, 86, 'Motor 1', 'm1', 'Conveyor motor'); g.m2 = motor(286, 128, 'Motor 2', 'm2', 'Turntable motor');
    S.appendChild(s('path', { class: 'link', d: 'M24 97L18 110' }));
    /* turntable */
    S.appendChild(s('ellipse', { cx: 346, cy: 108, rx: 36, ry: 36, class: 'plate2' })); g.turn = s('g', null, s('path', { class: 'arm', d: 'M346 108V78' }), s('circle', { cx: 346, cy: 80, r: 5, class: 'pin' }), s('path', { class: 'marks', d: 'M346 72v-1M382 108h-1M346 144v-1M310 108h1' })); S.appendChild(g.turn); g.PX_Index = s('circle', { cx: 346, cy: 67, r: 3.5, class: 'led' }); S.appendChild(g.PX_Index); S.appendChild(s('text', { x: 346, y: 155, class: 'tiny mid' }, 'Turntable'));
    /* servo slide */
    S.appendChild(s('rect', { x: 20, y: 184, width: 350, height: 7, rx: 3, class: 'rail2' })); for (var i = 0; i <= 5; i++) { S.appendChild(s('path', { class: 'tick', d: 'M' + (36 + i * 62) + ' 192v5' })); S.appendChild(s('text', { x: 36 + i * 62, y: 206, class: 'tiny mid' }, String(i * 100))); }
    g.car = s('g', { class: 'car' }, s('rect', { x: -17, y: 171, width: 34, height: 16, rx: 4 }), s('path', { d: 'M0 187v7l-3 4h6l-3-4' }), s('circle', { cx: 11, cy: 179, r: 2.6, class: 'led' })); S.appendChild(g.car); g.pos = s('text', { x: 20, y: 166, class: 'tiny' }, ''); S.appendChild(g.pos);
    this.el = h('div', { class: 'scenebox' }, S);
    /* operator buttons */
    var P = this.panel = h('div', { class: 'panel', role: 'group', 'aria-label': 'Operator buttons' }); this.btns = {};
    [['PB_Start', 'Start', 'green'], ['PB_Stop', 'Stop', 'red'], ['PB_Blue', 'Blue', 'blue'], ['PB_Yellow', 'Yellow', 'yellow']].forEach(function (b) {
      var el = h('button', { type: 'button', class: 'opb ' + b[2], 'data-pb': b[0] }, h('i'), h('span', null, b[1])); me.btns[b[0]] = el; P.appendChild(el);
      UI.hold(el, function () { if (me.holdMode) { me.set(b[0], !o.rig().m.press[b[0]]); return; } me.set(b[0], 1); }, function () { if (!me.holdMode) me.set(b[0], 0); });
    });
    this.es = UI.estop(function () { return o.rig().m.estop; }, function (on) { o.rig().m.estop = on; me.paint(); }, function (on) { o.note && o.note(on ? 'E-stop pressed. Tap it again to reset it.' : 'E-stop reset. That starts nothing by itself. Tap Start.'); }); P.appendChild(this.es);
    this.ss = h('button', { type: 'button', class: 'opb sel', onclick: function () { var m = o.rig().m; m.auto = m.auto ? 0 : 1; me.paint(); } }, h('i'), h('span', null, 'Auto')); P.appendChild(this.ss);
  }
  Scene.prototype = {
    /* A quick tap still lasts long enough for the controller to see it. */
    set: function (k, on) { var m = this.o.rig().m, me = this; if (on) { m.press[k] = 1; this.min[k] = m.t + (this.minHold || 80); this.let = this.let || {}; delete this.let[k]; } else if (m.t >= (this.min[k] || 0)) m.press[k] = 0; else { this.let = this.let || {}; this.let[k] = 1; } this.paint(); },
    letGo: function () { var m = this.o.rig().m; for (var k in this.let || {}) if (m.t >= this.min[k]) { m.press[k] = 0; delete this.let[k]; } },
    release: function () { var m = this.o.rig().m, k; for (k in m.press) m.press[k] = 0; this.let = {}; this.min = {}; },
    cls: function (key, el, c, on) { on = !!on; var id = key + c; if (this.last[id] === on) return; this.last[id] = on; el.classList.toggle(c, on); },
    attr: function (key, el, a, v) { var id = key + a; if (this.last[id] === v) return; this.last[id] = v; el.setAttribute(a, v); },
    paint: function () {
      var m = this.o.rig().m, g = this.g, me = this, k, d = m.devices(); this.letGo();
      for (k in RO.LAMPS) if (g[k]) this.cls(k, g[k], 'on', m.on[k]);
      this.attr('belt', g.belt, 'stroke-dashoffset', String(-Math.round(m.belt * 0.8 % 12 * 10) / 10)); g.roll.forEach(function (r, i) { me.attr('roll' + i, r, 'transform', 'rotate(' + Math.round(m.belt * 5 % 360) + ' ' + (i ? 246 : 18) + ' 118)'); });
      var seen = {}; m.parts.forEach(function (p) { var el = me.partEls[p.id]; if (!el) { el = s('rect', { width: 22, height: 14, rx: 2, class: 'part' }); g.parts.appendChild(el); me.partEls[p.id] = el; } seen[p.id] = 1; el.setAttribute('transform', 'translate(' + (me.bx(p.x) - 11).toFixed(1) + ' ' + (94 + RO.slid(p) * 38).toFixed(1) + ')'); });
      for (k in this.partEls) if (!seen[k]) { this.partEls[k].remove(); delete this.partEls[k]; }
      this.attr('rod', g.rod, 'transform', 'translate(0 ' + (m.cyl * 28).toFixed(1) + ')'); this.cls('ret', g.LS_Ret, 'on', d.LS_Ret); this.cls('ext', g.LS_Ext, 'on', d.LS_Ext); this.cls('eye', g.eye, 'on', d.PE_Part); this.cls('hand', g.hand, 'on', m.eyeBlock); this.cls('px', g.PX_Index, 'on', d.PX_Index);
      var bt = String(m.bin); if (this.last.bin !== bt) { this.last.bin = bt; g.bin.textContent = bt; }
      this.cls('m1r', g.m1, 'run', Math.abs(m.m1.v) > 5); this.cls('m1o', g.m1, 'trip', m.m1.ol); this.cls('m2r', g.m2, 'run', Math.abs(m.m2.v) > 5); this.cls('m2o', g.m2, 'trip', m.m2.ol);
      this.attr('turn', g.turn, 'transform', 'rotate(' + Math.round(m.m2.a % 360) + ' 346 108)');
      var a = m.axis; this.attr('car', g.car, 'transform', 'translate(' + (36 + a.phys * 0.62).toFixed(1) + ' 0)'); this.cls('caron', g.car, 'on', a.on); this.cls('carf', g.car, 'trip', a.faulted);
      var t = (a.homed ? 'Servo slide ' : 'Servo slide, not homed, reads ') + Math.round(a.pos()) + ' mm' + (a.faulted ? ', faulted at the end of travel' : a.on ? '' : ', off'); if (this.last.pos !== t) { this.last.pos = t; g.pos.textContent = t; }
      for (k in this.btns) this.cls('b' + k, this.btns[k], 'down', m.press[k]); this.cls('es', this.es, 'down', m.estop); this.es.show(); this.cls('ss', this.ss, 'auto', m.auto); var w = m.auto ? 'Auto' : 'Hand'; if (this.last.ssw !== w) { this.last.ssw = w; this.ss.lastChild.textContent = w; this.ss.setAttribute('aria-label', 'Selector switch, now in ' + w); }
    },
    setHold: function (on) { this.holdMode = on; if (!on) this.release(); this.paint(); }
  };
  RO.Scene = Scene;
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
