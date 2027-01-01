/* RungOut: changing the logic by touch. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Edits are made on a copy. The machine keeps running the old program until the player loads the new one. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {}, UI = RO.UI, h = UI.h;
  var KIND = { bool: 'an on or off tag', num: 'a number or a number tag', res: 'a timer or counter', TIMER: 'a timer', COUNTER: 'a counter', MOTION: 'a motion control tag', AXIS: 'the servo axis' };
  var NEW = { bool: 'BOOL', num: 'DINT', TIMER: 'TIMER', COUNTER: 'COUNTER', MOTION: 'MOTION' };

  /* The bits and tags an instruction keeps for itself get a name made for them. */
  var MOVES = { MSO: 'Servo_On', MSF: 'Servo_Off', MAH: 'Go_Home', MAM: 'Move', MAJ: 'Jog', MAS: 'Halt', MAFR: 'Clear_Fault' };
  var GROUP = { in: 'Buttons and sensors', own: 'Your tags', out: 'Lights and motors' };
  var QUICK = { Position: [['0', '0, home'], ['100', '100'], ['250', '250, middle'], ['400', '400']], Speed: [['100', '100, slow'], ['200', '200'], ['400', '400, fast']], 'Direction 0 or 1': [['0', '0, away from home'], ['1', '1, toward home']] };
  /* What each blank is asking for, in plain words. */
  function ask(op, a) {
    var cat = RO.INS[op].cat;
    switch (a.n) {
      case 'Bit': return a.w ? (op === 'OTL' ? 'What should this turn on and leave on?' : op === 'OTU' ? 'What should this turn off?' : 'What should this turn on? A light, a motor or a bit of your own.') : 'What should this look at? A button, a sensor, or a bit like the done bit of a timer.';
      case 'Storage bit': return 'A spare bit it uses to remember the last scan. Give every one shot its own.';
      case 'Output bit': return 'The bit that comes on for one scan. Use it on another rung to set something off.';
      case 'Timer': return 'Which timer? Each timer instruction needs its own.';
      case 'Counter': return 'Which counter? A count up and a count down can share one.';
      case 'Timer or counter': return 'Which one should go back to zero?';
      case 'Axis': return 'What should move? The trainer has one servo, the slide.';
      case 'Control tag': return 'A tag that keeps track of this one motion step. Give each motion instruction its own.';
      case 'Source': return 'What number should be copied?';
      case 'Source A': return cat === 'Compare' ? 'What number should it check? A count, a position or a number of your own.' : 'The first number.';
      case 'Source B': return cat === 'Compare' ? 'What should it be checked against?' : 'The second number.';
      case 'Destination': return op === 'CLR' ? 'Which number should go to zero?' : op === 'MOV' ? 'Where should the copy go?' : 'Where should the answer go? It can be one of the same tags, to keep a running total.';
      case 'Low limit': return 'The lowest number that still counts as in range.'; case 'High limit': return 'The highest number that still counts as in range.'; case 'Test': return 'What number should it check?';
      case 'Position': return 'Where should the slide go? It runs from 0 to 500 millimeters.';
      case 'Speed': return 'How fast, in millimeters per second? It tops out at 600.';
      case 'Direction 0 or 1': return 'Which way should it run?';
    } return 'This needs ' + KIND[a.t] + '.';
  }
  function secs(v) { v = RO.readNum(v); return isFinite(v) && v >= 0 ? UI.num(v / 1000) + (v === 1000 ? ' second' : ' seconds') : ''; }

  /* o: { prog, changed(), names(), plain } */
  function Editor(o) { this.o = o; this.p = RO.cloneProgram(o.prog); this.hist = []; this.fut = []; this.held = null; this.dirty = false; this.view = null; this.errors = {}; this.base = this.snap(); }
  Editor.prototype = {
    snap: function () { return JSON.stringify(RO.pack(this.p)); },
    back: function (s) { this.p = RO.unpack(JSON.parse(s)); },
    /* Make a change, or put everything back if it breaks a limit. */
    edit: function (fn) {
      var was = this.snap(), ok = true; try { fn(); this.p.rungs.forEach(function (r) { RO.parseRung(RO.rungText(r.e)); }); RO.unpack(RO.pack(this.p)); } catch (e) { this.back(was); UI.closeSheet(true); UI.toast(e.message + '.', true); ok = false; }
      if (ok && this.snap() !== was) { this.hist.push(was); if (this.hist.length > 60) this.hist.shift(); this.fut = []; }
      this.dirty = this.snap() !== this.base; this.errors = {}; this.o.changed(); return ok;
    },
    undo: function () { if (!this.hist.length) return; this.fut.push(this.snap()); this.back(this.hist.pop()); this.dirty = this.snap() !== this.base; this.held = null; this.errors = {}; this.o.changed(); },
    redo: function () { if (!this.fut.length) return; this.hist.push(this.snap()); this.back(this.fut.pop()); this.dirty = this.snap() !== this.base; this.held = null; this.errors = {}; this.o.changed(); },
    check: function () { var v = RO.verify(this.p), me = this; this.errors = {}; v.errors.forEach(function (e) { me.errors[e.r] = (me.errors[e.r] ? me.errors[e.r] + ' ' : '') + e.m; }); return v; },
    tag: function (n) { return this.p.tags.filter(function (t) { return t.n === n; })[0]; },
    ref: function (s) { return new RO.Controller({ tags: this.p.tags, rungs: [] }, null).ref(s); },

    /* ---------- adding ---------- */
    gap: function (list, i, ri) {
      var me = this; if (this.held) { var x = this.held; this.held = null; this.edit(function () { if (x.move) { var at = x.list.indexOf(x.it); if (at >= 0) { x.list.splice(at, 1); if (x.list === list && at < i) i--; } } list.splice(i, 0, x.move ? x.it : RO.parseRung(RO.rungText([x.it]))[0]); }); return; }
      this.picker(function (op) { me.add(list, i, ri, op); });
    },
    add: function (list, i, ri, op) {
      var me = this, it = op === 'BR' ? { br: [[], []] } : { op: op, a: RO.INS[op].args.map(function (a) { return a.t === 'AXIS' ? 'Slide' : '?'; }) };
      if (!this.edit(function () { list.splice(i, 0, it); })) return; if (op === 'BR') { UI.toast('Branch added. Drag its ends to where it should start and stop, then tap a + on a leg to fill it in.'); return; }
      if (it.a.indexOf('?') >= 0) this.askNext(it, ri);
    },
    /* Walk through the operands that are still empty. */
    askNext: function (it, ri) { var me = this, k = it.a.indexOf('?'); if (k < 0) { UI.closeSheet(); return; } this.pickTag(it, k, function (preset) { if (it.a.indexOf('?') >= 0) me.askNext(it, ri); else { UI.closeSheet(); if (/^(TON|TOF|RTO|CTU|CTD)$/.test(it.op) && (preset || !(me.tag(it.a[0]) || {}).v)) me.element(it, null, 0, ri); } }); },
    picker: function (fn) {
      var quick = h('div', { class: 'pgrid' }), box = h('div', { class: 'picks' }), body = [h('h3', null, 'Used most'), quick], hits = h('div', { class: 'picks hide' }), find = h('input', { type: 'search', placeholder: 'Search, like timer or count', 'aria-label': 'Search the elements', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
      function cell(op, name) { return h('button', { type: 'button', class: 'pcell', 'data-add': op, onclick: function () { UI.closeSheet(true); fn(op); } }, op === 'BR' ? branchArt() : RO.symbol(op), h('span', { class: 'ptxt' }, h('span', { class: 'pn' }, h('b', null, op === 'BR' ? 'Branch' : op), ' ' + name), h('span', { class: 'pd' }, op === 'BR' ? RO.BRANCH_PLAIN : RO.INS[op].plain))); }
      [['XIC', ''], ['XIO', ''], ['OTE', ''], ['BR', '']].forEach(function (q) { quick.appendChild(cell(q[0], q[0] === 'BR' ? 'Two ways through' : RO.INS[q[0]].name)); });
      RO.CATS.forEach(function (c) { var g = h('div', { class: 'pgrid' }), n = 0; for (var k in RO.INS) if (RO.INS[k].cat === c && !/^(XIC|XIO|OTE)$/.test(k)) { g.appendChild(cell(k, RO.INS[k].name)); n++; } if (n) { body.push(h('h3', null, c)); body.push(g); } });
      body.forEach(function (b) { box.appendChild(b); });
      UI.search(find, function () {
        var q = find.value.trim(), g = h('div', { class: 'pgrid' }), L = RO.findIns(q); if (q && RO.isBranchWord(q)) L.unshift('BR');
        box.classList.toggle('hide', !!q); hits.classList.toggle('hide', !q); L.forEach(function (k) { g.appendChild(cell(k, k === 'BR' ? 'Two ways through' : RO.INS[k].name)); }); UI.put(hits, L.length ? g : h('p', { class: 'muted' }, 'Nothing matches that.'));
      });
      UI.sheet('Add an element', [h('p', { class: 'muted' }, 'Contacts and compares ask a question, so they go on the left. Coils, timers, counters, math and motion do something, so they go on the right.'), find, box, hits], { tall: 1 });
    },
    /* ---------- picking a tag ---------- */
    choices: function (t) {
      var out = [], me = this, c = new RO.Controller({ tags: this.p.tags, rungs: [] }, null);
      this.p.tags.forEach(function (g) {
        var r = c.ref(g.n); if (r && RO.refFits(r, t)) out.push([g.n, g.d]);
        if (RO.TYPES[g.t]) for (var m in RO.TYPES[g.t]) { r = c.ref(g.n + '.' + m); if (r && RO.refFits(r, t)) out.push([g.n + '.' + m, MEM[m] || '']); }
      }); return out;
    },
    /* A name that is not taken: Timer_1, Timer_2 and so on. */
    spare: function (base) { var n = 1, me = this; function had(x) { return me.p.tags.some(function (t) { return t.n.toLowerCase() === x.toLowerCase(); }); } while (had(base + '_' + n)) n++; return base + '_' + n; },
    /* How the instruction reads so far, like Parts.ACC ≥ ? */
    soFar: function (it) {
      if (it.a.every(function (x) { return x === '?'; })) return ''; var d = RO.INS[it.op], a = it.a.map(function (x) { return x === '?' ? '…' : x; });
      if (d.sign) return a[0] + ' ' + d.sign + ' ' + a[1] + (a.length > 2 ? '  goes to  ' + a[2] : ''); if (it.op === 'LIM') return a[0] + ' ≤ ' + a[1] + ' ≤ ' + a[2]; if (it.op === 'MOV') return a[0] + '  goes to  ' + a[1]; return '';
    },
    pickTag: function (it, k, done) {
      var me = this, d = RO.INS[it.op], a = d.args[k], num = a.t === 'num' && !a.w, own = a.n === 'Storage bit' || a.n === 'Output bit', kind = NEW[a.t], group = '';
      /* Bits an instruction keeps for itself are never a light or a motor. Nothing can write to an input or to the slide, and the status bits of a timer or counter are its own to write. */
      var all = this.choices(a.t).filter(function (c) { return !(a.w && (RO.IO.in[c[0]] || c[0].split('.')[0] === 'Slide')) && !(own && RO.IO.out[c[0]]) && !(a.w && a.t === 'bool' && c[0].indexOf('.') >= 0 && c[0] !== it.a[k]); });
      var name = own ? (a.n === 'Output bit' ? 'Pulse' : 'Mem') : a.t === 'MOTION' ? MOVES[it.op] : a.w ? { TIMER: 'Timer', COUNTER: 'Count', num: 'Number' }[a.t] : '';
      var listEl = h('div', { class: 'tlist' }), find = h('input', { type: 'search', placeholder: 'Search the tags', 'aria-label': 'Search the tags', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
      function use(v) { UI.closeSheet(true); if (me.edit(function () { it.a[k] = v; })) done(); }
      function make() {
        var n = me.spare(name), t = own ? 'BOOL' : kind; UI.closeSheet(true);
        if (me.edit(function () { me.p.tags.push({ n: n, t: t, v: t === 'TIMER' ? 1000 : t === 'COUNTER' ? 5 : 0, d: '' }); it.a[k] = n; })) done(t === 'TIMER' || t === 'COUNTER');
      }
      function sort(n) { return RO.IO.in[n] ? 'in' : RO.IO.out[n] ? 'out' : 'own'; }
      function busy(n) { if (!a.w) return ''; var r = []; me.p.rungs.forEach(function (g, i) { RO.eachIns(g.e, function (x) { if (!x.br && x !== it) x.a.forEach(function (s, q) { if (s === n && RO.INS[x.op].args[q].w && r.indexOf(i) < 0) r.push(i); }); }); }); return r.length ? 'Already written on rung ' + r.join(', ') : ''; }
      var order = a.w ? ['out', 'own'] : ['in', 'own', 'out'], tabs = h('div', { class: 'row chips' });
      function chips() {
        UI.clear(tabs); var got = order.filter(function (g) { return all.some(function (c) { return sort(c[0]) === g; }); }); if (got.length < 2) return;
        [''].concat(got).forEach(function (g) { tabs.appendChild(UI.btn(g ? GROUP[g] : 'All', function () { group = g; chips(); paint(); }, 'chip', { 'aria-pressed': String(g === group), 'data-group': g || 'all' })); });
      }
      function paint() {
        var q = find.value.trim(), lo = q.toLowerCase(), n = 0, r; UI.clear(listEl);
        if (q && !RO.badName(q) && kind && !me.p.tags.some(function (t) { return t.n.toLowerCase() === lo; })) listEl.appendChild(UI.btn('Make a new tag called ' + q, function () { me.newTag(q, kind, use); }, 'ghost', { 'data-new': '1' }));
        else if (!q && kind) listEl.appendChild(UI.btn(name ? '+ Make one and name it myself' : '+ Make a new tag', function () { me.newTag('', kind, use); }, 'ghost', { 'data-new': '1' }));
        /* one bit of a whole number, like Total.3 */
        if (/\.\d+$/.test(q) && (r = me.ref(q)) && RO.refFits(r, a.t)) { n++; listEl.appendChild(UI.btn('Use ' + q, function () { use(q); }, 'go')); }
        order.forEach(function (g) {
          if (group && g !== group) return; var L = all.filter(function (c) { return sort(c[0]) === g && RO.tagHit(c[0] + ' ' + c[1], q); }); if (!L.length) return; listEl.appendChild(h('h3', null, GROUP[g]));
          L.forEach(function (c) {
            n++; var mine = a.t === 'TIMER' || a.t === 'COUNTER' ? RO.owners(me.p, c[0], it) : [], u = mine.length ? 'Taken by rung ' + mine.join(', ') + '. Each ' + ({ CTU: 'count up', CTD: 'count down' }[it.op] || 'timer') + ' needs its own' : busy(c[0]);
            listEl.appendChild(h('button', { type: 'button', class: 'trow' + (mine.length ? ' taken' : ''), 'aria-disabled': mine.length ? 'true' : null, 'data-tag': c[0], onclick: function () { if (mine.length) { UI.toast(c[0] + ' is already in use on rung ' + mine.join(', ') + '. Make a new one for this rung.', true); return; } use(c[0]); } }, h('b', null, c[0]), h('span', null, [c[1], u].filter(Boolean).join('. '))));
          });
        });
        if (!n) listEl.appendChild(h('p', { class: 'muted' }, q ? 'Nothing matches.' : a.t === 'res' ? 'There is no timer or counter in this program yet. Add one on another rung first.' : name ? 'There are none in this program yet.' : 'No tag here fits. It needs ' + KIND[a.t] + '.'));
      }
      UI.search(find, paint); find.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var b = listEl.querySelector('.go,.trow:not(.taken)'); if (b) { e.preventDefault(); b.click(); } } }); chips(); paint();
      var so = this.soFar(it), body = [h('p', { class: 'plain' }, d.plain), h('p', { class: 'ask' }, ask(it.op, a)), so ? h('p', { class: 'sofar' }, so) : null];
      if (num) body.push(this.numBox(a.n, it.a[k], use));
      if (name) body.push(h('div', { class: 'row' }, UI.btn('Make ' + this.spare(name) + ' for me', make, 'go', { 'data-do': 'make' })));
      if (num && all.length) body.push(h('h3', null, 'Or use a tag')); body.push(find, tabs, listEl, h('details', null, h('summary', null, 'What does ' + it.op + ' do?'), h('p', null, d.what), h('p', { class: 'muted' }, d.tip)));
      UI.sheet(it.op + ': ' + a.n.replace(' 0 or 1', '') + (it.a.length > 1 ? ' (' + (k + 1) + ' of ' + it.a.length + ')' : ''), body, { tall: 1, typed: '[data-num]' });
    },
    /* A plain number: common ones to tap, a box for any other. The number pad on some phones has no minus, so there is a key for it. */
    numBox: function (label, now, use) {
      var i = h('input', { inputmode: 'decimal', 'aria-label': 'Type a number', placeholder: 'Type a number', autocomplete: 'off', 'data-num': '1', value: RO.NUM_RE.test(now) ? now : '' }), msg = h('p', { class: 'err', role: 'alert' });
      function go() { var v = i.value.trim(), n = RO.readNum(v); if (n === n) v = v.replace(/\u2212/g, '-').replace(/[, \u00a0\u202f]/g, '').replace(/^\+/, '').replace(/^-?0+(?=\d)/, function (m) { return m.charAt(0) === '-' ? '-' : ''; }).replace(/^\./, '0.').replace(/^-\./, '-0.').replace(/\.$/, ''); if (n === 0) v = '0'; if (!RO.NUM_RE.test(v)) { msg.textContent = v ? 'That is not a number it can use. Ten digits at most, and six after the point.' : 'Type a number first, or pick a tag below.'; i.focus(); return; } use(v); }
      i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      var quick = QUICK[label]; return h('div', { class: 'numbox' }, quick ? h('div', { class: 'row chips' }, quick.map(function (q) { return UI.btn(q[1], function () { use(q[0]); }, 'chip', { 'data-quick': q[0] }); })) : null,
        h('div', { class: 'row' }, i, UI.btn('+/−', function () { i.value = i.value[0] === '-' ? i.value.slice(1) : '-' + i.value; i.focus(); }, 'pm', { 'aria-label': 'Change the sign' }), UI.btn('Use it', go, 'go', { 'data-do': 'usenum' })), msg);
    },
    /* Make or change a tag. */
    newTag: function (name, type, done) {
      var me = this, n = h('input', { value: name || '', maxlength: '24', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', id: 'tn' }), d = h('input', { maxlength: '80', id: 'td' }), v = h('input', { inputmode: 'decimal', id: 'tv', value: type === 'TIMER' ? '1000' : type === 'COUNTER' ? '5' : '0' }), msg = h('p', { class: 'err', role: 'alert' }), t = type || 'BOOL';
      var sel = h('select', { id: 'tt' }), vl = h('label', { for: 'tv' }); Object.keys(RO.TYPE_HELP).forEach(function (k) { if (k !== 'AXIS') sel.appendChild(h('option', { value: k }, RO.TYPE_HELP[k][0] + ' (' + k + ')')); }); sel.value = t; sel.disabled = !!(type && done) && !(type === 'DINT');
      function lab() { var k = sel.value, on = k !== 'BOOL' && k !== 'MOTION'; v.inputMode = k === 'TIMER' || k === 'COUNTER' ? 'numeric' : 'text'; vl.textContent = k === 'TIMER' ? 'Preset, in milliseconds. 1000 is one second.' : k === 'COUNTER' ? 'Preset' : 'Starting value'; vl.parentNode.classList.toggle('hide', !on); }
      function save() {
        var nm = n.value.trim(); if (RO.badName(nm)) { msg.textContent = RO.badName(nm); n.focus(); return; }
        if (me.p.tags.some(function (x) { return x.n.toLowerCase() === nm.toLowerCase(); })) { msg.textContent = 'There is already a tag called ' + nm + '.'; return; }
        var val = RO.readNum(v.value.trim() || '0'); if (!isFinite(val)) { msg.textContent = 'That value is not a number.'; return; } if (val < 0 && (sel.value === 'TIMER' || sel.value === 'COUNTER')) { msg.textContent = 'The preset has to be zero or more.'; return; } if (sel.value !== 'BOOL' && sel.value !== 'MOTION' && RO.tooBig(val, sel.value)) { msg.textContent = RO.tooBig(val, sel.value); return; } var zero = !val && (sel.value === 'TIMER' || sel.value === 'COUNTER') ? RO.zeroPreset(sel.value) : '';
        UI.closeSheet(true); if (me.edit(function () { me.p.tags.push({ n: nm, t: sel.value, v: sel.value === 'BOOL' || sel.value === 'MOTION' ? 0 : sel.value === 'REAL' ? val : RO.toInt(val), d: d.value.trim() }); }) && done) done(nm); if (zero) UI.toast(nm + ': ' + zero);
      }
      sel.addEventListener('change', lab); var f1 = field('Name', n), f2 = field('Type', sel), f3 = h('div', { class: 'field' }, vl, v), f4 = field('What it is for', d); UI.sheet('New tag', h('form', { onsubmit: function (e) { e.preventDefault(); save(); } }, f1, f2, f3, f4, msg, h('div', { class: 'row' }, h('button', { type: 'submit', class: 'go' }, 'Make it'))), { typed: 'input' }); lab(); n.focus();
    },
    tagSheet: function (name) {
      var me = this, t = this.tag(name), io = RO.IO.in[name] || RO.IO.out[name] || name === 'Slide', used = RO.crossRef(this.p, name), body = [h('p', { class: 'muted' }, RO.TYPE_HELP[t.t][0] + '. ' + RO.TYPE_HELP[t.t][1])], msg = h('p', { class: 'err', role: 'alert' });
      if (io) { body.push(h('p', null, t.d)); body.push(h('p', { class: 'muted' }, 'This one is wired to the trainer, so its name stays.')); }
      else {
        var n = h('input', { value: t.n, maxlength: '24', autocapitalize: 'off', spellcheck: 'false' }), d = h('input', { value: t.d || '', maxlength: '80' }), v = t.t !== 'BOOL' && t.t !== 'MOTION' ? h('input', { inputmode: t.t === 'TIMER' || t.t === 'COUNTER' ? 'numeric' : 'text', value: String(t.v || 0) }) : null;
        body.push(field('Name', n)); if (v) body.push(field(t.t === 'TIMER' ? 'Preset, in milliseconds' : t.t === 'COUNTER' ? 'Preset' : 'Starting value', v)); body.push(field('What it is for', d)); body.push(msg);
        body.push(h('div', { class: 'row' }, UI.btn('Save it', function () {
          var nm = n.value.trim(), val = v ? RO.readNum(v.value) : 0; if (nm !== t.n && RO.badName(nm)) { msg.textContent = RO.badName(nm); return; } if (nm.toLowerCase() !== t.n.toLowerCase() && me.p.tags.some(function (x) { return x.n.toLowerCase() === nm.toLowerCase(); })) { msg.textContent = 'There is already a tag called ' + nm + '.'; return; } if (v && (!isFinite(val) || v.value.trim() === '')) { msg.textContent = 'That value is not a number.'; return; } if (v && val < 0 && (t.t === 'TIMER' || t.t === 'COUNTER')) { msg.textContent = 'The preset has to be zero or more.'; return; } if (v && RO.tooBig(val, t.t)) { msg.textContent = RO.tooBig(val, t.t); return; } var zero = v && !val && (t.t === 'TIMER' || t.t === 'COUNTER') && t.v ? RO.zeroPreset(t.t) : '';
          UI.closeSheet(true); me.edit(function () { if (nm !== name) me.p.rungs.forEach(function (r) { RO.eachIns(r.e, function (x) { if (x.br) return; x.a = x.a.map(function (s) { var q = s.split('.'); if (q[0] === name) q[0] = nm; return q.join('.'); }); }); }); t.n = nm; t.d = d.value.trim(); if (v) t.v = t.t === 'REAL' ? val : RO.toInt(val); }); if (zero) UI.toast(nm + ': ' + zero);
        }, 'go'), used.length ? null : UI.btn('Delete it', function () { UI.closeSheet(true); me.edit(function () { me.p.tags.splice(me.p.tags.indexOf(t), 1); }); }, 'danger')));
      }
      body.push(h('p', { class: 'muted' }, used.length ? 'Used on ' + (used.length === 1 ? 'rung ' : 'rungs ') + uniq(used.map(function (u) { return u.r; })).join(', ') + '.' : 'Not used on any rung.')); UI.sheet(name, body, { typed: 'input' });
    },
    /* ---------- changing one instruction ---------- */
    element: function (it, list, i, ri) {
      var me = this, d = RO.INS[it.op], body = [h('p', { class: 'plain' }, d.plain)]; list = list || this.find(it).list; i = list.indexOf(it); if (i < 0) return;
      function re() { me.element(it, list, i, ri); }
      d.args.forEach(function (a, k) {
        body.push(h('div', { class: 'field' }, h('span', { class: 'flab' }, a.n), UI.btn(it.a[k] === '?' ? 'Pick one' : it.a[k], function () { me.pickTag(it, k, re); }, 'pickt' + (it.a[k] === '?' ? ' todo' : ''), { 'data-arg': k })));
        var t = (a.t === 'TIMER' || a.t === 'COUNTER') && me.tag(it.a[k]); if (t) { var v = h('input', { inputmode: 'numeric', value: String(t.v || 0), 'data-pre': '1' }); v.addEventListener('change', function () { var n = RO.readNum(v.value); if (!isFinite(n) || n < 0 || RO.tooBig(n, a.t)) { UI.toast(isFinite(n) && n >= 0 ? RO.tooBig(n, a.t) : 'The preset has to be a number, zero or more.', true); v.value = String(t.v || 0); say(); return; } me.edit(function () { me.tag(it.a[k]).v = RO.toInt(n); }); }); body.push(field(a.t === 'TIMER' ? 'Preset, in milliseconds. 1000 is one second.' : 'Preset. The done bit comes on at this count.', v)); var sec = h('p', { class: 'muted secs' }), say = function () { var x = v.value.trim(); sec.textContent = !x ? '' : RO.readNum(x) > 0 && RO.tooBig(RO.readNum(x), a.t) ? RO.tooBig(RO.readNum(x), a.t) : (a.t === 'TIMER' ? secs(x) : '') + (RO.readNum(x) === 0 ? (a.t === 'TIMER' ? '. ' : '') + RO.zeroPreset(a.t) : ''); }; say(); v.addEventListener('input', say); body.push(sec); }
      });
      body.push(h('details', null, h('summary', null, 'Good to know'), h('p', null, d.what), h('p', { class: 'muted' }, d.tip)));
      var swap = SWAP.filter(function (g) { return g.indexOf(it.op) >= 0; })[0]; if (swap) body.push(h('div', { class: 'field' }, h('span', { class: 'flab' }, 'Change it to'), h('div', { class: 'row chips' }, swap.map(function (op) { return UI.btn(op, function () { me.edit(function () { it.op = op; }); re(); }, 'chip', { 'aria-pressed': String(op === it.op), 'data-swap': op, title: RO.INS[op].name }); }))));
      body.push(h('div', { class: 'row tools' }, UI.btn('◀ Left', function () { me.edit(function () { list.splice(i - 1, 0, list.splice(i, 1)[0]); }); re(); }, '', { disabled: i === 0 }), UI.btn('Right ▶', function () { me.edit(function () { list.splice(i + 1, 0, list.splice(i, 1)[0]); }); re(); }, '', { disabled: i >= list.length - 1 }),
        UI.btn('Move', function () { UI.closeSheet(true); me.held = { it: it, list: list, move: 1 }; me.o.changed(); }), UI.btn('Copy', function () { UI.closeSheet(true); me.held = { it: it }; me.o.changed(); }),
        UI.btn('Branch around it', function () { UI.closeSheet(true); if (me.edit(function () { list.splice(i, 1, { br: [[it], []] }); })) UI.toast('Tap the + on the new leg to add the other way through.'); }, '', { 'data-do': 'branch' }), UI.btn('Delete', function () { UI.closeSheet(true); me.edit(function () { list.splice(i, 1); }); }, 'danger', { 'data-do': 'delete' })));
      UI.sheet(it.op + ', ' + d.name.toLowerCase(), body);
    },
    /* One end of a branch was dragged. n over zero takes in that many elements on that side, under zero puts them back out. */
    moveEnd: function (br, side, n) {
      var f = this.find(br), l = f.list, i = f.i, top = br.br[0], k = Math.abs(n); if (i < 0 || !n) return;
      this.edit(function () {
        if (side === 'left') { if (n > 0) top.unshift.apply(top, l.splice(i - k, k)); else l.splice.apply(l, [i, 0].concat(top.splice(0, k))); }
        else if (n > 0) top.push.apply(top, l.splice(i + 1, k)); else l.splice.apply(l, [i + 1, 0].concat(top.splice(top.length - k, k)));
      });
    },
    find: function (it) { var f = null; this.p.rungs.forEach(function (r) { RO.eachIns(r.e, function (x, l, i) { if (x === it) f = { list: l, i: i }; }); }); return f || { list: [], i: -1 }; },
    branch: function (br, ri) {
      var me = this, f = this.find(br), l = f.list, i = f.i; function act(label, fn, off, id) { return UI.btn(label, function () { UI.closeSheet(true); me.edit(fn); }, id === 'del' ? 'danger' : '', { disabled: !!off, 'data-do': id }); }
      UI.sheet('Branch', [h('p', { class: 'plain' }, RO.BRANCH_PLAIN), h('div', { class: 'row tools' }, act('Add a leg', function () { br.br.push([]); }, br.br.length >= RO.LIMITS.legs, 'leg'),
        act('Stretch left', function () { br.br[0].unshift(l.splice(i - 1, 1)[0]); }, i === 0, 'sl'), act('Stretch right', function () { br.br[0].push(l.splice(i + 1, 1)[0]); }, i >= l.length - 1, 'sr'),
        act('Shrink left', function () { l.splice(i, 0, br.br[0].shift()); }, br.br[0].length < 2, 'kl'), act('Shrink right', function () { l.splice(i + 1, 0, br.br[0].pop()); }, br.br[0].length < 2, 'kr'),
        act('Drop the empty legs', function () { var k = br.br.filter(function (x) { return x.length; }); if (k.length < 2) l.splice.apply(l, [i, 1].concat(k[0] || [])); else br.br = k; }, br.br.every(function (x) { return x.length; }), 'trim'),
        act('Remove, keep the top leg', function () { l.splice.apply(l, [i, 1].concat(br.br[0])); }, false, 'un'), act('Delete it all', function () { l.splice(i, 1); }, false, 'del')), h('p', { class: 'muted' }, 'Stretch takes in the next element on that side. Shrink puts one back out on the rung. You can also drag either end of the branch on the ladder.')]);
    },
    /* ---------- rungs ---------- */
    rung: function (ri) {
      var me = this, r = this.p.rungs[ri], c = h('textarea', { rows: '2', maxlength: '240' }, r.c || ''), t = h('textarea', { rows: '3', class: 'code', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' }, RO.rungText(r.e)), msg = h('p', { class: 'err', role: 'alert' });
      function act(label, fn, off, id) { return UI.btn(label, function () { if (id !== 'del' && UI.typed()) return; UI.closeSheet(true); me.edit(fn); }, id === 'del' ? 'danger' : '', { disabled: !!off, 'data-do': id }); }
      UI.sheet('Rung ' + ri, [field('Comment', c), h('details', null, h('summary', null, 'Type the rung'), h('p', { class: 'muted' }, 'Like XIC(PB_Stop)[XIC(PB_Start),XIC(Run)]OTE(Run). Square brackets make a branch, a comma starts the next leg.'), field('Rung text', t), msg),
        h('div', { class: 'row' }, UI.btn('Save it', function () { var e; try { e = RO.parseRung(t.value.replace(/;\s*$/, '').replace(/[A-Za-z]{3,4}(?=\s*\()/g, function (w) { return w.toUpperCase(); })); } catch (x) { msg.textContent = x.message + '.'; msg.parentNode.open = true; return; } RO.eachIns(e, function (x) { if (!x.br) x.a = x.a.map(function (s) { var q = s.split('.'), g = me.tag(q[0]) || me.p.tags.filter(function (y) { return y.n.toLowerCase() === q[0].toLowerCase(); })[0]; if (!g) return s; if (q[1] && RO.TYPES[g.t]) for (var m in RO.TYPES[g.t]) if (m.toLowerCase() === q[1].toLowerCase()) q[1] = m; q[0] = g.n; return q.join('.'); }); }); UI.closeSheet(true); me.edit(function () { r.c = c.value.trim(); r.e = e; }); }, 'go', { 'data-do': 'save' })),
        h('div', { class: 'row tools' }, act('Add one above', function () { me.p.rungs.splice(ri, 0, { c: '', e: [] }); }, false, 'above'), act('Add one below', function () { me.p.rungs.splice(ri + 1, 0, { c: '', e: [] }); }, false, 'below'), act('Move up', function () { me.p.rungs.splice(ri - 1, 0, me.p.rungs.splice(ri, 1)[0]); }, ri === 0, 'up'), act('Move down', function () { me.p.rungs.splice(ri + 1, 0, me.p.rungs.splice(ri, 1)[0]); }, ri >= this.p.rungs.length - 1, 'down'), act('Copy', function () { me.p.rungs.splice(ri + 1, 0, { c: r.c, e: RO.parseRung(RO.rungText(r.e)) }); }, false, 'copy'), act('Delete', function () { me.p.rungs.splice(ri, 1); }, this.p.rungs.length < 2, 'del'))], { typed: 'textarea' });
    },
    addRung: function (at) { var me = this; this.edit(function () { me.p.rungs.splice(at, 0, { c: '', e: [] }); }); }
  };
  var SWAP = [['XIC', 'XIO'], ['OTE', 'OTL', 'OTU'], ['TON', 'TOF', 'RTO'], ['CTU', 'CTD'], ['EQU', 'NEQ', 'GRT', 'GEQ', 'LES', 'LEQ'], ['ADD', 'SUB', 'MUL', 'DIV'], ['OSR', 'OSF'], ['MSO', 'MSF', 'MAH', 'MAS', 'MAFR']];
  var MEM = { PRE: 'Preset', ACC: 'Accumulated so far', EN: 'Enabled, its rung is true', TT: 'Timing right now', DN: 'Done', CU: 'Count up is enabled', CD: 'Count down is enabled', OV: 'Counted past the top', UN: 'Counted past the bottom', ER: 'It failed', IP: 'In progress', PC: 'Move is complete', Position: 'Where the slide is, in mm', On: 'Servo is on', Homed: 'Slide has been homed', Moving: 'Slide is moving', Faulted: 'Slide has faulted' };
  RO.MEMBER = MEM;
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function field(l, el) { return h('label', { class: 'field' }, h('span', { class: 'flab' }, l), el); }
  function branchArt() { var g = UI.s('svg', { viewBox: '0 0 90 30', class: 'sym', 'aria-hidden': 'true' }); g.appendChild(UI.s('path', { class: 'w', d: 'M5 9h80M25 9v14h40V9' })); return g; }
  UI.field = field; RO.Editor = Editor;
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
