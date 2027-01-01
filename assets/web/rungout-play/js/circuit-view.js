/* RungOut: draws the control circuits and runs the meter. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Every part has a test point at each end. What you can see at the panel shows here (a light lit, a relay pulled in,
   a button held). What you can only find with a meter does not. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {}, UI = RO.UI, h = UI.h, s = UI.s;
  var PW = 92, WG = 46;

  /* What a good one reads, in plain words. */
  RO.goodPart = function (p) {
    var r = p.r, ohm = r >= 1000 ? r / 1000 + ' thousand ohms' : r + ' ohms';
    switch (p.k) {
      case 'wire': return 'A good wire reads close to zero volts end to end, and close to zero ohms with the power off.';
      case 'fuse': return 'A good fuse reads zero volts across it and close to zero ohms. A blown one shows the full voltage across it only when something past it is switched on. Zero volts across it does not prove it good. Check each end to the return side, or check it with ohms and the power off.';
      case 'heater': return 'The motor current runs through this. It should read close to zero volts across it.';
      case 'load': return 'A good one reads about ' + ohm + ' with the power off, and needs ' + p.v + ' volts across it to work.' + (p.sym === 'coil' || p.sym === 'motor' || p.sym === 'lamp' ? ' That is this trainer. A real AC coil, motor or filament lamp reads a lot lower on ohms than you would figure from its volts and amps, so compare it with a good one.' : '');
      case 'pin': return 'The controller turns its bit on when this terminal sees 24 volts. A good one reads about ' + ohm + '.';
      case 'pout': return 'When the program turns this bit on, 24 volts should come out of the right side.';
      case 's3': return 'Brown is 24 volts, blue is 0 volts. The black wire goes to 24 volts when it sees something. The label on a good one here says PNP.';
      default: return p.no ? 'Normally open. When the rest of its path is complete it reads the full voltage across it, then close to zero once it is worked.' : 'Normally closed. It reads close to zero across it. Once it is worked it reads the full voltage, as long as the rest of its path is complete.';
    }
  };

  function View(o) { this.o = o; this.el = h('div', { class: 'circ' }); this.last = {}; }
  View.prototype = {
    sizeList: function (list) {
      var me = this, w = 0, up = 30, dn = 30; list.forEach(function (x) { w += WG; if (x.br) { var bw = 0, y = 0; x._at = []; x.br.forEach(function (l, j) { var z = me.sizeList(l); bw = Math.max(bw, z.w); if (j) y += z.up + 4; x._at.push(y); y += z.dn; }); x._cw = bw + 8; w += x._cw; dn = Math.max(dn, y); } else { x._cw = PW; w += PW; if (x.k === 's3') dn = Math.max(dn, 62); } });
      return { w: w + WG, up: up, dn: dn };
    },
    render: function () {
      var me = this, c = this.o.c(), net = c.net, page = this.o.page && this.o.page(); UI.clear(this.el); this.items = []; this.pts = {}; this.last = {}; this.net = net;
      net.rows.forEach(function (row, i) {
        if (page && row.spec.page !== page) return; var r = row.spec, z = me.sizeList(r.e), grow = RO.grow || 1, W = Math.max(z.w + 44, ((me.o.width || me.el.clientWidth || 360) - 12) / grow), H = z.up + z.dn + 6, y = z.up + 4;
        var g = s('svg', { width: Math.round(W * grow), height: Math.round(H * grow), viewBox: '0 0 ' + W + ' ' + H, class: 'circsvg' });
        g.appendChild(s('path', { class: 'rail', d: 'M22 0V' + H + 'M' + (W - 22) + ' 0V' + H })); me.series(g, r.e, 22, y, W - 22, net);
        me.point(g, r.from, 22, y); me.point(g, r.to, W - 22, y); g.appendChild(s('text', { x: 28, y: 12, class: 'railn' }, r.from)); g.appendChild(s('text', { x: W - 28, y: 12, class: 'railn end' }, r.to));
        me.el.appendChild(h('div', { class: 'crow', 'data-row': i }, h('div', { class: 'crown' }, h('b', null, String(i + 1)), ' ' + r.note + (r.tag ? ' ' : ''), r.tag ? h('code', null, r.tag) : null), h('div', { class: 'rscroll', tabindex: '0', role: 'group', 'aria-label': 'Row ' + (i + 1) + ', ' + r.note }, g)));
      });
      this.leads(); this.update();
    },
    series: function (g, list, x0, y, x1, net) {
      var me = this, used = 0, n = 0; list.forEach(function (x) { used += x._cw; n++; }); var gap = (x1 - x0 - used) / (n + 1), x = x0;
      list.forEach(function (e) {
        me.wire(g, e._w.id, x, x + gap, y, net); x += gap;
        if (e.br) { var L = x, R = x + e._cw, last = e._at[e._at.length - 1]; g.appendChild(s('path', { class: 'wire', d: 'M' + L + ' ' + y + 'V' + (y + last) + 'M' + R + ' ' + y + 'V' + (y + last) })); e.br.forEach(function (leg, j) { me.series(g, leg, L, y + e._at[j], R, net); }); g.appendChild(s('circle', { cx: L, cy: y, r: 2.5, class: 'jn' })); g.appendChild(s('circle', { cx: R, cy: y, r: 2.5, class: 'jn' })); }
        else me.part(g, net.parts[e.id], x, y, e, net);
        x += e._cw;
      });
      if (list._end) me.wire(g, list._end.id, x, x1, y, net);
    },
    wire: function (g, id, x0, x1, y, net) {
      var me = this, p = net.parts[id], mid = (x0 + x1) / 2, k = s('g', { class: 'wtap', 'data-part': id }, s('rect', { class: 'hit', x: mid - 12, y: y - 22, width: 24, height: 36 }), s('path', { class: 'wire', d: 'M' + x0 + ' ' + y + 'H' + x1 }), s('text', { x: mid, y: y - 7, class: 'wn' }, String(p.num)));
      g.insertBefore(k, g.firstChild); UI.press(k, p.name, function () { me.o.part(id); });
    },
    point: function (g, n, x, y) {
      var me = this, k = s('g', { class: 'pt', 'data-pt': n }, s('circle', { cx: x, cy: y, r: 17, class: 'hit' }), s('circle', { cx: x, cy: y, r: 5, class: 'dot' })); g.appendChild(k); (this.pts[n] = this.pts[n] || []).push({ g: k, x: x, y: y });
      UI.press(k, 'Test point, ' + RO.pointName(this.net, n), function () { me.o.point(n); });
    },
    part: function (g, p, x, y, e, net) {
      var me = this, cx = x + PW / 2, a = cx - 19, b = cx + 19, k = s('g', { class: 'cp s-' + p.sym, 'data-part': p.id }), col = RO.LAMP_COLOR[p.color] || '#f2a51f', q;
      function P(d, c) { var n = s('path', { class: c || 'sy', d: d }); k.appendChild(n); return n; }
      function T(t, xx, yy, c) { k.appendChild(s('text', { x: xx, y: yy, class: c || 'cn' }, t)); }
      k.appendChild(s('rect', { class: 'hit', x: cx - 26, y: y - 28, width: 52, height: 54 })); P('M' + x + ' ' + y + 'H' + a + 'M' + b + ' ' + y + 'H' + (x + PW), 'wire');
      T(p.short || p.id, cx, y - 17);
      var contact = { pb: 1, sel: 1, estop: 1, foot: 1, ls: 1 }[p.sym];
      if (contact) {
        k.appendChild(s('circle', { cx: a + 6, cy: y, r: 3.5, class: 'ring' })); k.appendChild(s('circle', { cx: b - 6, cy: y, r: 3.5, class: 'ring' }));
        P('M' + a + ' ' + y + 'h2.5M' + b + ' ' + y + 'h-2.5', 'wire'); var up = p.no ? -8 : 3.5; q = s('g', { class: 'blade' });
        if (p.sym === 'pb') q.appendChild(s('path', { class: 'sy', d: 'M' + (a + 3) + ' ' + (y + up) + 'H' + (b - 3) + 'M' + cx + ' ' + (y + up) + 'V' + (y - 13) }));
        else if (p.sym === 'estop') { q.appendChild(s('path', { class: 'sy', d: 'M' + (a + 3) + ' ' + (y + up) + 'H' + (b - 3) + 'M' + cx + ' ' + (y + up) + 'V' + (y - 9) })); q.appendChild(s('path', { class: 'mush', d: 'M' + (cx - 9) + ' ' + (y - 9) + 'q9 -9 18 0z' })); }
        else if (p.sym === 'sel') q.appendChild(s('path', { class: 'sy', d: 'M' + (a + 3) + ' ' + (y + up) + 'H' + (b - 3) + 'M' + cx + ' ' + (y + up) + 'V' + (y - 12) + 'M' + (cx - 5) + ' ' + (y - 12) + 'h10' }));
        else q.appendChild(s('path', { class: 'sy', d: 'M' + (a + 8) + ' ' + (y - 2) + 'L' + (b - 5) + ' ' + (y - 11) + (p.sym === 'ls' ? 'M' + (cx - 4) + ' ' + (y - 4) + 'v7l8 -8' : 'M' + (cx - 5) + ' ' + (y - 7) + 'v9h10') }));
        k.appendChild(q); this.items.push({ id: p.id, f: function (c) { return c.act[p.by] ? 'translate(0 ' + (p.no ? 5 : 5.5) + ')' : ''; }, n: q, a: 'transform' });
      } else if (p.sym === 'con') { P('M' + a + ' ' + y + 'H' + (cx - 5) + 'M' + (cx + 5) + ' ' + y + 'H' + b, 'wire'); P('M' + (cx - 5) + ' ' + (y - 10) + 'v20M' + (cx + 5) + ' ' + (y - 10) + 'v20' + (p.no ? '' : 'M' + (cx - 9) + ' ' + (y + 9) + 'L' + (cx + 9) + ' ' + (y - 9))); }
      else if (p.sym === 'ol') { P('M' + a + ' ' + y + 'H' + (cx - 5) + 'M' + (cx + 5) + ' ' + y + 'H' + b, 'wire'); P('M' + (cx - 5) + ' ' + (y - 10) + 'v20M' + (cx + 5) + ' ' + (y - 10) + 'v20M' + (cx - 9) + ' ' + (y + 9) + 'L' + (cx + 9) + ' ' + (y - 9)); q = s('text', { x: cx, y: y + 24, class: 'cs' }, ''); k.appendChild(q); this.items.push({ id: p.id, n: q, f: function (c) { return c.act[p.by] ? 'tripped' : 'reset'; }, t: 1 }); }
      else if (p.sym === 'fuse') P('M' + a + ' ' + y + 'q9.5 -15 19 0t19 0');
      else if (p.sym === 'heater') P('M' + a + ' ' + y + 'h6q0 -11 9 -11t7 9q0 7 -5 7t-4 -7q2 -9 9 -9t10 11h6');
      else if (p.sym === 'pin' || p.sym === 'pout') { k.appendChild(s('rect', { class: 'mod', x: a, y: y - 11, width: 38, height: 22, rx: 3 })); T(p.sym === 'pin' ? 'IN' : 'OUT', cx + (p.sym === 'pin' ? -6 : -6), y + 4, 'cs'); q = s('circle', { cx: cx + 12, cy: y, r: 3.5, class: 'led' }); k.appendChild(q); this.items.push({ id: p.id, n: q, c: 'on', f: function (c) { return p.sym === 'pin' ? me.o.bit && me.o.bit(p.tag) : c.act[p.tag]; } }); }
      else if (p.sym === 's3') {
        k.appendChild(s('rect', { class: 'mod', x: a, y: y - 11, width: 38, height: 24, rx: 4 })); T('eye', cx - 6, y + 4, 'cs'); if (/^PX/.test(p.id)) k.lastChild.textContent = 'prox'; q = s('circle', { cx: cx + 13, cy: y - 5, r: 2.8, class: 'led' }); k.appendChild(q); this.items.push({ id: p.id, n: q, c: 'on', f: function (c) { return c.sees(p); } });
        P('M' + cx + ' ' + (y + 13) + 'V' + (y + 40), 'wire'); T('blue', cx - 16, y + 27, 'cs'); T('brown', x + 14, y + 13, 'cs'); T('black', x + PW - 14, y + 13, 'cs');
      } else { /* loads */
        var gl = s('circle', { cx: cx, cy: y, r: 20, class: 'halo', fill: col }); k.appendChild(gl); k.appendChild(s('circle', { cx: cx, cy: y, r: 13, class: 'load' })); P('M' + a + ' ' + y + 'H' + (cx - 13) + 'M' + (cx + 13) + ' ' + y + 'H' + b, 'wire');
        if (p.sym === 'lamp') { var f = s('circle', { cx: cx, cy: y, r: 12, class: 'glass', fill: col }); k.appendChild(f); P('M' + (cx - 9) + ' ' + (y - 9) + 'l18 18M' + (cx - 9) + ' ' + (y + 9) + 'l18 -18', 'rays'); this.items.push({ id: p.id, n: f, a: 'opacity', f: function (c) { return (0.12 + 0.88 * Math.min(1, Math.max(0, c.load(p.id)))).toFixed(2); } }); this.items.push({ id: p.id, n: gl, a: 'opacity', f: function (c) { return (0.45 * Math.min(1, Math.max(0, c.load(p.id) - 0.1))).toFixed(2); } }); }
        else { gl.setAttribute('opacity', '0'); T({ coil: 'coil', horn: 'horn', motor: 'M', valve: 'valve', brake: 'brake' }[p.sym] || '', cx, y + 4, p.sym === 'motor' ? 'mm' : 'cs'); q = s('text', { x: cx, y: y + 26, class: 'cs live' }, ''); k.appendChild(q); this.items.push({ id: p.id, n: q, t: 1, f: function (c) { return p.relay ? c.coil[p.id] && c.coil[p.id].on ? 'pulled in' : c.load(p.id) > 0.15 ? 'humming' : '' : p.sym === 'coil' ? c.load(p.id) > 0.7 ? 'pulled in' : c.load(p.id) > 0.15 ? 'humming' : '' : p.sym === 'motor' ? c.load(p.id) > 0.7 ? 'running' : c.load(p.id) > 0.15 ? 'straining' : '' : p.sym === 'horn' ? c.load(p.id) > 0.7 ? 'sounding' : c.load(p.id) > 0.15 ? 'clicking' : '' : p.sym === 'brake' ? c.load(p.id) > 0.7 ? 'let go' : 'holding' : c.load(p.id) > 0.7 ? 'shifted' : ''; } }); this.items.push({ id: p.id, n: k, c: 'live', f: function (c) { return c.load(p.id) > 0.7; } }); }
      }
      UI.press(k, p.name, function () { me.o.part(p.id); }); g.appendChild(k);
      if (p.sym === 's3') { this.wire(g, e._w3.id, cx, cx + 1, y + 58, net); var w3 = g.firstChild; w3.querySelector('path').setAttribute('d', 'M' + cx + ' ' + (y + 40) + 'V' + (y + 58)); w3.querySelector('text').setAttribute('x', cx + 16); w3.querySelector('text').setAttribute('y', y + 52); w3.querySelector('.hit').setAttribute('x', cx + 18); g.appendChild(s('text', { x: cx - 5, y: y + 60, class: 'railn end' }, '0V')); this.point(g, p.c, cx, y + 40); }
      this.point(g, p.a, x + 2, y); this.point(g, p.b, x + PW - 2, y);
    },
    /* Put the two leads on the drawing. */
    leads: function () {
      var l = this.o.leads(), n, me = this; for (n in this.pts) this.pts[n].forEach(function (p) { p.g.classList.toggle('red', l.red === n); p.g.classList.toggle('black', l.black === n); });
    },
    update: function () {
      var c = this.o.c(); this.items.forEach(function (q) { var v = q.f(c); if (q.c) v = !!v; if (v === q.was) return; q.was = v; if (q.t) q.n.textContent = v; else if (q.c) q.n.classList.toggle(q.c, v); else q.n.setAttribute(q.a, v); });
    }
  };
  RO.CircuitView = View;

  /* ---------- the meter ---------- */
  function Meter(o) {
    this.o = o; this.mode = 'V'; this.lead = 'black'; this.red = null; this.black = null; var me = this;
    this.big = h('div', { class: 'read', role: 'status', 'aria-live': 'off' }, '- - -'); this.sub = h('div', { class: 'msub' });
    this.bV = UI.btn('Volts', function () { me.setMode('V'); }, 'mm'); this.bR = UI.btn('Ohms', function () { me.setMode('R'); }, 'mm');
    this.lb = UI.btn('', function () { me.lead = 'black'; me.paint(); }, 'lead black'); this.lr = UI.btn('', function () { me.lead = 'red'; me.paint(); }, 'lead red');
    this.el = h('div', { class: 'meter', role: 'group', 'aria-label': 'Meter' }, h('div', { class: 'mface' }, this.big, this.sub), h('div', { class: 'mkeys' }, h('div', { class: 'mrow' }, this.bV, this.bR), h('div', { class: 'mrow' }, this.lb, this.lr))); this.paint();
  }
  Meter.prototype = {
    put: function (n) { this[this.lead] = n; if (this.lead === 'black' && !this.red) this.lead = 'red'; this.warned = 0; this.paint(); this.o.moved(); },
    lift: function () { this.red = this.black = null; this.lead = 'black'; this.paint(); },
    setMode: function (m) { this.mode = m; this.warned = 0; this.paint(); },
    /* The number on the display, worked out from the circuit. */
    value: function () {
      var c = this.o.c(), a = this.red, b = this.black; if (!a || !b) return { t: '- - -', u: 'Put a lead on two test points.' };
      if (this.mode === 'V') { var v = c.volts(a, b), ac = this.ac(a) || this.ac(b); if (ac) v = Math.abs(v); if (Math.abs(v) < 0.005) v = 0; return { t: Math.abs(v) < 10 ? v.toFixed(2) : v.toFixed(1), u: ac ? 'volts AC' : 'volts DC', v: v }; }
      if (c.power) return { t: 'HOT', u: 'Turn the power off to read ohms.', hot: 1 };
      var r = c.ohms(a, b); if (r === Infinity) return { t: 'OL', u: 'open, no path', v: r }; return { t: r < 1000 ? r.toFixed(1) : r < 1e6 ? (r / 1000).toFixed(2) : (r / 1e6).toFixed(2), u: r < 1000 ? 'ohms' : r < 1e6 ? 'thousand ohms' : 'million ohms', v: r };
    },
    ac: function (n) { var net = this.o.c().net, i; if (!net.acn) { net.acn = {}; var hot = {}; this.o.c().spec.sources.forEach(function (s) { if (s.v > 100) hot[s.p] = hot[s.n] = 1; }); net.rows.forEach(function (r) { if (hot[r.spec.from] || hot[r.spec.to]) { hot[r.spec.from] = hot[r.spec.to] = 1; } }); for (i in net.parts) { var p = net.parts[i], sp = net.rows[p.row].spec; if (hot[sp.from] || hot[sp.to]) { net.acn[p.a] = net.acn[p.b] = 1; } } for (i in hot) net.acn[i] = 1; } return net.acn[n]; },
    tick: function () { var r = this.value(); if (r.hot && !this.warned) { this.warned = 1; this.o.mistake('Ohms on a live circuit. On a real panel that can wreck a meter or hurt you. Power off first.'); } if (this.was !== r.t + r.u) { this.was = r.t + r.u; this.big.textContent = r.t; this.sub.textContent = r.u; } return r; },
    paint: function () {
      var net = this.o.c().net, me = this; this.bV.setAttribute('aria-pressed', String(this.mode === 'V')); this.bR.setAttribute('aria-pressed', String(this.mode === 'R'));
      [['black', this.lb], ['red', this.lr]].forEach(function (x) { x[1].textContent = me[x[0]] ? RO.pointName(net, me[x[0]]) : (x[0] === 'black' ? 'Black' : 'Red') + ' lead'; x[1].setAttribute('aria-pressed', String(me.lead === x[0])); x[1].setAttribute('aria-label', (x[0] === 'black' ? 'Black' : 'Red') + ' lead' + (me[x[0]] ? ', on ' + RO.pointName(net, me[x[0]]) : ', not placed') + (me.lead === x[0] ? ', next tap moves it' : '')); }); this.tick();
    }
  };
  RO.Meter = Meter;
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
