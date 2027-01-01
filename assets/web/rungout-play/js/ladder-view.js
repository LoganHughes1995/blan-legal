/* RungOut: draws ladder logic and keeps it live. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Contacts and coils use the plain ladder symbols that electrical prints have used for a century. The look is our own. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {}, UI = RO.UI, h = UI.h, s = UI.s;
  var CW = 90, BW = 176, UP = 40, DN = 20, ROW = 17;
  function split(name) {
    if (name === '?') return ['', 'pick a tag']; var max = 13; if (name.length <= max) return ['', name];
    var cut = -1, i; for (i = 1; i < name.length - 1; i++) if ((name[i] === '_' || name[i] === '.') && i <= max) cut = name[i] === '.' ? i - 1 : i; if (cut < 2 || name.length - cut - 1 > max + 3) cut = max - 1;
    var b = name.slice(cut + 1); return [name.slice(0, cut + 1), b.length > max + 1 ? b.slice(0, max) + '…' : b];
  }
  function chop(t, n) { return t.length > n ? t.slice(0, n - 1) + '…' : t; }
  var BITS = { TIMER: ['EN', 'TT', 'DN'], COUNTER: ['CU', 'CD', 'DN'], MOTION: ['EN', 'IP', 'DN', 'ER'] };

  /* o: { ctl, edit, preset(tag), names, flow, tap(x, list, i, rung), branch(br, rung), moveEnd(br, side, n), gap(list, i, rung), rung(i), width } */
  /* A finger or mouse on the grip at one end of a branch. A tap still opens the branch. A drag moves that end to another
     point on the same rung. go(n) is how many elements the branch takes in (or puts back out, below zero). */
  function drag(k, svg, y, by, spots, go) {
    var from = null, moved = false, best = null, marks = null, line = null;
    function x(e) { var r = svg.getBoundingClientRect(); return (e.clientX - r.left) * (r.width ? svg.viewBox.baseVal.width / r.width : 1); }
    function done() { from = null; if (marks) marks.remove(); marks = line = null; svg.classList.remove('dragging'); }
    k.addEventListener('pointerdown', function (e) { if (e.button || from) return; from = { x: e.clientX, y: e.clientY, id: e.pointerId }; moved = false; best = null; try { k.setPointerCapture(e.pointerId); } catch (er) { /* already gone */ } });
    k.addEventListener('pointermove', function (e) {
      if (!from || e.pointerId !== from.id) return; if (!moved && Math.abs(e.clientX - from.x) + Math.abs(e.clientY - from.y) < 8) return;
      if (!moved) { moved = true; svg.classList.add('dragging'); marks = s('g', { class: 'drops' }, spots.map(function (p) { return p.n = s('circle', { cx: p.x, cy: y, r: 7 }); }), line = s('path', { d: '' })); svg.appendChild(marks); }
      /* a rung that is wider than the screen slides along when the finger gets to the edge */
      var box = svg.parentNode, b = box.getBoundingClientRect ? box.getBoundingClientRect() : null; if (b && b.width) { if (e.clientX > b.right - 28) box.scrollLeft += 12; else if (e.clientX < b.left + 28) box.scrollLeft -= 12; }
      var at = x(e); best = spots.reduce(function (a, p) { return Math.abs(p.x - at) < Math.abs(a.x - at) ? p : a; }); spots.forEach(function (p) { p.n.classList.toggle('on', p === best); });
      line.setAttribute('d', 'M' + best.x + ' ' + y + 'V' + by);
    });
    k.addEventListener('pointerup', function (e) { if (!from || e.pointerId !== from.id) return; var n = moved && best ? best.n0 : 0; done(); if (n) go(n); });
    k.addEventListener('pointercancel', done);
    k.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });
    /* letting go after a drag is not a tap */
    k.addEventListener('click', function (e) { if (moved) { moved = false; e.stopImmediatePropagation(); e.stopPropagation(); } }, true);
  }

  function View(o) { this.o = o; this.el = h('div', { class: 'ladder' }); this.rungs = []; }
  View.prototype = {
    G: function () { return this.o.edit ? 40 : 10; },
    boxRows: function (x) {
      var d = RO.INS[x.op], c = this.o.ctl, rows = [], me = this;
      d.args.forEach(function (a, k) {
        var ref = x.a[k], lit = RO.NUM_RE.test(ref);
        if (a.t === 'TIMER' || a.t === 'COUNTER') { rows.push({ l: a.n, v: ref }); if (ref !== '?' && !c && me.o.preset) rows.push({ l: 'Preset', v: me.o.preset(ref) + (a.t === 'TIMER' ? ' ms' : '') }); else if (ref !== '?') { rows.push({ l: 'Preset', live: ref + '.PRE', unit: a.t === 'TIMER' ? ' ms' : '' }); rows.push({ l: 'Accum', live: ref + '.ACC', unit: a.t === 'TIMER' ? ' ms' : '' }); rows.bits = [ref, BITS[a.t]]; } }
        else if (a.t === 'MOTION') { rows.push({ l: 'Control', v: ref }); if (ref !== '?') rows.bits = [ref, BITS.MOTION]; }
        else { rows.push({ l: a.n.replace('Direction 0 or 1', 'Direction').replace('Destination', 'Goes to').replace('Storage bit', 'Memory').replace('Output bit', 'Output').replace(' limit', ''), v: ref, live: ref !== '?' && !lit ? ref : null, both: 1 }); }
      });
      return rows;
    },
    size: function (x) {
      var me = this, G = this.G();
      if (x.br) {
        var w = 0, y = 0, at = []; x.br.forEach(function (l, j) { var b = me.measure(l); w = Math.max(w, b.w); if (j) y += b.up + 8; at.push(y); y += b.dn; });
        var first = me.measure(x.br[0]); return x._z = { w: Math.max(w, this.o.edit ? 60 : 30) + 28, up: first.up, dn: y + (this.o.edit ? 10 : 2), at: at };
      }
      var d = RO.INS[x.op]; var wide = CW; if (!this.o.edit && d.args.length) { var t = split(x.a[0]); wide = Math.max(62, Math.max(t[0].length, t[1].length) * 7 + 8); }
      if (d.sym !== 'box') return x._z = { w: d.sym === 'afi' || d.sym === 'nop' ? 72 : wide, up: d.args.length ? UP : 22, dn: DN };
      var r = this.boxRows(x), n = r.length; return x._z = { w: BW, up: 15, dn: 16 + n * ROW + (r.bits ? 24 : 6), rows: r };
    },
    measure: function (list) {
      var me = this, G = this.G(), w = G, up = 16, dn = 14; list.forEach(function (x) { var z = me.size(x); w += z.w + G; up = Math.max(up, z.up); dn = Math.max(dn, z.dn); });
      if (!list.length) w = this.o.edit ? 60 : 30; return list._z = { w: w, up: up, dn: dn };
    },
    /* Draw everything. */
    render: function (prog) {
      var me = this; this.prog = prog; this.rungs = []; this.width = this.o.width || this.el.clientWidth || 360; UI.clear(this.el);
      prog.rungs.forEach(function (r, i) { me.el.appendChild(me.drawRung(r, i)); });
      if (this.o.edit) this.el.appendChild(h('div', { class: 'endrung' }, UI.btn('+ Add a rung', function () { me.o.addRung(prog.rungs.length); }, 'ghost')));
      else this.el.appendChild(h('div', { class: 'endrung muted' }, 'End')); this.update(); return this;
    },
    redraw: function (i) { var old = this.rungs[i].el, n = this.drawRung(this.prog.rungs[i], i); this.el.replaceChild(n, old); this.update(i); },
    drawRung: function (r, i) {
      var me = this, b = this.measure(r.e), R = { items: [], i: i }, grow = RO.grow || 1, inner = (this.width - 46) / grow, w = Math.max(b.w + 8, inner), y = b.up + 6, H = b.up + b.dn + 12, k = this.o.edit ? 1 : Math.max(.8, Math.min(1, inner / w)), over = w * k > inner + 1;
      var svg = s('svg', { width: Math.round(w * k * grow), height: Math.round(H * k * grow), viewBox: '0 0 ' + w + ' ' + H, class: 'rungsvg' }); this.R = R; R.svg = svg;
      svg.appendChild(s('path', { class: 'rail', d: 'M2 0V' + H + 'M' + (w - 2) + ' 0V' + H }));
      /* outputs sit against the right side */
      var at = r.e.length; while (at > 0 && (r.e[at - 1].br ? RO.endsInOutput([r.e[at - 1]]) : RO.INS[r.e[at - 1].op].kind === 'out')) at--;
      this.line(svg, r.e, 2, y, w - 2, i, function () { return r._t ? 1 : 0; }, at, w - 4 - b.w);
      var e = this.o.errors && this.o.errors[i];
      var gutter = this.o.edit ? UI.btn(String(i), function () { me.o.rung(i); }, 'rnum', { 'aria-label': 'Rung ' + i + ', change it' }) : h('div', { class: 'rnum', 'aria-label': 'Rung ' + i }, String(i));
      R.el = h('div', { class: 'rung' + (e ? ' err' : ''), 'data-rung': i }, gutter, h('div', { class: 'rbody' }, r.c ? h('div', { class: 'rcom' }, r.c) : null, h('div', { class: 'rscroll', tabindex: over ? '0' : null, role: over ? 'group' : null, 'aria-label': over ? 'Rung ' + i + ', scrolls sideways' : null }, svg), e ? h('div', { class: 'rerr' }, e) : null));
      this.rungs[i] = R; return R.el;
    },
    wire: function (g, d, on) { var p = s('path', { class: 'w', d: d }); g.insertBefore(p, g.firstChild); this.R.items.push({ n: p, f: on, p: 1 }); return p; },
    line: function (g, list, x0, y, x1, ri, feed, stretchAt, extra) {
      var me = this, G = this.G(), x = x0, get = feed, edit = this.o.edit, at = list._x = [], late = [];
      list.forEach(function (it, i) {
        var z = it._z, gap = G + (i === stretchAt ? extra : 0); me.wire(g, 'M' + x + ' ' + y + 'H' + (x + gap), get); at[i] = x + (i === stretchAt && extra > 30 ? Math.min(gap / 2, 24) : gap / 2); if (edit) me.spot(g, at[i], y, list, i, ri); x += gap;
        if (it.br) { me.branch(g, it, x, y, ri); late.push([it, x, i]); } else me.ins(g, it, x, y, ri, list, i);
        x += z.w; get = function () { return it._o ? 1 : 0; };
      });
      me.wire(g, 'M' + x + ' ' + y + 'H' + x1, get); at[list.length] = list.length ? x + G / 2 : (x + x1) / 2; if (edit) me.spot(g, at[list.length], y, list, list.length, ri);
      if (edit) late.forEach(function (b) { me.grips(g, b[0], b[1], y, list, b[2], ri); });
    },
    spot: function (g, x, y, list, i, ri) { var me = this; g.appendChild(UI.press(s('g', { class: 'spot', 'data-spot': i }, s('rect', { x: x - 20, y: y - 21, width: 40, height: 42, class: 'hit' }), s('circle', { cx: x, cy: y, r: 10 }), s('path', { d: 'M' + (x - 5) + ' ' + y + 'h10M' + x + ' ' + (y - 5) + 'v10' })), 'Add here, rung ' + ri, function () { me.o.gap(list, i, ri); })); },
    branch: function (g, br, x, y, ri) {
      var me = this, z = br._z, L = x + 7, Rr = x + z.w - 7, n = br.br.length; this.wire(g, 'M' + x + ' ' + y + 'H' + L, function () { return br._i; }); this.wire(g, 'M' + Rr + ' ' + y + 'H' + (x + z.w), function () { return br._o; });
      this.wire(g, 'M' + L + ' ' + y + 'V' + (y + z.at[n - 1]), function () { return br._i; }); this.wire(g, 'M' + Rr + ' ' + y + 'V' + (y + z.at[n - 1]), function () { return br._o; });
      br.br.forEach(function (leg, j) { me.line(g, leg, L, y + z.at[j], Rr, ri, function () { return br._i; }); });
    },
    /* The two ends of a branch. Each can be dragged to any + on its own line. */
    grips: function (g, br, x, y, list, i, ri) {
      var me = this, z = br._z, L = x + 7, R = x + z.w - 7, by = y + z.at[br.br.length - 1], top = br.br[0], n = top.length, my = (y + by) / 2, a = [{ x: L, n0: 0 }], b = [{ x: R, n0: 0 }], j;
      /* A branch of contacts stops short of the output, so a long drag cannot swallow the coil. */
      function isOut(q) { return q.br ? RO.endsInOutput([q]) : RO.INS[q.op].kind === 'out'; } var outs = br.br.some(function (l) { return l.some(isOut); }) || br.br.every(function (l) { return !l.length; });
      for (j = 0; j < i; j++) a.push({ x: list._x[j], n0: i - j }); for (j = 1; j < n; j++) a.push({ x: top._x[j], n0: -j });
      for (j = i + 2; j <= list.length && (outs || !isOut(list[j - 1])); j++) b.push({ x: list._x[j], n0: j - i - 1 }); for (j = 1; j < n; j++) b.push({ x: top._x[j], n0: j - n });
      [['left', L, a, L - 26], ['right', R, b, R]].forEach(function (e) {
        var k = s('g', { class: 'brhandle', 'data-end': e[0] }, s('rect', { x: e[3], y: y + 14, width: 26, height: Math.max(20, by - y - 28), class: 'hit' }), s('circle', { cx: e[1], cy: my, r: 9 }), s('path', { d: 'M' + (e[1] - 2) + ' ' + (my - 3.5) + 'l-3.5 3.5l3.5 3.5M' + (e[1] + 2) + ' ' + (my - 3.5) + 'l3.5 3.5l-3.5 3.5' }));
        drag(k, me.R.svg, y, by, e[2], function (m) { me.o.moveEnd(br, e[0], m); }); g.appendChild(UI.press(k, 'Branch on rung ' + ri + ', ' + e[0] + ' end. Tap to change it, drag to move this end', function () { me.o.branch(br, ri); }));
      });
    },
    ins: function (g, it, x, y, ri, list, i) {
      var me = this, o = this.o, d = RO.INS[it.op], z = it._z, c = o.ctl, cx = x + z.w / 2, k = s('g', { class: 'ins k-' + d.sym + (it.a.indexOf('?') >= 0 ? ' todo' : '') + (o.pick === it ? ' picked' : ''), 'data-op': it.op }), cond;
      k.appendChild(s('rect', { class: 'hit', x: x, y: y - z.up, width: z.w, height: z.up + z.dn }));
      if (d.sym === 'box') this.box(k, it, d, x, y, z); else {
        var a = 13, H = 11; this.wire(k, 'M' + x + ' ' + y + 'H' + (cx - (d.args.length && d.kind === 'in' && d.sym !== 'ons' ? 6 : d.sym === 'afi' || d.sym === 'nop' ? 22 : 17)), function () { return it._i; }); this.wire(k, 'M' + (cx + (d.args.length && d.kind === 'in' && d.sym !== 'ons' ? 6 : d.sym === 'afi' || d.sym === 'nop' ? 22 : 17)) + ' ' + y + 'H' + (x + z.w), function () { return it._o; });
        if (d.args.length) { var t = split(it.a[0]); if (t[0]) k.appendChild(s('text', { x: cx, y: y - 28, class: 'tg' }, t[0])); k.appendChild(s('text', { x: cx, y: y - 16, class: 'tg' }, t[1])); }
        if (d.sym === 'xic' || d.sym === 'xio') { k.appendChild(s('rect', { class: 'glow', x: cx - 10, y: y - H - 2, width: 20, height: 2 * H + 4, rx: 3 })); k.appendChild(s('path', { class: 'sy', d: 'M' + (cx - 6) + ' ' + (y - H) + 'v' + 2 * H + 'M' + (cx + 6) + ' ' + (y - H) + 'v' + 2 * H + (d.sym === 'xio' ? 'M' + (cx - 9) + ' ' + (y + H - 1) + 'L' + (cx + 9) + ' ' + (y - H + 1) : '') })); }
        else if (d.sym === 'ote' || d.sym === 'otl' || d.sym === 'otu' || d.sym === 'res') { k.appendChild(s('ellipse', { class: 'glow', cx: cx, cy: y, rx: 16, ry: 12 })); k.appendChild(s('path', { class: 'sy', d: 'M' + (cx - 11) + ' ' + (y - 11) + 'q-10 11 0 22M' + (cx + 11) + ' ' + (y - 11) + 'q10 11 0 22' })); if (d.sym !== 'ote') k.appendChild(s('text', { x: cx, y: y + 4, class: 'st' }, d.sym === 'otl' ? 'L' : d.sym === 'otu' ? 'U' : 'RES')); }
        else { var ww = d.sym === 'ons' ? 17 : 22; k.appendChild(s('rect', { class: 'glow bx', x: cx - ww, y: y - 10, width: ww * 2, height: 20, rx: 3 })); k.appendChild(s('text', { x: cx, y: y + 4, class: 'st' }, it.op)); }
      }
      if (c) {
        if (d.sym === 'xic') cond = function () { return c.val(it.a[0]); }; else if (d.sym === 'xio') cond = function () { return c.ref(it.a[0]) && !c.val(it.a[0]); }; else if (d.sym === 'ote' || d.sym === 'otl' || d.sym === 'otu') cond = function () { return c.val(it.a[0]); };
        else if (d.kind === 'in') cond = function () { return it._i && it._o; }; else cond = function () { return it._i; };
        this.R.items.push({ n: k, f: cond });
      }
      UI.press(k, (o.names === 'plain' ? d.name : it.op + ' ' + d.name) + ' ' + it.a.join(' ').replace(/_/g, ' ').replace(/\?/g, 'no tag yet'), function () { o.tap(it, list, i, ri); }); g.appendChild(k);
    },
    box: function (k, it, d, x, y, z) {
      var me = this, top = y - z.up, H = z.up + z.dn - 2, c = this.o.ctl, yy = y + 26, plain = this.o.names === 'plain';
      this.wire(k, 'M' + x + ' ' + y + 'h6', function () { return it._i; }); this.wire(k, 'M' + (x + z.w - 6) + ' ' + y + 'h6', function () { return it._o; });
      k.appendChild(s('rect', { class: 'bx', x: x + 6, y: top, width: z.w - 12, height: H, rx: 6 })); k.appendChild(s('path', { class: 'bh', d: 'M' + (x + 6) + ' ' + (y + 11) + 'v' + (-(z.up + 11 - 6)) + 'q0 -6 6 -6h' + (z.w - 24) + 'q6 0 6 6v' + (z.up + 11 - 6) + 'z' }));
      k.appendChild(s('text', { x: x + 14, y: y + 2, class: 'bt' }, plain ? d.name : it.op)); if (!plain) k.appendChild(s('text', { x: x + z.w - 13, y: y + 2, class: 'bn' }, d.sign || d.name)); else if (d.sign) k.appendChild(s('text', { x: x + z.w - 13, y: y + 2, class: 'bn' }, d.sign));
      z.rows.forEach(function (r) {
        k.appendChild(s('text', { x: x + 13, y: yy, class: 'bl' }, r.l)); var right = x + z.w - 13, lw = r.l.length * 5.6;
        if (r.live && c) { var v = s('text', { x: right, y: yy, class: 'bv' }, ''); k.appendChild(v); var nr = c.ref(r.live); if (!nr || nr.obj) { v.textContent = ''; } else me.R.items.push({ t: v, f: function () { var q = c.ref(r.live); return q && q.get ? UI.num(q.get()) + (r.unit || '') : ''; } }); }
        if (r.v) k.appendChild(s('text', { x: r.live && c ? x + 13 + lw + 5 : right, y: yy, class: r.live && c ? 'bo' : 'bo r' }, chop(r.v === '?' ? 'pick one' : r.v, Math.floor((z.w - 32 - lw - (r.live && c ? 38 : 0)) / 5.7)))); yy += ROW;
      });
      if (z.rows.bits) { var n = z.rows.bits[1].length, bw = (z.w - 28) / n; z.rows.bits[1].forEach(function (b, j) { var q = s('g', { class: 'bit' }, s('rect', { x: x + 13 + j * bw, y: yy - 9, width: bw - 4, height: 15, rx: 7 }), s('text', { x: x + 11 + j * bw + bw / 2, y: yy + 2 }, b)); k.appendChild(q); if (c) me.R.items.push({ n: q, f: function () { return c.val(z.rows.bits[0] + '.' + b); } }); }); }
    },
    /* Repaint what changed. Give a rung number to repaint only that one. */
    update: function (only) {
      var flow = this.o.flow, live = !!this.o.ctl;
      this.rungs.forEach(function (R, i) {
        if (only != null && only !== i) return;
        R.items.forEach(function (q) {
          var v = q.p && !(flow && live) ? 0 : q.f(); if (v === q.was) return; q.was = v;
          if (q.t) q.t.textContent = v; else if (q.n.classList) q.n.classList.toggle('on', !!v);
        });
      });
    },
    mark: function (i) { this.rungs.forEach(function (R, j) { R.el.classList.toggle('now', j === i); }); },
    show: function (i) { var R = this.rungs[i]; if (R && R.el.scrollIntoView) R.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
    flash: function (i) { var R = this.rungs[i]; if (!R) return; this.show(i); R.el.classList.add('hey'); setTimeout(function () { R.el.classList.remove('hey'); }, 1600); }
  };
  RO.LadderView = View;
  /* One instruction by itself, for the library and the picker. */
  RO.symbol = function (op, w) { var d = RO.INS[op], p = { rungs: [{ c: '', e: [{ op: op, a: d.args.map(function (a) { return a.n.replace(/[^A-Za-z]/g, '').slice(0, 8); }) }] }] }, v = new View({ ctl: null, tap: function () { }, names: 'code' }); v.R = { items: [] }; var it = p.rungs[0].e[0], z = v.size(it); if (d.sym !== 'box' && d.args.length) it.a = ['']; var g = s('svg', { viewBox: (z.w / 2 - 45) + ' 0 90 30', class: 'sym', 'aria-hidden': 'true' });
    if (d.sym === 'box') { g.appendChild(s('path', { class: 'w', d: 'M' + (z.w / 2 - 40) + ' 15h80' })); g.appendChild(s('rect', { class: 'bx', x: z.w / 2 - 24, y: 4, width: 48, height: 22, rx: 5 })); g.appendChild(s('text', { class: 'st', x: z.w / 2, y: 19 }, op)); } else { v.ins(g, it, 0, 15, 0, [], 0); var k = g.querySelector('.ins'); k.removeAttribute('role'); k.removeAttribute('tabindex'); k.removeAttribute('aria-label'); } return g; };
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
