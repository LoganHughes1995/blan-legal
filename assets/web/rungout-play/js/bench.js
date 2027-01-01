/* RungOut: the workbench. The trainer, its ladder, its tags and its wiring on one screen, plus the work order.
   Copyright (c) 2026 BLAN Services, LLC. All rights reserved. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {}, UI = RO.UI, h = UI.h, S = RO.Store;

  /* o: { mode: 'job'|'hw'|'make'|'break', title, op, should[], hints[], found, par, id, prog, faults, spec, check(bench), exit(), next(), again(), tools(bench), kind,
     draft(p) keeps changes that are not loaded, pending is some of those from last time, scratch() empties the bench } */
  function Bench(o) {
    var me = this; this.o = o; this.hw = o.mode === 'hw'; this.job = o.mode === 'job' || o.mode === 'hw' ? new RO.Job({ par: o.par }) : null; this.slow = null; this.ed = null; this.acc = 0; this.paintAt = 0; this.dead = false; this.wrongParts = []; this.pending = o.pending || null; var s = o.from || null, kept = null, bad = s && o.faults ? some(o.faults, s.f) : o.faults;
    if (this.hw) { this.circ = new RO.Circuit(o.spec, bad); this.circ.run(300); }
    else { this.wiring = o.faults ? new RO.Wiring(bad) : null; this.prog = RO.cloneProgram(o.prog); this.first = RO.compact(this.prog); if (s) try { kept = RO.unpack(s.p); if (!RO.verify(kept).errors.length) this.prog = kept; } catch (e) { /* it was damaged, so start from the one that came with the job */ } this.rig = new RO.Rig(this.prog, this.wiring); this.rig.run(200); }
    if (s) this.pickUp(s);
    this.build(); this.tab(this.hw ? 'circuit' : 'ladder');
    this.loop = function (t) { if (me.dead) return; me.raf = root.requestAnimationFrame(me.loop); me.frame(t); }; if (root.requestAnimationFrame) this.raf = root.requestAnimationFrame(this.loop);
  }
  RO.compact = function (p) { return JSON.stringify(RO.pack(p)); };
  Bench.prototype = {
    /* ---------- an unfinished job is kept on the device, so a phone that shuts the app down does not lose it ---------- */
    snap: function () { var c = this.c(), j = this.job, s = {}; if (j) s.j = [j.time, j.hints, j.swaps, j.safety, j.fails]; if (this.wrongParts.length) s.w = this.wrongParts.slice(0, 40); if (c) { s.f = Object.keys(c.faults); s.b = Object.keys(c.blown); s.on = c.power ? 1 : 0; } if (!this.hw) { s.p = RO.pack(this.prog); if (this.ed && this.ed.dirty) s.d = RO.pack(this.ed.p); } return s; },
    stow: function () { if (this.o.keep && !this.dead) this.o.keep(this.job && !this.job.done ? this.snap() : null); },
    pickUp: function (s) {
      var j = this.job, c = this.c(), n = function (x, most) { x = Number(x); return x > 0 ? Math.min(x, most) : 0; }; if (j && Array.isArray(s.j)) { j.time = n(s.j[0], 1e6); ['hints', 'swaps', 'safety', 'fails'].forEach(function (k, i) { j[k] = Math.floor(n(s.j[i + 1], 99)); }); j.hints = Math.min(j.hints, (this.o.hints || []).length); }
      if (Array.isArray(s.w)) this.wrongParts = s.w.filter(function (x) { return typeof x === 'string'; }); if (!c) return; c.power = s.on !== 0; c.blown = {}; (Array.isArray(s.b) ? s.b : []).forEach(function (id) { var p = c.net.parts[id]; if (p && p.k === 'fuse') c.blown[id] = 1; }); c.touch(); if (this.hw) c.run(60);
    },
    /* Once it is on the screen: changes that were not loaded go back in the editor. */
    goOn: function () { var d = null, me = this; if (this.job.time < 1) return; if (this.o.from.d) try { d = RO.unpack(this.o.from.d); } catch (e) { d = null; } if (d) { this.open(); this.ed.edit(function () { me.ed.p = d; }); } UI.toast('Right where you left it.'); },
    c: function () { return this.hw ? this.circ : this.wiring && this.wiring.x; },
    close: function () { if (this.o.keep) this.o.keep(null); this.dead = true; if (root.cancelAnimationFrame) root.cancelAnimationFrame(this.raf); UI.closeSheet(true); this.el.remove(); },

    /* ---------- layout ---------- */
    build: function () {
      var me = this, o = this.o; this.clock = h('span', { class: 'clock' }, this.job ? UI.clock(this.job.time) : '');
      var head = h('header', { class: 'bhead' }, UI.btn('‹', function () { me.leave(); }, 'link bk', { 'aria-label': 'Back' }), h('h1', null, o.title), this.clock, o.home ? UI.btn('Home', function () { me.leave(true); }, 'link hm', { 'data-do': 'home' }) : null);
      this.holdBtn = UI.btn('Hold buttons', function () { me.setHold(!me.held); }, 'chip', { 'aria-pressed': 'false', title: 'A helper keeps the button pushed while you look around' });
      if (this.hw) this.stage = h('div', { class: 'stage hw' }, this.ops());
      else {
        this.scene = new RO.Scene({ rig: function () { return me.rig; }, note: function (t) { UI.toast(t); } }); this.stage = h('div', { class: 'stage' }, this.scene.el, this.scene.panel, h('div', { class: 'row under' }, this.holdBtn,
          UI.btn('Restart', function () { UI.ask('Restart the trainer?', 'It is like loading the program fresh. Every tag goes back to its starting value, latches and counts too.', 'Restart', function () { me.restart(); }); }, 'chip'),
          this.foldBtn = UI.btn('Hide the machine', function () { me.auto = 0; me.fold(!me.stage.classList.contains('fold')); }, 'chip fold', { 'aria-expanded': 'true' })));
      }
      var tabs = this.hw ? [['circuit', 'Circuit'], ['order', 'Work order']] : [['ladder', 'Ladder'], ['tags', 'Tags']].concat(this.wiring ? [['circuit', 'Wiring']] : []).concat(this.job ? [['order', 'Work order']] : []);
      this.tabs = {}; this.tabbar = h('div', { class: 'btabs', role: 'tablist' }, tabs.map(function (t) { return me.tabs[t[0]] = UI.btn(t[1], function () { me.tab(t[0]); }, '', { role: 'tab', 'data-tab': t[0], 'aria-selected': 'false' }); }));
      this.bar = h('div', { class: 'bbar' }); this.body = h('div', { class: 'bbody', role: 'tabpanel' }); this.dock = h('div', { class: 'dock' });
      this.el = h('section', { class: 'bench' + (this.hw ? ' ishw' : '') }, head, h('div', { class: 'bsplit' }, h('div', { class: 'bleft' }, this.stage), h('div', { class: 'bright' }, this.tabbar, this.bar, this.body, this.dock)));
      if (this.job && this.job.time < 1) this.orderCard();
    },
    ops: function () {
      var me = this, c = this.circ; this.opb = {}; return h('div', { class: 'ophw' }, h('div', { class: 'panel' }, this.o.spec.ops.map(function (p) {
        if (p.id === 'ES') return me.opb.ES = UI.estop(function () { return c.act.ES; }, function (on) { c.act.ES = on; me.paint(true); }, function (on) { UI.toast(on ? 'E-stop pressed. Tap it again to reset it.' : 'E-stop reset.'); }, { 'data-op': 'ES' });
        var b = h('button', { type: 'button', class: 'opb ' + (p.kind === 'toggle' ? 'sel ' : '') + (p.color || 'plain'), 'data-op': p.id }, h('i'), h('span', null, p.label)); me.opb[p.id] = b;
        if (p.kind === 'toggle') b.addEventListener('click', function () { c.act[p.id] = c.act[p.id] ? 0 : 1; me.paint(true); }); else UI.hold(b, function () { c.act[p.id] = me.held ? (c.act[p.id] ? 0 : 1) : 1; c.run(60); me.paint(true); }, function () { if (!me.held) { c.act[p.id] = 0; me.paint(true); } }); return b;
      })), h('div', { class: 'row under' }, this.holdBtn));
    },
    /* A phone has no room for the machine and the meter, or the machine and the rungs being changed, so the drawing folds up. The buttons stay. */
    fold: function (f) { this.stage.classList.toggle('fold', f); this.foldBtn.textContent = f ? 'Show the machine' : 'Hide the machine'; this.foldBtn.setAttribute('aria-expanded', String(!f)); },
    squeeze: function () { if (this.hw || !this.scene) return; var tall = root.innerHeight, tight = root.innerWidth < 900 && tall > root.innerWidth && (tall < 740 && (this.cur === 'circuit' || !!this.slow || RO.grow > 1.2 || RO.grow > 1 && tall < 620) || tall < 960 && !!this.ed); if (tight && !this.auto && !this.stage.classList.contains('fold')) { this.auto = 1; this.fold(true); } else if (!tight && this.auto) { this.auto = 0; this.fold(false); } },
    setHold: function (on) { this.held = on; this.holdBtn.setAttribute('aria-pressed', String(on)); if (this.scene) this.scene.setHold(on); else if (!on) { var c = this.circ; this.o.spec.ops.forEach(function (p) { if (p.kind === 'push') c.act[p.id] = 0; }); } if (on) UI.toast('A button you tap now stays pushed until you tap it again.'); this.paint(true); },
    /* What would be lost, or walked away from, by leaving right now. Nothing when it is fine to just go. */
    guard: function () {
      var o = this.o, dirty = this.ed && this.ed.dirty, blank = dirty && !this.prog.rungs.length && this.ed.p.rungs.every(function (r) { return !r.c && !RO.rungText(r.e); }), q = null; if (blank) dirty = false;
      if (this.job && !this.job.done) q = ['Do you want to quit this ' + (o.what || 'work order') + '?', 'It is not fixed yet. Your time, hints and changes on this one will be lost.', 'Quit', 'Keep going'];
      else if (o.mode === 'break') { if (!this.sent && (dirty || RO.compact(this.prog) !== this.first)) q = ['Do you want to quit without sending it?', 'The fault you planted will be lost.', 'Quit', 'Keep going']; }
      else if (o.mode === 'make') { if (dirty) q = ['Do you want to leave your build?', 'Your changes are not loaded yet. They will be here when you come back.', 'Leave', 'Stay']; else if (RO.compact(this.prog) !== this.first && o.unsaved(this.prog)) q = ['Do you want to leave your build?', o.savedAs() ? 'You changed it after you saved it as "' + o.savedAs() + '". The changed one stays on your bench until you open something else. The saved one stays the way it was.' : 'It is not saved under a name. It stays on your bench until you open something else.', 'Leave', 'Stay']; }
      else if (dirty) q = ['Leave without loading?', 'The changes you have not loaded will be lost.', 'Leave', 'Stay'];
      return q;
    },
    /* to: true for home, or where to go instead of the usual way out. */
    leave: function (to) { var q = this.guard(), out = typeof to === 'function' ? to : to ? this.o.home : this.o.exit; if (q) UI.ask(q[0], q[1], q[2], out, q[3]); else out(); },
    tab: function (t) {
      var me = this, k; if (t !== 'ladder' && this.slow) this.setSlow(false); this.cur = t; for (k in this.tabs) this.tabs[k].setAttribute('aria-selected', String(k === t)); UI.clear(this.body); UI.clear(this.bar); UI.clear(this.dock); this.body.className = 'bbody t-' + t; this.view = null; this.cv = null; this.tagRows = null; if (t !== 'circuit') this.meter = null; this.body.scrollTop = 0; this.squeeze();
      if (t === 'ladder') this.ladder(); else if (t === 'tags') this.tags(); else if (t === 'circuit') this.circuit(); else this.order(); this.paint(true);
    },

    /* ---------- ladder ---------- */
    ladder: function () {
      var me = this, ed = this.ed, set = S.d.set; UI.clear(this.body); UI.clear(this.bar); UI.clear(this.dock); this.view = null;
      if (ed) {
        ed.o.changed = function () { if (me.o.draft) me.o.draft(ed.dirty ? ed.p : null); me.stow(); me.keep(function () { if (me.cur === 'ladder') me.ladder(); else me.tab(me.cur); }); };
        this.bar.appendChild(h('div', { class: 'row tight keys' }, UI.btn('↶', function () { ed.undo(); }, 'chip', { 'aria-label': 'Undo', disabled: !ed.hist.length }), UI.btn('↷', function () { ed.redo(); }, 'chip', { 'aria-label': 'Redo', disabled: !ed.fut.length }), UI.btn('Check it', function () { me.verify(); }, 'chip', { 'data-do': 'verify' }), UI.btn('Load it', function () { me.load(); }, 'chip go', { 'data-do': 'load' }), UI.btn('Cancel', function () { if (ed.dirty) UI.ask('Throw away these changes?', 'The trainer keeps running the program it has now.', 'Throw away', function () { me.stopEdit(); }, 'Keep editing'); else me.stopEdit(); }, 'chip', { 'data-do': 'cancel' })));
        this.view = new RO.LadderView({ ctl: null, edit: 1, preset: function (n) { var t = ed.tag(n); return UI.num(t && t.v || 0); }, names: set.names, errors: ed.errors, width: this.w(), pick: ed.held && ed.held.it, tap: function (x, l, i, r) { ed.element(x, l, i, r); }, gap: function (l, i, r) { ed.gap(l, i, r); }, rung: function (i) { ed.rung(i); }, branch: function (b, r) { ed.branch(b, r); }, moveEnd: function (b, side, n) { ed.moveEnd(b, side, n); }, addRung: function (at) { ed.addRung(at); } });
        this.nameRow('Editing '); this.body.appendChild(h('p', { class: 'say' }, ed.held ? (ed.held.move ? 'Tap a + to move ' : 'Tap a + to put a copy of ') + (ed.held.it.op || 'the branch') + ' there.' : 'Editing a copy. The trainer keeps running the old program until you load this one. Tap a + to add, tap an element to change it, tap a rung number for the rung. Drag either end of a branch to move it.', ed.held ? UI.btn('Cancel', function () { ed.held = null; me.ladder(); }, 'link') : null));
        this.body.appendChild(this.view.el); this.view.render(ed.p); return;
      }
      this.mode = h('span', { class: 'mode' }, ''); this.modeWas = null;
      this.bar.appendChild(h('div', { class: 'row tight keys' }, this.mode, UI.btn('Edit', function () { me.startEdit(); }, 'chip', { 'data-do': 'edit' }), UI.btn('Slow motion', function () { me.setSlow(!me.slow); }, 'chip', { 'aria-pressed': String(!!this.slow), 'data-do': 'slow' }), this.o.tools ? this.o.tools(this) : null));
      this.view = new RO.LadderView({ ctl: this.rig.c, names: set.names, flow: set.flow, width: this.w(), tap: function (x) { me.look(x); } }); this.nameRow('Running '); this.body.appendChild(this.view.el); this.view.render(this.prog); if (this.slow) this.slowDock();
    },
    /* In Create: which program this is, a way to empty the bench, and any changes that were never loaded. */
    nameRow: function (what) {
      var me = this; if (!this.o.scratch) return;
      this.body.appendChild(h('div', { class: 'pname' }, h('span', null, what, h('b', null, this.o.title)), this.pending ? UI.btn('Unfinished changes', function () { me.askPending(); }, 'chip', { 'data-do': 'pending' }) : null, UI.btn('Start from scratch', function () { me.o.scratch(); }, 'chip', { 'data-do': 'scratch' })));
    },
    /* Changes from last time are never put in the editor without asking. Edit always starts from what is running. */
    askPending: function (edit) {
      var me = this, d = this.pending; UI.sheet('You have changes that were never loaded', [h('p', null, 'The trainer is running "' + this.o.title + '" the way you last loaded it. The changes you were making after that are still here.'), h('div', { class: 'row' },
        UI.btn('Open my changes', function () { UI.closeSheet(true); me.pending = null; me.open(); me.ed.edit(function () { me.ed.p = d; }); }, 'go', { 'data-do': 'pendopen' }),
        UI.btn(edit ? 'Drop them and edit what is running' : 'Throw them away', function () { UI.closeSheet(true); me.pending = null; me.o.draft(null); if (edit) me.open(); else me.ladder(); }, '', { 'data-do': 'penddrop' }))]);
    },
    w: function () { return this.body.clientWidth ? this.body.clientWidth - 8 : 372; },
    keep: function (fn) { var y = this.body.scrollTop, x = {}; Array.prototype.forEach.call(this.body.querySelectorAll('.rung'), function (r) { var s = r.querySelector('.rscroll'); if (s && s.scrollLeft) x[r.getAttribute('data-rung')] = s.scrollLeft; }); fn(); this.body.scrollTop = y; for (var k in x) { var r = this.body.querySelector('.rung[data-rung="' + k + '"] .rscroll'); if (r) r.scrollLeft = x[k]; } },
    /* Going in and out of editing changes how tall the rungs are, so hold on to the rung at the top and not to the scroll. */
    stay: function (fn) {
      var b = this.body, top = b.getBoundingClientRect().top, y = b.scrollTop, n = -1, off = 0; if (y > 0) Array.prototype.some.call(b.querySelectorAll('.rung'), function (r) { var q = r.getBoundingClientRect(); if (q.bottom <= top + 20) return false; n = r.getAttribute('data-rung'); off = q.top - top; return true; });
      fn(); var r = n >= 0 && b.querySelector('.rung[data-rung="' + n + '"]'); if (r) b.scrollTop += r.getBoundingClientRect().top - top - Math.min(off, 0); else b.scrollTop = 0;
    },
    startEdit: function () { if (this.pending) this.askPending(true); else this.open(); },
    open: function () { if (this.slow) this.setSlow(false); this.ed = new RO.Editor({ prog: this.prog, changed: function () { } }); this.squeeze(); this.stay(this.ladder.bind(this)); },
    stopEdit: function () { this.ed = null; if (this.o.draft) this.o.draft(null); this.stow(); this.squeeze(); if (this.cur === 'tags') this.tab('tags'); else this.stay(this.ladder.bind(this)); },
    verify: function () { var v = this.ed.check(), me = this; this.keep(function () { me.ladder(); }); var all = v.errors.concat(v.warnings); if (!all.length) { UI.toast('No problems found.'); return true; } UI.sheet(v.errors.length ? 'Fix these before it will load' : 'It will load, but look at this', [list('err', v.errors), list('warn', v.warnings)]); function list(c, a) { return a.length ? h('ul', { class: 'vlist ' + c }, a.map(function (e) { return h('li', null, UI.btn(e.m, function () { UI.closeSheet(true); me.view.flash(e.r); if (e.x && me.ed) me.ed.askNext(e.x, e.r); }, 'link')); })) : null; } return !v.errors.length; },
    /* Put the edited program in the controller without stopping it. Tags keep their values. */
    load: function () {
      var v = this.ed.check(); if (v.errors.length) { this.verify(); return; } var was = JSON.stringify(RO.pack(this.prog)); this.prog = this.ed.p; this.ed = null; if (this.o.draft) this.o.draft(null); var f = this.rig.c.mode === 'faulted'; this.rig.prog = this.prog; this.rig.c.load(this.prog, true); if (f) this.restart(); this.stow();
      if (JSON.stringify(RO.pack(this.prog)) !== was && this.o.loaded) this.o.loaded(this.prog); this.squeeze(); if (this.cur === 'tags') this.tab('tags'); else this.stay(this.ladder.bind(this)); UI.toast(v.warnings.length ? 'Loaded and running. ' + v.warnings[0].m : 'Loaded and running.');
    },
    restart: function () { this.rig.restart(); this.scene.release(); if (this.slow) this.slow.i = this.slow.at = -1; this.paint(true); },
    /* Tap an element on the running program. */
    look: function (it) {
      var me = this, d = RO.INS[it.op], c = this.rig.c; UI.sheet(it.op + ', ' + d.name.toLowerCase(), [h('p', null, d.what), h('p', { class: 'muted' }, d.tip), h('div', { class: 'tlist' }, it.a.filter(function (s) { return !RO.NUM_RE.test(s); }).map(function (s) { var n = s.split('.')[0], t = tagOf(me.prog, n); return h('button', { type: 'button', class: 'trow', 'data-tag': n, onclick: function () { me.tagSheet(n); } }, h('b', null, s), h('span', null, t.d || RO.MEMBER[s.split('.')[1]] || ''), h('em', null, val(c, s))); }))]);
    },

    /* ---------- tags ---------- */
    tags: function () {
      var me = this, ed = this.ed, prog = ed ? ed.p : this.prog, c = this.rig.c, find = h('input', { type: 'search', placeholder: 'Search the tags', 'aria-label': 'Search the tags', autocomplete: 'off', autocapitalize: 'off' }), box = h('div', { class: 'tlist' });
      if (ed) ed.o.changed = function () { if (me.o.draft) me.o.draft(ed.dirty ? ed.p : null); me.stow(); me.tab('tags'); };
      function paint() {
        UI.clear(box); me.tagRows = []; var q = find.value.trim().toLowerCase();
        [['Program', function (t) { return !RO.IO.in[t.n] && !RO.IO.out[t.n]; }], ['Inputs', function (t) { return RO.IO.in[t.n]; }], ['Outputs', function (t) { return RO.IO.out[t.n]; }]].forEach(function (g) {
          var L = prog.tags.filter(function (t) { return g[1](t) && RO.tagHit(t.n + ' ' + t.d, q); }); if (!L.length) return; box.appendChild(h('h3', null, g[0]));
          L.forEach(function (t) { var v = h('em', null, ''); box.appendChild(h('button', { type: 'button', class: 'trow', 'data-tag': t.n, onclick: function () { if (ed) ed.tagSheet(t.n); else me.tagSheet(t.n); } }, h('b', null, t.n), h('span', null, t.d || RO.TYPE_HELP[t.t][0]), v)); if (!ed) me.tagRows.push({ n: v, f: function () { return val(c, t.n) + (t.n in c.force ? ' forced' : ''); }, on: function () { return t.t === 'BOOL' && c.val(t.n); } }); });
        }); me.paint(true);
      }
      UI.search(find, paint); this.bar.appendChild(h('div', { class: 'row tight' }, find, ed ? UI.btn('+ New tag', function () { ed.newTag('', 'BOOL'); }, 'chip', { 'data-do': 'newtag' }) : null)); if (ed) this.body.appendChild(h('p', { class: 'say' }, 'Editing a copy. Go back to the ladder to load it.')); this.body.appendChild(box); paint();
    },
    tagSheet: function (n) {
      var me = this, t = tagOf(this.prog, n), c = this.rig.c, body = [h('p', null, t.d || ''), h('p', { class: 'muted' }, RO.TYPE_HELP[t.t][0] + '. ' + RO.TYPE_HELP[t.t][1])], now = h('div', { class: 'nowval' }), uses = RO.crossRef(this.prog, n), io = RO.IO.in[n] ? 'in' : RO.IO.out[n] ? 'out' : '';
      function paint() { var parts = RO.TYPES[t.t] ? Object.keys(RO.TYPES[t.t]).map(function (m) { return h('span', null, '.' + m + ' ', h('b', null, val(c, n + '.' + m))); }) : [h('span', null, h('b', null, val(c, n)))]; UI.put(now, parts); } paint(); this.live = paint; body.push(now);
      if (t.t === 'BOOL' && !io) body.push(h('div', { class: 'row' }, UI.btn('Turn on', function () { c.put(n, 1); paint(); }), UI.btn('Turn off', function () { c.put(n, 0); paint(); })));
      if (io) body.push(h('p', { class: 'muted' }, (io === 'in' ? 'A force makes the program see this no matter what the field does.' : 'A force turns the output on or off no matter what the program says.') + ' On a real machine a force can move things and skip right past an interlock.'), h('div', { class: 'row' }, UI.btn('Force on', function () { c.force[n] = 1; paint(); me.paint(true); }), UI.btn('Force off', function () { c.force[n] = 0; paint(); me.paint(true); }), UI.btn('Remove force', function () { delete c.force[n]; paint(); me.paint(true); })));
      var num = t.t === 'DINT' || t.t === 'REAL' ? n : t.t === 'TIMER' || t.t === 'COUNTER' ? n + '.PRE' : null;
      if (num) { var i = h('input', { inputmode: num === n ? 'text' : 'numeric', value: t.t === 'REAL' ? String(Number(c.val(num).toPrecision(7))) : String(c.val(num)) }); body.push(UI.field(num === n ? 'Set the value' : t.t === 'TIMER' ? 'Preset, in milliseconds' : 'Preset', i)); body.push(h('div', { class: 'row' }, UI.btn('Set it', function () { var v = RO.readNum(i.value); if (!isFinite(v) || (num !== n && v < 0)) { UI.toast('That has to be a number' + (num !== n ? ', zero or more.' : '.'), true); return; } if (RO.tooBig(v, t.t)) { UI.toast(RO.tooBig(v, t.t), true); return; } c.put(num, v); if (num !== n) { t.v = c.val(num); if (me.o.loaded) me.o.loaded(me.prog); } i.value = String(c.val(num)); UI.kept(); me.stow(); paint(); UI.toast(n + ' set to ' + UI.num(c.val(num)) + '.' + (num !== n && !c.val(num) ? ' ' + RO.zeroPreset(t.t) : '')); }, 'go', { 'data-do': 'set' }), num !== n ? UI.btn('Reset the count', function () { c.put(n + '.ACC', 0); c.put(n + '.DN', 0); paint(); }) : null)); }
      body.push(h('h3', null, 'Where it is used')); body.push(uses.length ? h('div', { class: 'tlist' }, uses.map(function (u) { return h('button', { type: 'button', class: 'trow', 'data-use': u.r, onclick: function () { UI.closeSheet(true); if (me.cur !== 'ladder') me.tab('ladder'); me.view.flash(u.r); } }, h('b', null, 'Rung ' + u.r), h('span', null, u.op + ' ' + u.ref + (u.w ? ', writes it' : ', reads it'))); })) : h('p', { class: 'muted' }, 'No rung uses it.'));
      UI.sheet(n, body, { typed: 'input', onclose: function () { me.live = null; } });
    },

    /* ---------- wiring and meter ---------- */
    circuit: function () {
      var me = this, c = this.c(), pages = c.spec.pages; this.page = this.page || (pages && pages[0]);
      this.pw = UI.btn('', function () { c.power = !c.power; c.touch(); if (!me.hw) c.step(10); else c.run(60); me.meter.warned = 0; me.paint(true); }, 'chip pw', { 'data-do': 'power' }); this.bar.appendChild(h('div', { class: 'row tight' }, this.pw, pages ? h('div', { class: 'row tight pages' }, pages.map(function (p) { return UI.btn(p, function () { me.page = p; me.tab('circuit'); }, 'chip', { 'aria-pressed': String(p === me.page), 'data-page': p }); })) : h('span', { class: 'sys' }, c.spec.sys)));
      this.meter = this.meter || new RO.Meter({ c: function () { return me.c(); }, moved: function () { me.cv.leads(); }, mistake: function (t) { if (me.job && !me.job.done) me.job.safety++; UI.toast(t, true); } });
      this.cv = new RO.CircuitView({ c: function () { return me.c(); }, width: this.w(), page: pages ? function () { return me.page; } : null, leads: function () { return me.meter; }, point: function (n) { me.meter.put(n); }, part: function (id) { me.part(id); }, bit: this.hw ? null : function (t) { return me.rig.c.val(t); } });
      this.body.appendChild(this.cv.el); this.cv.render(); this.body.appendChild(h('p', { class: 'say' }, 'Tap a dot to put a lead on it. Tap a part or a wire to look at it or change it.')); this.dock.appendChild(this.meter.el);
    },
    part: function (id) {
      var me = this, c = this.c(), p = c.part(id), msg = h('p', { class: 'err', role: 'alert' }), verb = p.k === 'wire' ? 'Replace this wire' : p.k === 'pin' || p.k === 'pout' ? 'Move it to a spare point' : 'Replace it';
      UI.sheet(p.name, [p.k === 's3' ? h('p', null, h('b', null, 'Label: '), (c.faults[id] || {}).npn ? 'NPN, 10 to 30 volts DC' : 'PNP, 10 to 30 volts DC') : null, h('p', null, RO.goodPart(p)), p.unit ? h('p', { class: 'muted' }, 'This is one part of ' + p.unit + '. Changing it changes all of ' + p.unit + ', every contact with it.') : null, p.k === 'fuse' ? h('p', { class: 'muted' }, 'If a new one blows too, something past it is shorted.') : null, msg, h('div', { class: 'row' }, UI.btn(verb, function () {
        if (c.power) { msg.textContent = 'The power is still on. Turn it off first. On a real one, lock it out and test it dead before you put your hands in there.'; if (me.job && !me.job.done) me.job.safety++; return; }
        var bad = c.bad(id); c.replace(id); c.touch(); if (me.hw) c.run(60); UI.closeSheet(true); if (me.job && !me.job.done && !bad) { me.job.swaps++; me.wrongParts.push(p.name); } me.stow(); UI.toast(bad ? 'Changed. The old one was bad. Power up and try it.' : 'Changed, but the old one tested good.', !bad); me.paint(true);
      }, 'go', { 'data-do': 'replace' }))]);
    },

    /* ---------- the work order ---------- */
    orderCard: function () {
      var o = this.o, me = this; if (!o.op) return;
      setTimeout(function () { if (me.dead || UI.sheetOpen()) return; me.reading = true; UI.sheet('Work order', [h('p', { class: 'muted' }, o.sub || o.title), h('h3', null, 'What is wrong'), h('blockquote', null, o.op), h('h3', null, 'What it should do'), h('ul', { class: 'goal' }, o.should.map(function (t) { return h('li', null, t); })), h('p', { class: 'muted' }, 'Find it, fix it, then run the checkout. The clock starts when you tap Go to it. All of this stays on the Work order tab.'), !S.d.seen.safe ? h('p', { class: 'safe' }, SAFE) : null, h('div', { class: 'row stick' }, UI.btn('Go to it', function () { UI.closeSheet(); }, 'go', { 'data-do': 'start' }))], { onclose: function () { me.reading = false; S.d.seen.safe = 1; S.save(); me.stow(); } }); }, 0);
    },
    order: function () {
      var me = this, o = this.o, j = this.job, hl = h('div', { class: 'hints' });
      function hints() { UI.clear(hl); (o.hints || []).slice(0, j.hints).forEach(function (t, i) { hl.appendChild(h('p', { class: 'hint' }, h('b', null, 'Hint ' + (i + 1) + ' '), t)); }); if (!j.done && j.hints < (o.hints || []).length) hl.appendChild(UI.btn('Give me a hint (' + RO.COST.hint + ' points)', function () { j.hints++; hints(); me.stow(); }, '', { 'data-do': 'hint' })); } hints();
      this.body.appendChild(h('div', { class: 'order' }, h('blockquote', null, o.op), h('h3', null, 'What it should do'), h('ul', null, o.should.map(function (t) { return h('li', null, t); })), h('h3', null, 'Hints'), hl, h('h3', null, 'Scoring'), h('p', { class: 'muted' }, 'You start with 100. A good part swapped costs ' + RO.COST.swap + ', a hint ' + RO.COST.hint + ', a safety mistake or a failed checkout ' + RO.COST.safety + '. After ' + Math.round(j.par / 60) + ' minutes it is a point every 15 seconds.'), h('p', { class: 'safe' }, SAFE)));
      this.dock.appendChild(h('div', { class: 'row' }, UI.btn('Run the checkout', function () { me.checkout(); }, 'go big', { 'data-do': 'checkout' })));
    },
    checkout: function () {
      var me = this, j = this.job, b = this.dock.querySelector('[data-do=checkout]'); if (this.testing) return; if (j.done) { this.won(); return; }
      if (this.ed) { UI.toast('You have changes that are not loaded yet. Load them or cancel them first.', true); return; } if (this.rig && Object.keys(this.rig.c.force).length) { UI.toast('Take your forces off first. The machine has to run by itself.', true); return; } if (this.c() && !this.c().power) { UI.toast('The power is off. Turn it back on first.', true); return; }
      this.testing = 1; if (b) { b.disabled = true; b.textContent = 'Running it…'; }
      setTimeout(function () {
        if (me.dead) return; var r = me.o.check(me); me.testing = 0; if (b) { b.disabled = false; b.textContent = 'Run the checkout'; }
        if (r) { j.fails++; me.stow(); UI.sheet('Not fixed yet', [h('p', null, 'The operator tried it.'), h('blockquote', null, r)]); return; }
        j.done = true; me.stow(); me.win();
      }, 30);
    },
    win: function () { var o = this.o; this.res = this.job.result(); this.best = o.id ? S.score(o.id, this.res) : false; if (o.won) o.won(this.res); this.won(); },
    won: function () {
      var me = this, o = this.o, j = this.job, r = this.res, best = this.best, d = o.found;
      UI.sheet('Fixed', [stars(r.stars), h('p', { class: 'score' }, h('b', null, String(r.score)), ' out of 100'), best ? h('p', null, 'That beats your old score.') : null, h('table', { class: 'tally' }, h('tr', null, h('td', null, 'Downtime'), h('td', null, UI.clock(r.time))), j.lines().map(function (l) { return h('tr', null, h('td', null, l[0]), h('td', null, String(l[1]))); })), this.wrongParts.length ? h('p', { class: 'muted' }, 'Good parts you changed: ' + this.wrongParts.join(', ') + '.') : null, h('h3', null, 'What it was'), h('p', null, d),
        h('div', { class: 'row' }, o.next ? UI.btn(o.nextLabel || 'Next one', function () { UI.closeSheet(true); o.next(); }, 'go', { 'data-do': 'next' }) : null, UI.btn('Do it again', function () { UI.closeSheet(true); o.again(); }), UI.btn(o.exitLabel || 'Back to the list', function () { UI.closeSheet(true); o.exit(); }), o.home && o.exitLabel !== 'Home' ? UI.btn('Home', function () { UI.closeSheet(true); o.home(); }) : null)]);
    },

    /* ---------- slow motion ---------- */
    setSlow: function (on) { this.slow = on ? { i: -1, wait: 0, speed: this.speed || 1, run: true, say: '' } : null; if (this.scene) this.scene.minHold = on ? 180 : 80; if (!on && this.view) this.view.mark(-1); this.squeeze(); if (this.cur === 'ladder' && !this.ed) this.keep(this.ladder.bind(this)); },
    slowDock: function () {
      var me = this, sl = this.slow; this.sayEl = h('p', { class: 'slowsay', 'aria-live': 'off' }, sl.say || 'The controller stopped here so you can watch it think.'); UI.put(this.dock, h('div', { class: 'slowd' }, this.sayEl, h('div', { class: 'row tight' }, UI.btn(sl.run ? 'Pause' : 'Play', function () { sl.run = !sl.run; me.slowDock(); }, 'chip', { 'data-do': 'pause' }), UI.btn('Step', function () { sl.run = false; me.slowStep(); me.slowDock(); }, 'chip', { 'data-do': 'step' }), [1, 3, 10].map(function (n) { return UI.btn(n + 'x', function () { sl.speed = me.speed = n; me.slowDock(); }, 'chip', { 'aria-pressed': String(sl.speed === n), 'aria-label': 'Speed ' + n }); }))));
      this.view.mark(sl.at == null ? -1 : sl.at);
    },
    /* One piece of a scan: read the inputs, then each rung, then write the outputs. */
    slowStep: function () {
      var sl = this.slow, c = this.rig.c, p = this.prog, v = this.view, i;
      if (c.mode !== 'run') { sl.say = 'The controller has faulted. Restart it to go on.'; this.sayNow(); return; }
      if (sl.i === -1) { c.beginScan(100); sl.say = 'Reading the inputs. On this trainer the whole scan works from this one look at them.'; sl.i = 0; sl.at = -1; v.mark(-1); v.update(); }
      else if (sl.i < p.rungs.length && !c.fault) {
        i = sl.i; var before = outs(c, p.rungs[i]); c.execRung(i); var after = outs(c, p.rungs[i]), ch = []; for (var k in after) if (after[k] !== before[k]) ch.push(k + ' turns ' + (after[k] ? 'on' : 'off'));
        var t = false; RO.eachIns(p.rungs[i].e, function (x) { if (!x.br && RO.INS[x.op].kind === 'out' && x._i) t = true; }); sl.say = 'Rung ' + i + ' is ' + (t ? 'true' : 'false') + '.' + (ch.length ? ' ' + ch.join(', ') + '.' : ''); v.update(i); sl.at = i; v.mark(i); v.show(i); sl.i++;
      } else { c.endScan(); for (i = 0; i < 10; i++) this.rig.m.step(10); sl.say = 'Writing the outputs. Lights and motors change now, all at once. Then it starts over at the top.'; sl.i = sl.at = -1; v.mark(-1); this.scene.paint(); }
      this.sayNow();
    },
    sayNow: function () { if (this.sayEl) this.sayEl.textContent = this.slow.say; },

    /* ---------- the clock ---------- */
    frame: function (t) {
      var dt = this.lastT == null ? 0 : Math.min(100, Math.max(0, t - this.lastT)); this.lastT = t; if (!dt) return;
      if (this.job && !this.job.done && !this.reading) { this.job.time += dt / 1000; var k = UI.clock(this.job.time); if (this.clock.textContent !== k) this.clock.textContent = k; }
      if (t - (this.stowAt || (this.stowAt = t)) > 10000) { this.stowAt = t; this.stow(); }
      this.advance(dt); if (t - this.paintAt > 60 || t < this.paintAt) { this.paintAt = t; this.paint(); } else if (this.scene) this.scene.paint();
    },
    advance: function (ms) {
      if (this.testing) return; this.acc += ms;
      if (this.slow) { this.acc = 0; if (!this.slow.run || UI.sheetOpen()) return; this.slow.wait -= ms; if (this.slow.wait <= 0) { this.slow.wait = 900 / this.slow.speed; this.slowStep(); } return; }
      while (this.acc >= 10) { this.acc -= 10; if (this.hw) this.circ.step(10); else this.rig.tick(); if (this.scene) this.scene.letGo(); }
    },
    paint: function (all) {
      var me = this, c = this.c(); if (this.scene) this.scene.paint(); if (this.view && !this.ed && !this.slow) this.view.update(); if (this.cv) { this.cv.update(); this.meter.tick(); var pt = c.power ? 'Power is on' : 'Power is off'; if (this.pw.textContent !== pt) { this.pw.textContent = pt; this.pw.classList.toggle('live', c.power); this.pw.setAttribute('aria-pressed', String(c.power)); } }
      if (this.tagRows) this.tagRows.forEach(function (r) { var v = r.f(); if (v !== r.was) { r.was = v; r.n.textContent = v; r.n.classList.toggle('on', !!r.on()); } }); if (this.live && UI.sheetOpen()) this.live();
      if (this.opb) for (var k in this.opb) this.opb[k].classList.toggle('down', !!c.act[k]);
      if (this.rig) {
        var n = Object.keys(this.rig.c.force).length, m = this.rig.c.mode === 'faulted' ? 'Faulted' : this.slow ? 'Slow' : 'Running'; if (n) m += ', ' + n + (n === 1 ? ' force' : ' forces');
        if (this.mode && this.modeWas !== m) { this.modeWas = m; this.mode.textContent = m; this.mode.className = 'mode' + (m.indexOf('Faulted') === 0 ? ' bad' : n ? ' warn' : ''); }
        if (this.rig.c.fault && !this.told) { this.told = 1; var f = this.rig.c.fault; UI.sheet('The controller faulted', [h('p', null, 'Rung ' + f.rung + ': ' + f.why), h('p', { class: 'muted' }, 'Every output is off until you clear it.'), h('div', { class: 'row' }, UI.btn('Clear it and restart', function () { UI.closeSheet(true); me.restart(); }, 'go'))]); } else if (!this.rig.c.fault) this.told = 0;
      }
    }
  };
  var SAFE = 'RungOut is a trainer, not a work procedure. On real equipment follow your lockout, your test gear rules and your site rules, and only work on it if you are qualified to.';
  RO.SAFE = SAFE;
  /* The faults that were still there. */
  function some(all, ids) { var o = {}; if (!Array.isArray(ids)) return all; ids.forEach(function (k) { if (Object.prototype.hasOwnProperty.call(all, k)) o[k] = all[k]; }); return o; }
  function tagOf(p, n) { return p.tags.filter(function (t) { return t.n === n; })[0] || { n: n, t: 'BOOL', d: '' }; }
  function val(c, s) { var r = c.ref(s); if (!r) return ''; if (r.get) return UI.num(r.get()); var o = r.obj; return 'ACC' in o ? o.ACC + ' of ' + o.PRE : 'Position' in o ? UI.num(o.Position) + ' mm' : o.ER ? 'failed' : o.IP ? 'busy' : o.DN || o.PC ? 'done' : 'idle'; }
  function outs(c, r) { var o = {}; RO.eachIns(r.e, function (x) { if (!x.br && /^(OTE|OTL|OTU)$/.test(x.op)) o[x.a[0]] = c.val(x.a[0]); else if (!x.br && /^(TON|TOF|RTO|CTU|CTD)$/.test(x.op)) o[x.a[0] + '.DN'] = c.val(x.a[0] + '.DN'); }); return o; }
  function stars(n) { return h('div', { class: 'stars', role: 'img', 'aria-label': n + ' of 3 stars' }, [1, 2, 3].map(function (i) { return h('span', { class: i <= n ? 'on' : '' }, '★'); })); }
  UI.stars = stars; RO.Bench = Bench;
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
