/* RungOut: the screens around the workbench. Copyright (c) 2026 BLAN Services, LLC. All rights reserved. */
(function (root) {
  'use strict';
  var RO = root.RO, UI = RO.UI, h = UI.h, S = RO.Store, VERSION = '1.2.2', TERMS_VERSION = 3, bench = null, main = document.getElementById('main'), PUBL = 'BLAN Services, LLC · Canton, North Carolina · blanservicesllc@blanservicesllc.com';
  RO.VERSION = VERSION;
  function $(i) { return document.getElementById(i); }
  function go(r) { mine = 1; if (root.location.hash === '#' + r) { mine = 0; route(); } else root.location.hash = r; }
  /* Leaving the bench takes its place in the history, so the phone's Back does not land in the same job again. */
  function swap(r) { mine = 1; if (root.location.hash === '#' + r) { mine = 0; route(); } else root.location.replace('#' + r); }
  function btn() { return UI.btn.apply(null, arguments); }
  function view(tab, kids) { UI.closeSheet(true); if (bench) { bench.close(); bench = null; } document.body.classList.remove('benchview'); UI.put(main, h('div', { class: 'view' }, kids)); tabs(tab); root.scrollTo && root.scrollTo(0, 0); }
  function tabs(t) { Array.prototype.forEach.call(document.querySelectorAll('nav.tabs button'), function (b) { if (b.getAttribute('data-go') === t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); }
  function openBench(o) { o.home = function () { swap('home'); }; UI.closeSheet(true); if (bench) bench.close(); UI.clear(main); document.body.classList.add('benchview'); bench = RO.bench = new RO.Bench(o); main.appendChild(bench.el); bench.tab(bench.cur); if (o.from) bench.goOn(); bench.stow(); return bench; }
  function head(t, sub) { return [btn('‹ Home', function () { go('home'); }, 'link'), h('div', null, h('h2', null, t), sub ? h('p', { class: 'muted' }, sub) : null)]; }
  var GROW = { std: 1, large: 1.15, xl: 1.3 };
  function theme() { var z = S.d.set.text, doc = document.documentElement; if (!Object.prototype.hasOwnProperty.call(GROW, z)) z = S.d.set.text = 'std'; RO.grow = GROW[z]; if (z === 'std') doc.removeAttribute('data-text'); else doc.setAttribute('data-text', z); var t = S.d.set.theme; if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t); }

  /* ---------- home ---------- */
  function done(list) { return list.filter(function (c) { return S.d.best[c.id]; }).length; }
  function home() {
    function card(id, t, d, n) { return h('button', { type: 'button', class: 'card big', 'data-go': id, onclick: function () { go(id); } }, h('span', { class: 't' }, h('span', { class: 'n' }, t), h('span', { class: 'b' }, d)), n ? h('span', { class: 'cnt' }, n) : null); }
    view('home', [h('a', { class: 'site', href: '/rungout/' }, '‹ BLAN Services'), h('div', { class: 'top' }, h('h1', null, 'Rung', h('b', null, 'Out')), btn('New to ladder logic?', function () { go('learn'); }, 'link')), left(),
      h('button', { type: 'button', class: 'finder', 'data-go': 'mystery', onclick: function () { go('mystery'); } }, h('strong', null, 'Mystery fault'), h('span', null, 'The cell is down. It could be the logic. It could be a wire.'), S.d.myst.n ? h('span', null, 'You fixed it. Best score ' + S.d.myst.best + '.') : null),
      h('div', { class: 'sect' }, h('h3', null, 'Work orders'), card('logic', 'Fix the logic', 'The machine is fine. Something in the ladder is not.', done(RO.LOGIC) + '/' + RO.LOGIC.length), card('hw', 'Fix the wiring', 'The logic is fine. Find the bad part with a meter, 12 to 120 volts.', done(RO.HW) + '/' + RO.HW.length)),
      h('div', { class: 'sect' }, h('h3', null, 'Your bench'), card('library', 'Element library', 'All ' + Object.keys(RO.INS).length + ' instructions, each one explained with a live rung.'), card('buddy', 'Fix one from a buddy', 'Somebody broke a program and sent it to you? Open it here.')),
      moreInApp(), foot()]);
  }
  function left() { var J = S.d.job, c = J && find(J.id); return c ? goOn(c.title, 'do/' + c.id) : keptMystery() ? goOn('mystery fault', 'mystery') : null; }
  function moreInApp() { return h('p', { class: 'tip' }, 'This is the free part of RungOut. The app has 16 logic and 19 wiring work orders, 12 service calls for people who already work on machines, dozens of mystery faults, a bench to build your own programs, and faults you can plant for a buddy. It’s coming to the App Store and Google Play.'); }
  function foot() { var l = h('span', null); ['terms', 'privacy', 'contact'].forEach(function (k, i) { if (i) l.appendChild(document.createTextNode(' · ')); l.appendChild(h('button', { type: 'button', 'data-blan-legal': k }, ['Terms of Use', 'Privacy Policy', 'Contact'][i])); }); return h('footer', { class: 'legal' }, l, h('span', null, PUBL)); }

  /* ---------- lists of work orders ---------- */
  function row(c) { var b = S.d.best[c.id]; return h('button', { type: 'button', class: 'card job', 'data-case': c.id, onclick: function () { go('do/' + c.id); } }, h('span', { class: 't' }, h('span', { class: 'n' }, c.title), h('span', { class: 'b' }, c.op)), b ? h('span', { class: 'cnt' }, h('span', { class: 'mini', 'aria-label': b.stars + ' of 3 stars' }, '★★★'.slice(0, b.stars)), ' ' + b.score) : null); }
  function logicList() { view('home', head('Fix the logic', 'Each one is a small program with one mistake in it. Every wire and device is good.').concat(h('div', { class: 'sect' }, RO.LOGIC.map(row)), moreInApp())); }
  function hwList() { view('home', head('Fix the wiring', 'Put the meter on it, find the bad part, shut it off and change it.').concat(Object.keys(RO.CIRCUITS).map(function (k) { var s = RO.CIRCUITS[k]; return h('div', { class: 'sect' }, h('h3', null, s.title + ', ' + s.sys), RO.HW.filter(function (c) { return c.spec === k; }).map(row)); }), moreInApp())); }
  function find(id) { return RO.LOGIC.concat(RO.HW).filter(function (c) { return c.id === id; })[0]; }

  /* ---------- the four kinds of job ---------- */
  function cellCheck(b) { var w = new RO.Wiring(Object.assign({}, b.wiring.x.faults)), r = new RO.Rig(b.prog, w); w.x.blown = Object.assign({}, b.wiring.x.blown); return RO.CELL.check(r); }
  function jobFor(c, more) {
    var o = c.kind === 'hw' ? { mode: 'hw', title: c.title, sub: RO.CIRCUITS[c.spec].title + ', ' + RO.CIRCUITS[c.spec].sys, op: c.op, should: RO.CIRCUITS[c.spec].should, hints: c.hints, found: c.found, id: c.id, spec: RO.CIRCUITS[c.spec], faults: RO.copyFaults(c.faults), par: RO.PAR.hw[c.level], check: function (b) { return RO.checkout(b.circ); } }
      : { mode: 'job', title: c.title, sub: 'Every wire and device is good.', op: c.op, should: c.should, hints: c.hints, found: c.found, id: c.id, prog: RO.logicProgram(c), par: RO.PAR.logic[c.level], check: function (b) { return c.test(new RO.Rig(b.prog)); } };
    return Object.assign(o, more);
  }
  /* One unfinished job is kept, so a reload or a phone that shut the app down does not lose it. Quitting or finishing drops it. */
  function kept(id, o) { var J = S.d.job; o.from = J && J.id === id && J.s && typeof J.s === 'object' ? J.s : null; o.keep = function (s) { if (s) S.d.job = { id: id, s: s }; else if (!S.d.job || S.d.job.id !== id) return; else S.d.job = null; S.save(); }; return o; }
  function keptMystery() { var J = S.d.job, m = J && /^m:([lw])(\d+)$/.exec(J.id); return m && (m[1] === 'w' ? RO.CELL.WIRE : RO.CELL.LOGIC)[+m[2]] ? m[1] + m[2] : ''; }
  function goOn(name, r) { var t = Math.floor(Number(S.d.job.s && S.d.job.s.j && S.d.job.s.j[0]) || 0); return h('button', { type: 'button', class: 'card big', 'data-do': 'goon', onclick: function () { go(r); } }, h('span', { class: 't' }, h('span', { class: 'n' }, 'Keep going: ' + name), h('span', { class: 'b' }, 'You were in the middle of this one. ' + UI.clock(t) + ' on the clock.'))); }
  function startCase(c) {
    var L = c.kind === 'hw' ? RO.HW : RO.LOGIC, nx = L[L.indexOf(c) + 1]; openBench(kept(c.id, jobFor(c, { exit: function () { swap(c.kind === 'hw' ? 'hw' : 'logic'); }, again: function () { startCase(c); }, next: nx ? function () { swap('do/' + nx.id); } : null })));
  }
  function where(faults) { for (var k in faults) { var R = RO.CELL.CIRCUIT.rows, id = k, i; if (k.slice(0, 2) === 'W:') id = k.slice(2).split('>').filter(function (n) { return /\.\d$/.test(n); })[0].split('.')[0]; for (i = 0; i < R.length; i++) if (JSON.stringify(R[i].e).indexOf('"' + id + '"') >= 0 && !(id === 'FU2' && faults.M1)) return R[i].page; } return 'Power'; }
  function cellJob(kind, f, more) {
    var wire = kind === 'wire', prog = wire ? RO.CELL.program() : RO.CELL.breakLogic(f), faults = wire ? RO.copyFaults(f.faults) : {}, op = RO.CELL.check(new RO.Rig(prog, new RO.Wiring(RO.copyFaults(faults)))), rung = wire ? '' : RO.diffHint(RO.CELL.program(), prog);
    return Object.assign({ mode: 'job', sub: 'Whole cell. Nobody knows if it is the logic or the wiring.', op: op, should: RO.CELL.should, found: f.found, prog: prog, faults: faults, par: RO.PAR.cell, check: cellCheck, hints: ['Compare the two sides. If the program has an output on and nothing happens, go to the wiring. If the device is made and the program does not see it, go to the wiring. If the inputs are right and the output never comes on, it is the logic.', wire ? 'The logic is good. It is in the wiring.' : 'The wiring is good. It is in the logic.', wire ? 'Look at the ' + where(faults) + ' page of the wiring.' + (f.how ? ' ' + f.how : '') : rung] }, more);
  }
  function mystery() {
    openBench(kept('m:w0', cellJob('wire', RO.CELL.WIRE[0], { title: 'Mystery fault', what: 'mystery fault', exitLabel: 'Home', exit: function () { swap('home'); }, next: null, again: mystery, won: function (r) { var M = S.d.myst; M.n++; if (r.score > M.best) M.best = r.score; S.save(); } })));
  }
  RO.copyFaults = function (f) { return JSON.parse(JSON.stringify(f)); };
  /* First place two programs differ, as a hint. */
  RO.diffHint = function (good, bad) {
    var i, n = Math.max(good.rungs.length, bad.rungs.length); if (good.rungs.length !== bad.rungs.length) return 'Look at how many rungs there are. ' + (bad.rungs.length < good.rungs.length ? 'One or more are missing.' : 'There is at least one that does not belong.');
    for (i = 0; i < n; i++) if (RO.rungText(good.rungs[i].e) !== RO.rungText(bad.rungs[i].e)) return 'Look hard at rung ' + i + '.';
    for (i = 0; i < good.tags.length; i++) { var t = good.tags[i], b = bad.tags.filter(function (x) { return x.n === t.n; })[0]; if (b && b.v !== t.v) return 'Every rung is right. Look at the numbers inside ' + t.n + '.'; } return 'Compare each rung with its comment.';
  };
  RO.diffFound = function (good, bad) {
    var i, a = []; if (good.rungs.length !== bad.rungs.length) return 'The good program has ' + good.rungs.length + ' rungs. The broken one had ' + bad.rungs.length + '.';
    for (i = 0; i < good.rungs.length; i++) { var g = RO.rungText(good.rungs[i].e), b = RO.rungText(bad.rungs[i].e); if (g !== b) a.push('Rung ' + i + ' was ' + b + ' and should be ' + g + '.'); }
    good.tags.forEach(function (t) { var b = bad.tags.filter(function (x) { return x.n === t.n; })[0]; if (b && b.v !== t.v) a.push(t.n + ' was set to ' + b.v + ' and should be ' + t.v + '.'); }); return a.slice(0, 4).join(' ') || 'Your buddy hid it well.';
  };

  /* ---------- buddy ---------- */
  function buddy() {
    var i = h('textarea', { rows: 3, id: 'codein', placeholder: 'Paste the code here', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Code from a buddy' }), msg = h('p', { class: 'err', role: 'alert' });
    function got(t) { var r; try { r = RO.readShare(t); } catch (e) { msg.textContent = e.message; return; } msg.textContent = ''; receive(r); }
    view('buddy', [h('h2', null, 'Fix one from a buddy'), h('p', null, 'In the RungOut app, somebody can break a program by hand and send it to you as a long code or a file. Open it here and find what they did.'),
      h('div', { class: 'sect' }, i, msg, h('div', { class: 'row' }, btn('Open it', function () { got(i.value); }, 'go', { 'data-do': 'open' }), h('label', { class: 'filebtn' }, 'Open a file', h('input', { type: 'file', 'data-do': 'openfile', accept: '.txt,text/plain', onchange: function (e) { var f = e.target.files[0]; if (f) RO.Buddy.readFile(f, got); e.target.value = ''; } })))),
      h('p', { class: 'muted' }, 'It is read on this device and not sent anywhere. Most short codes, the ones like RUNG-XXXXX, point to a fault that is only in the app. Scanning a QR picture is in the app too.')]);
  }
  function receive(r) {
    if (r.kind === 'program') { UI.sheet(r.title, [r.note ? h('blockquote', null, r.note) : null, h('p', null, 'This is a working program, not a fault to find. It opens on the bench in the RungOut app.')]); return; }
    var again = function () { receive(r); }, more = { over: 1, title: 'From a buddy', what: 'one from your buddy', exitLabel: 'Back to Buddy', exit: function () { swap('buddy'); }, again: again, next: null };
    if (r.kind === 'fault') { openBench(r.list < 2 ? cellJob(r.list ? 'wire' : 'logic', r.item, more) : jobFor(r.item, more)); return; }
    openBench(Object.assign({ mode: 'job', sub: r.title + '. Every wire and device is good.', op: r.note || 'It worked yesterday. It does not work right now.', should: ['Whatever it did before your buddy got to it. Read the rung comments.', 'The checkout runs the good program and yours side by side with the same buttons and parts.'], found: RO.diffFound(r.program, r.broken), prog: r.broken, par: RO.PAR.logic[3], check: function (b) { return RO.compare(r.program, b.prog); }, hints: ['Every wire and device is good, so it is in the ladder or in a timer or counter setting.', RO.diffHint(r.program, r.broken)] }, more));
  }

  /* ---------- library ---------- */
  function library() {
    var q = h('input', { type: 'search', class: 'search', placeholder: 'Search the instructions', 'aria-label': 'Search the instructions', autocomplete: 'off' }), box = h('div', { class: 'sect' });
    function paint() { var t = q.value.trim(), n = 0, hit = RO.findIns(t); UI.clear(box); if (t && RO.isBranchWord(t)) { n++; box.appendChild(h('h3', null, 'Branch')); box.appendChild(h('p', { 'data-branch': '1' }, RO.BRANCH_PLAIN + ' It is not an instruction. You add one from the + on a rung in Create.')); } RO.CATS.forEach(function (c) { var L = hit.filter(function (k) { return RO.INS[k].cat === c; }); if (!L.length) return; n += L.length; box.appendChild(h('h3', null, c)); L.forEach(function (k) { box.appendChild(h('button', { type: 'button', class: 'card lib', 'data-ins': k, onclick: function () { go('lib/' + k); } }, RO.symbol(k), h('span', { class: 't' }, h('span', { class: 'n' }, k + ' ', h('small', null, RO.INS[k].name)), h('span', { class: 'b' }, RO.INS[k].plain)))); }); }); if (!n) box.appendChild(h('p', { class: 'muted' }, 'Nothing matches that.')); }
    UI.search(q, paint); paint(); view('library', [h('h2', null, 'Element library'), h('p', { class: 'muted' }, 'Everything you can put on a rung. Tap one to see it work.'), q, box]);
  }
  var demo = null;
  function lib(op) {
    var d = RO.INS[op]; if (!d) { go('library'); return; } var p = RO.libraryProgram(op), rig = new RO.Rig(p), c = rig.c, ex = d.ex, ops = Object.keys(RO.INS), at = ops.indexOf(op), motion = d.cat === 'Motion', sc = motion ? new RO.Scene({ rig: function () { return rig; }, note: function (t) { UI.toast(t); } }) : null;
    var v = new RO.LadderView({ ctl: c, names: 'code', flow: 1, width: Math.min(584, (main.clientWidth || 390) - 56), tap: function () { } }); v.render(p);
    var driven = {}; p.rungs.forEach(function (r) { RO.eachIns(r.e, function (x) { if (!x.br && RO.INS[x.op].args) RO.INS[x.op].args.forEach(function (a, k) { if (a.w) driven[x.a[k]] = 1; }); }); });
    var sw = ex[0].map(function (t) { return t.split(':'); }).filter(function (t) { return t[1] === 'BOOL' && !driven[t[0]] && !RO.IO.out[t[0]]; }).map(function (t) { return btn(t[0], function (e) { c.put(t[0], c.val(t[0]) ? 0 : 1); e.currentTarget.setAttribute('aria-pressed', String(!!c.val(t[0]))); }, 'tog', { 'aria-pressed': 'false', 'data-sw': t[0] }); });
    var vals = ex[0].map(function (t) { return t.split(':'); }).filter(function (t) { return !sw.some(function (b) { return b.getAttribute('data-sw') === t[0]; }) && t[0] !== 'Mem' && t[1] !== 'MOTION'; }).map(function (t) { return { n: t[0], t: t[1], e: h('b', null, '') }; });
    view('library', [btn('‹ Library', function () { go('library'); }, 'link'), h('div', { class: 'libhead' }, RO.symbol(op), h('div', null, h('h2', null, op), h('p', { class: 'muted' }, d.name + '. ' + d.cat + '.'))), h('p', { class: 'plain' }, d.plain), h('p', null, d.what), h('p', { class: 'tip' }, d.tip),
      d.args.length ? h('div', { class: 'sect' }, h('h3', null, 'What it needs'), h('table', { class: 'tally' }, d.args.map(function (a) { return h('tr', null, h('td', null, a.n), h('td', null, ARG[a.t] || a.t)); }))) : null,
      h('div', { class: 'sect' }, h('h3', null, 'Try it'), h('p', null, ex[2]), h('div', { class: 'trybox' }, sc ? sc.el : null, h('div', { class: 'row wrapit' }, sw), v.el, vals.length ? h('div', { class: 'vals' }, vals.map(function (x) { return h('span', null, x.n + ' ', x.e); })) : null)),
      h('div', { class: 'row' }, btn('‹ ' + ops[(at + ops.length - 1) % ops.length], function () { go('lib/' + ops[(at + ops.length - 1) % ops.length]); }), btn(ops[(at + 1) % ops.length] + ' ›', function () { go('lib/' + ops[(at + 1) % ops.length]); }))]);
    demo = { rig: rig, tick: function (ms) { rig.run(ms); v.update(); if (sc) sc.paint(); vals.forEach(function (x) { var t = c.val(x.n), o = c.obj(x.n); x.e.textContent = x.t === 'BOOL' ? (t ? 'on' : 'off') : o && 'ACC' in o ? o.ACC + ' of ' + o.PRE : UI.num(t); }); } }; demo.tick(20);
  }
  var ARG = { bool: 'A bit, on or off', num: 'A number or a number tag', TIMER: 'A timer', COUNTER: 'A counter', res: 'A timer or a counter', MOTION: 'A motion control tag', AXIS: 'The servo axis' };
  var last = null; function frame(t) { root.requestAnimationFrame(frame); if (demo && !document.hidden) { var dt = last == null ? 0 : Math.min(100, t - last); if (dt >= 10) { demo.tick(Math.floor(dt / 10) * 10); last = t; } else if (last == null) last = t; } else last = t; }

  /* ---------- learn ---------- */
  function learn() {
    function ex(tags, r, sw) { var p = RO.program(RO.ioTags().concat(tags), r.map(function (x) { return ['', x]; })), rig = new RO.Rig(p), v = new RO.LadderView({ ctl: rig.c, names: 'code', flow: 1, width: Math.min(584, (main.clientWidth || 390) - 56), tap: function () { } }); v.render(p); list.push([rig, v]); return h('div', { class: 'trybox' }, h('div', { class: 'row wrapit' }, sw.map(function (n) { return btn(n, function (e) { rig.c.put(n, rig.c.val(n) ? 0 : 1); e.currentTarget.setAttribute('aria-pressed', String(!!rig.c.val(n))); }, 'tog', { 'aria-pressed': 'false', 'data-sw': n }); })), v.el); }
    var list = [], kids = head('New to ladder logic?', 'Five minutes and you can read a rung.').concat([
      h('div', { class: 'sect' }, h('h3', null, 'A rung is a question'), h('p', null, 'Ladder logic looks like an old relay drawing. Each rung asks a question on the left and does something on the right. If there is a path of true things from the left rail to the right, the output turns on.'), ex(['Door_Shut:BOOL', 'Switch:BOOL'], ['XIC(Door_Shut)XIC(Switch)OTE(LT_Green)'], ['Door_Shut', 'Switch'])),
      h('div', { class: 'sect' }, h('h3', null, 'On and off contacts'), h('p', null, 'The plain contact, XIC, is true when its bit is on. The one with a slash, XIO, is true when its bit is off. They look at a bit. They do not care what kind of switch is out on the machine.'), ex(['Switch:BOOL'], ['XIC(Switch)OTE(LT_Green)', 'XIO(Switch)OTE(LT_Red)'], ['Switch'])),
      h('div', { class: 'sect' }, h('h3', null, 'Side by side means OR'), h('p', null, 'Contacts in a row all have to be true. Contacts stacked in a branch only need one of them.'), ex(['A:BOOL', 'B:BOOL'], ['[XIC(A),XIC(B)]OTE(LT_Blue)'], ['A', 'B'])),
      h('div', { class: 'sect' }, h('h3', null, 'Holding itself in'), h('p', null, 'Turn OK_To_Run on first. Then turn Go on and off again. The motor keeps running because its own bit takes over in the branch. That is a seal-in, and it is in nearly every machine you will work on. Turn OK_To_Run off and it drops out.'), ex(['OK_To_Run:BOOL', 'Go:BOOL', 'Motor:BOOL'], ['XIC(OK_To_Run)[XIC(Go),XIC(Motor)]OTE(Motor)'], ['OK_To_Run', 'Go'])),
      h('div', { class: 'sect' }, h('h3', null, 'The scan'), h('p', null, 'The controller reads all the inputs, works the rungs from top to bottom, then writes all the outputs. Then it does it again, about a hundred times a second here. That is why the last rung to write a bit wins. Many newer controllers read and write their points on a clock of their own, so there an input can change partway through a scan. Slow motion on the ladder screen shows it one rung at a time.')),
      h('div', { class: 'sect' }, h('h3', null, 'A stop button is backward on purpose'), h('p', null, 'Stop buttons and E-stops are wired closed, so their bits are on when nobody is pushing them. If a wire falls off, the machine stops. A bit that is off can mean somebody is on the button or the wire is broken. A real E-stop also takes the power away with wiring. It never counts on the program alone.'), h('p', null, 'On the trainer, tap the E-stop to push it in and tap it again to reset it. Resetting it does not start anything. You still have to tap Start.')),
      h('div', { class: 'row' }, btn('Try the first work order', function () { go('do/seal'); }, 'go'))]);
    view('home', kids); demo = { rig: list[0][0], list: list, tick: function (ms) { list.forEach(function (x) { x[0].run(ms); x[1].update(); }); } }; demo.tick(20);
  }

  /* ---------- more ---------- */
  function more() {
    function opt(label, key, vals) { return h('div', { class: 'opt' }, h('span', null, label), h('div', { class: 'row tight' }, vals.map(function (v) { return btn(v[1], function () { S.d.set[key] = v[0]; S.save(); theme(); more(); }, 'chip', { 'aria-pressed': String(S.d.set[key] === v[0]), 'data-set': key + '-' + v[0] }); }))); }
    view('more', [h('h2', null, 'More'), h('div', { class: 'sect' }, h('h3', null, 'Settings'), opt('Instruction names', 'names', [['code', 'Short codes'], ['plain', 'Plain words']]), opt('Green power flow', 'flow', [[1, 'On'], [0, 'Off']]), opt('Colors', 'theme', [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]), opt('Text size', 'text', [['std', 'Standard'], ['large', 'Large'], ['xl', 'Extra large']])),
      h('div', { class: 'sect' }, h('h3', null, 'Help'), h('div', { class: 'row' }, btn('New to ladder logic?', function () { go('learn'); }))), h('div', { class: 'sect' }, h('h3', null, 'Before you work on the real thing'), h('p', { class: 'safe' }, RO.SAFE)),
      h('div', { class: 'sect' }, h('h3', null, 'About'), h('p', { class: 'muted' }, 'RungOut ' + VERSION + ', the free website version. Your scores and settings stay in this browser. The controller, the machine and the wiring are made up for training and behave like common ones. It is not made by, tied to or approved by any controller maker.'), h('div', { class: 'row' }, btn('Open source notices', function () { UI.sheet('Open source notices', [h('p', null, 'RungOut includes lz-string by pieroxy.'), h('iframe', { src: 'notices.html', title: 'The licences', class: 'notices' })]); }), btn('Erase my progress', function () { UI.ask('Erase everything?', 'Your RungOut scores and settings in this browser are gone for good.', 'Erase it', function () { S.erase(); theme(); more(); UI.toast('Erased.'); }); }, '', { 'data-do': 'erase' }))), foot()]);
  }

  /* ---------- routing ---------- */
  var mine = 0, at = '';
  /* A page that has been shown gets a mark in the history. The phone's Back lands on a marked one, an address somebody typed or tapped does not. */
  function mark() { try { if (!root.history.state) root.history.replaceState({ seen: 1 }, ''); } catch (e) { /* a page inside a page may not allow it */ } }
  function route() {
    at = root.location.hash || '#home'; mark();
    var r = (root.location.hash || '#home').slice(1).split('/'); demo = null; last = null; if (S.d.terms !== TERMS_VERSION) return;
    if (r[0] === 'logic') logicList(); else if (r[0] === 'hw') hwList(); else if (r[0] === 'do' && find(r[1])) startCase(find(r[1])); else if (r[0] === 'mystery') mystery(); else if (r[0] === 'buddy') buddy(); else if (r[0] === 'library') library(); else if (r[0] === 'lib') lib(r[1]); else if (r[0] === 'learn') learn(); else if (r[0] === 'more') more(); else home();
  }
  function gate() { var need = S.d.terms !== TERMS_VERSION; $('gate').classList.toggle('on', need); $('app').inert = need; }
  $('agree').onclick = function () { S.d.terms = TERMS_VERSION; S.save(); gate(); route(); };
  Array.prototype.forEach.call(document.querySelectorAll('nav.tabs button'), function (b) { b.onclick = function () { go(b.getAttribute('data-go')); }; });
  /* The phone's own Back: close a sheet first, and ask before leaving a job or a build that is not finished. After a yes it lands where it was headed,
     except that Back out of something a buddy sent goes to Buddy, which is the page underneath it. */
  root.addEventListener('hashchange', function () {
    var ok = mine; mine = 0; var back = false, to = (root.location.hash || '#home').slice(1), sheet = UI.sheetOpen(); try { back = !!root.history.state; } catch (e) { /* a page inside a page may not allow it */ }
    if (!ok && ((back && sheet) || (bench && (bench.guard() || (back && bench.o.over))))) {
      try { root.history.pushState({ seen: 1 }, '', at); } catch (e) { /* a page inside a page may not allow it */ }
      if (back && sheet) UI.leaveSheet(); else bench.leave(back && bench.o.over ? null : function () { swap(to); }); return;
    }
    route();
  }); document.addEventListener('visibilitychange', function () { if (bench) { bench.lastT = null; if (document.visibilityState === 'hidden') bench.stow(); } last = null; });
  root.addEventListener('pagehide', function () { if (bench) bench.stow(); });
  var rw = root.innerWidth; root.addEventListener('resize', function () { if (Math.abs(root.innerWidth - rw) < 24) return; rw = root.innerWidth; if (bench && (bench.cur === 'ladder' || bench.cur === 'circuit')) { var b = bench, redo = function () { if (b.dead) return; b.keep(function () { b.tab(b.cur); }); }; if (UI.sheetOpen()) UI.afterSheet(redo); else redo(); } });
  RO.app = { route: route, go: go, receive: receive, demo: function () { return demo; }, bench: function () { return bench; } };
  theme(); gate(); route(); if (root.requestAnimationFrame) root.requestAnimationFrame(frame);
})(window);
