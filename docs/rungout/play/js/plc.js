/* RungOut: the controller. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   One program, one routine, scanned top to bottom, left to right. No page code here, so the tests can run it.
   A program is { tags: [{ n, t, v, d }], rungs: [{ c, e }] }. A rung's e is a list of
   instructions { op, a: [operands] } and branches { br: [leg, leg, ...] }. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {};
  var NAME = /^[A-Za-z_][A-Za-z0-9_]{0,23}$/;
  var REF = /^([A-Za-z_][A-Za-z0-9_]{0,23})(?:\.([A-Za-z]{2,8}|[0-9]{1,2}))?$/;
  var NUM = /^-?\d{1,10}(\.\d{1,6})?$/;
  var LIMITS = { rungs: 60, tags: 120, perRung: 40, legs: 8, depth: 4, comment: 240, desc: 80 };

  /* Members of the structured tag types. w: logic may write it. */
  var TYPES = {
    BOOL: null, DINT: null, REAL: null,
    TIMER: { PRE: 'n', ACC: 'n', EN: 'b', TT: 'b', DN: 'b' },
    COUNTER: { PRE: 'n', ACC: 'n', CU: 'b', CD: 'b', DN: 'b', OV: 'b', UN: 'b' },
    MOTION: { EN: 'b', DN: 'b', ER: 'b', IP: 'b', PC: 'b' },
    AXIS: { Position: 'r', On: 'b', Homed: 'b', Moving: 'b', Faulted: 'b' }
  };
  function fresh(t, v) {
    if (t === 'BOOL') return v ? 1 : 0;
    if (t === 'DINT') return wrap(Number(v) || 0);
    if (t === 'REAL') return one(Number(v) || 0);
    var o = {}, k; for (k in TYPES[t]) o[k] = 0;
    if ((t === 'TIMER' || t === 'COUNTER') && v != null) o.PRE = wrap(Number(v) || 0);
    return o;
  }
  function wrap(x) { return x | 0; }
  /* A number with decimals is held in 32 bits, about seven digits. */
  var one = Math.fround;
  /* A real number going into a whole-number tag rounds to the nearest, and an exact half goes to the even one. */
  function toInt(x) {
    if (x !== x) return 0; if (x === Infinity) return 2147483647; if (x === -Infinity) return -2147483648;
    var f = Math.floor(x), d = x - f;
    if (d > 0.5 || (d === 0.5 && f % 2 !== 0)) f += 1;
    return f | 0;
  }

  /* ---------- rung text: XIC(PB_Stop)[XIC(PB_Start),XIC(Run)]OTE(Run) ---------- */
  function parseRung(text) {
    var s = String(text).replace(/\s+/g, ''), i = 0, n = 0;
    if (s.length > 2400) throw new Error('That rung is too long');
    function list(depth, end) {
      var out = [];
      while (i < s.length && end.indexOf(s[i]) < 0) {
        if (++n > LIMITS.perRung * 2) throw new Error('Too many instructions on one rung');
        if (s[i] === '[') {
          if (depth >= LIMITS.depth) throw new Error('Branches are nested too deep');
          i++; var legs = [];
          for (;;) {
            legs.push(list(depth + 1, ',]'));
            if (legs.length > LIMITS.legs) throw new Error('Too many legs on one branch');
            if (i >= s.length) throw new Error('A branch is not closed');
            if (s[i++] === ']') break;
          }
          if (legs.length < 2) throw new Error('A branch needs two legs');
          out.push({ br: legs });
        } else {
          var m = /^([A-Z]{3,4})\(([^()\[\]]*)\)/.exec(s.slice(i, i + 160));
          if (!m) throw new Error('Cannot read the rung at "' + s.slice(i, i + 12) + '"');
          var def = RO.INS && RO.INS[m[1]];
          if (!def) throw new Error('Unknown instruction ' + m[1]);
          var a = def.args.length ? m[2].split(',') : [];
          if (a.length !== def.args.length || (!def.args.length && m[2])) throw new Error(m[1] + (def.args.length === 1 ? /^(TIMER|COUNTER)$/.test(def.args[0].t) ? ' takes only its tag in the brackets. The preset is set on the tag' : ' takes one tag in the brackets' : ' needs ' + def.args.length + ' things in the brackets'));
          a.forEach(function (x) { if (x !== '?' && !REF.test(x) && !NUM.test(x)) throw new Error('Bad operand "' + x.slice(0, 24) + '"'); });
          out.push({ op: m[1], a: a }); i += m[0].length;
        }
      }
      return out;
    }
    var e = list(0, '');
    if (i < s.length) throw new Error('Unexpected "' + s[i] + '"');
    return e;
  }
  function rungText(e) {
    return e.map(function (x) { return x.br ? '[' + x.br.map(rungText).join(',') + ']' : x.op + '(' + x.a.join(',') + ')'; }).join('');
  }
  function each(list, fn, path) {
    list.forEach(function (x, i) { if (x.br) { fn(x, list, i); x.br.forEach(function (l) { each(l, fn); }); } else fn(x, list, i); });
  }

  /* Build a program from short rows. tags: 'Name:TYPE:value:description'. rungs: [comment, text]. */
  function program(tags, rungs) {
    return {
      tags: tags.map(function (t) { if (typeof t !== 'string') return Object.assign({}, t); var p = t.split(':'); return { n: p[0], t: p[1], v: p[2] ? Number(p[2]) : 0, d: p.slice(3).join(':') }; }),
      rungs: rungs.map(function (r) { return { c: r[0], e: parseRung(r[1]) }; })
    };
  }
  function pack(p) {
    return { tags: p.tags.map(function (t) { return [t.n, t.t, t.v || 0, t.d || '']; }), rungs: p.rungs.map(function (r) { return [r.c || '', rungText(r.e)]; }) };
  }
  /* Read a packed program from anywhere, including a stranger's code or file. Throws on anything odd. */
  function unpack(o) {
    if (!o || typeof o !== 'object' || !Array.isArray(o.tags) || !Array.isArray(o.rungs)) throw new Error('That is not a RungOut program');
    if (o.tags.length > LIMITS.tags) throw new Error('Too many tags');
    if (o.rungs.length > LIMITS.rungs) throw new Error('Too many rungs');
    var seen = {};
    var tags = o.tags.map(function (r) {
      if (!Array.isArray(r) || typeof r[0] !== 'string' || !NAME.test(r[0])) throw new Error('Bad tag name');
      if (!Object.prototype.hasOwnProperty.call(TYPES, r[1])) throw new Error('Bad tag type');
      var k = r[0].toLowerCase(); if (seen['$' + k]) throw new Error('Two tags are named ' + r[0]); seen['$' + k] = 1;
      var v = Number(r[2]); if (!isFinite(v)) throw new Error('Bad tag value');
      return { n: r[0], t: r[1], v: r[1] === 'REAL' ? v : wrap(v), d: clean(r[3], LIMITS.desc) };
    });
    var rungs = o.rungs.map(function (r) {
      if (!Array.isArray(r) || typeof r[1] !== 'string') throw new Error('Bad rung');
      return { c: clean(r[0], LIMITS.comment), e: parseRung(r[1]) };
    });
    return { tags: tags, rungs: rungs };
  }
  function clean(s, n) { return typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g, ' ').slice(0, n) : ''; }
  function clone(p) { return unpack(JSON.parse(JSON.stringify(pack(p)))); }

  /* ---------- controller ---------- */
  function Controller(prog, io, opts) {
    this.io = io || null; this.opts = opts || {};
    this.force = Object.create(null); this.forcing = true;
    this.load(prog);
  }
  Controller.prototype = {
    load: function (prog, keep) {
      var old = keep ? this.tags : null, self = this, start = {}, busy = {};
      if (old) {
        this.prog.tags.forEach(function (t) { start[t.n] = t.v || 0; });
        /* a motion instruction that is still on the program remembers that it has already fired */
        this.prog.rungs.forEach(function (r) { each(r.e, function (x) { if (!x.br && x._s != null) busy[x.op + x.a[1]] = x; }); });
        prog.rungs.forEach(function (r) { each(r.e, function (x) { var b = !x.br && busy[x.op + x.a[1]]; if (b && x._s == null) { x._s = b._s; x._c = b._c; } }); });
      }
      this.prog = prog; this.tags = Object.create(null); this.refs = Object.create(null);
      prog.tags.forEach(function (t) {
        var was = old && old[t.n];
        self.tags[t.n] = was && was.t === t.t ? was : { t: t.t, v: fresh(t.t, t.v) };
        /* a preset that the edit did not touch keeps whatever the program has moved into it */
        if (was && was.t === t.t && (t.t === 'TIMER' || t.t === 'COUNTER') && (t.v || 0) !== start[t.n]) was.v.PRE = wrap(t.v || 0);
      });
      if (!keep) { this.scans = 0; this.now = 0; this.prescan(); }
      this.fault = null; this.mode = this.mode || 'run';
    },
    prescan: function () {
      var self = this; this.fault = null;
      this.prog.rungs.forEach(function (r) { each(r.e, function (x) { if (x.br) return; delete x._s; var d = RO.INS[x.op]; if (d.prescan) { try { d.prescan(self, x); } catch (er) { /* a "?" operand: verify reports it */ } } }); });
    },
    setMode: function (m) { if (m === this.mode) return; this.mode = m; if (m === 'run') this.prescan(); else this.writeOut(true); },
    ref: function (s) {
      var c = this.refs[s]; if (c) return c;
      if (NUM.test(s)) { var dec = s.indexOf('.') >= 0, k = dec ? one(Number(s)) : wrap(Number(s)); return this.refs[s] = { k: 'n', num: 1, real: dec, get: function () { return k; }, set: function () { } }; }
      var m = REF.exec(s), tag = m && this.tags[m[1]]; if (!tag) return null;
      var mem = m[2], r = null;
      if (!mem) {
        if (tag.t === 'BOOL') r = { k: 'b', get: function () { return tag.v; }, set: function (v) { tag.v = v ? 1 : 0; } };
        else if (tag.t === 'DINT') r = { k: 'n', get: function () { return tag.v; }, set: function (v) { tag.v = toInt(v); } };
        else if (tag.t === 'REAL') r = { k: 'n', real: 1, get: function () { return tag.v; }, set: function (v) { tag.v = one(v); } };
        else r = { k: tag.t, obj: tag.v };
      } else if (tag.t === 'DINT' && /^\d+$/.test(mem) && +mem < 32) {
        var b = +mem; r = { k: 'b', get: function () { return (tag.v >> b) & 1; }, set: function (v) { tag.v = v ? tag.v | (1 << b) : tag.v & ~(1 << b); } };
      } else if (TYPES[tag.t] && Object.prototype.hasOwnProperty.call(TYPES[tag.t], mem)) {
        var o = tag.v, kind = TYPES[tag.t][mem], ro = tag.t === 'AXIS';
        r = { k: kind === 'b' ? 'b' : 'n', real: kind === 'r', ro: ro, get: kind === 'r' ? function () { return one(o[mem]); } : function () { return o[mem]; }, set: function (v) { if (!ro) o[mem] = kind === 'b' ? (v ? 1 : 0) : toInt(v); } };
      }
      if (r) this.refs[s] = r;
      return r;
    },
    val: function (s) { var r = this.ref(s); return r && r.get ? r.get() : 0; },
    put: function (s, v) { var r = this.ref(s); if (r && r.set) r.set(v); },
    obj: function (s) { var r = this.ref(s); return r && r.obj; },

    /* A scan in three parts, so slow motion can stop between them. */
    beginScan: function (dt) {
      this.dt = dt; this.now += dt;
      var inp = this.io ? this.io.readInputs() : {}, k, t;
      for (k in inp) { t = this.tags[k]; if (t && t.t === 'BOOL') t.v = this.forcing && k in this.force ? this.force[k] : inp[k] ? 1 : 0; }
      if (this.io && this.io.axis) for (k in this.tags) if (this.tags[k].t === 'AXIS') this.io.axis.mirror(this.tags[k].v);
    },
    execRung: function (i) {
      if (this.fault) return;
      var r = this.prog.rungs[i]; r._t = 1;
      try { this.run(r.e, 1); } catch (er) {
        if (er && er.major) this.fault = { rung: i, why: er.major }; else throw er;
      }
    },
    run: function (list, st) {
      for (var i = 0; i < list.length; i++) {
        var x = list[i], inn = st;
        if (x.br) { st = 0; for (var j = 0; j < x.br.length; j++) if (this.run(x.br[j], inn)) st = 1; } else st = RO.INS[x.op].exec(this, x, inn) ? 1 : 0;
        x._i = inn; x._o = st;
      }
      return st;
    },
    endScan: function () { this.scans++; if (this.fault) this.mode = 'faulted'; this.writeOut(this.mode !== 'run'); },
    writeOut: function (off) {
      if (!this.io) return; var o = {}, self = this;
      this.io.outputs.forEach(function (k) {
        var t = self.tags[k], v = off || !t ? 0 : t.v;
        if (!off && self.forcing && k in self.force) v = self.force[k];
        o[k] = v;
      });
      this.io.writeOutputs(o);
    },
    scan: function (dt) {
      if (this.mode !== 'run') return;
      this.beginScan(dt);
      for (var i = 0; i < this.prog.rungs.length && !this.fault; i++) this.execRung(i);
      this.endScan();
    }
  };

  /* ---------- verify ---------- */
  function isOut(op) { return RO.INS[op].kind === 'out'; }
  function endsInOutput(list) {
    if (!list.length) return false;
    var x = list[list.length - 1];
    return x.br ? x.br.every(endsInOutput) : isOut(x.op);
  }
  /* A timer tag belongs to one timer instruction. A counter can have one count up and one count down, which is how things going in and out are counted. */
  var OWNS = { TON: 'timer', TOF: 'timer', RTO: 'timer', CTU: 'count up', CTD: 'count down' };
  function shared(u) {
    var at = u.at.filter(function (r, i) { return u.at.indexOf(r) === i; }), where = at.length === 1 ? 'more than once on rung ' + at[0] : 'on rungs ' + at.slice(0, -1).join(', ') + ' and ' + at[at.length - 1];
    return u.op === 'timer' ? u.n + ' is used ' + where + '. Each timer needs its own tag, or they throw off each other\'s time.' : u.n + ' has a ' + u.op + ' ' + where + '. Each ' + u.op + ' needs its own counter, or the count will be wrong.';
  }
  /* Rungs where another instruction of the same kind already owns this timer or counter. */
  function owners(p, n, it) { var out = []; p.rungs.forEach(function (r, i) { each(r.e, function (x) { if (!x.br && x !== it && OWNS[x.op] && OWNS[x.op] === OWNS[it.op] && x.a[0] === n && out.indexOf(i) < 0) out.push(i); }); }); return out; }
  var MOST = 2147483647;
  /* What is wrong with a number for a tag of this type, or nothing. Times are typed in milliseconds, and people type 2.5 for two and a half seconds. */
  function tooBig(v, t) {
    if (t === 'REAL') return Math.abs(v) > 3.4028235e38 ? 'That is too big for a REAL.' : '';
    if (v % 1) return t === 'TIMER' && v > 0 ? 'Use whole milliseconds. ' + v + ' seconds is ' + Math.round(v * 1000) + '.' : 'Use a whole number here.';
    return v > MOST || v < -MOST - 1 ? 'That is too big. The most it can hold is ' + MOST + '.' : '';
  }
  /* What is wrong with a new tag name, or nothing. Real controllers turn down two underscores in a row and one at the end. */
  function badName(n) { return !NAME.test(n) ? 'Use letters, numbers and underscores. Start with a letter. 24 at most.' : /__|_$/.test(n) ? 'A name cannot end with an underscore or have two in a row.' : ''; }
  /* A number the way people type one: 3000, 3,000 and 3 000 are the same. NaN when it is not a number. */
  function readNum(t) { t = String(t).trim().replace(/\u2212/g, '-'); if (/^-?\d{1,3}(?:([, \u00a0\u202f])\d{3})(?:\1\d{3})*(?:\.\d*)?$/.test(t)) t = t.replace(/[, \u00a0\u202f]/g, ''); t = t.replace(/^\+(?=[\d.])/, ''); return /^-?(\d+\.?\d*|\.\d+)(e[+-]?\d{1,3})?$/i.test(t) ? Number(t) || 0 : NaN; }
  function zeroPreset(t) { return t === 'TIMER' ? 'With a preset of 0 this timer is done right away.' : 'With a preset of 0 this counter is done before it counts anything.'; }
  function verify(p) {
    var err = [], warn = [], ctl = new Controller(p, null), coils = {}, users = {};
    p.rungs.forEach(function (r, i) {
      if (!r.e.length) { err.push({ r: i, m: 'Rung ' + i + ' is empty.' }); return; }
      if (!endsInOutput(r.e)) err.push({ r: i, m: 'Rung ' + i + ' has to end with an output.' });
      each(r.e, function (x) {
        if (x.br) return;
        var d = RO.INS[x.op];
        d.args.forEach(function (arg, k) {
          var s = x.a[k], ref;
          if (s === '?' || s === '') { err.push({ r: i, m: 'Rung ' + i + ': ' + x.op + ' still needs its ' + arg.n.toLowerCase() + '.', x: x }); return; }
          ref = ctl.ref(s);
          if (!ref) { err.push({ r: i, m: 'Rung ' + i + ': there is no tag called ' + s + '.' }); return; }
          if (!fits(ref, arg.t)) { err.push({ r: i, m: 'Rung ' + i + ': ' + x.op + ' cannot use ' + s + ' as its ' + arg.n.toLowerCase() + '.' }); return; }
          if (ref.num && !ref.real && Math.abs(Number(s) + 0.5) > 2147483648) { err.push({ r: i, m: 'Rung ' + i + ': ' + s + ' is too big for a whole number. The most is 2147483647.' }); return; }
          if (arg.w && (ref.num || ref.ro)) err.push({ r: i, m: 'Rung ' + i + ': ' + x.op + ' cannot write to ' + s + '.' });
          else if (arg.w && RO.IO && RO.IO.in[s]) warn.push({ r: i, m: 'Rung ' + i + ': ' + s + ' is an input. The next scan overwrites what this rung writes.' });
        });
        if (OWNS[x.op] && x.a[0] !== '?') { var own = OWNS[x.op] + x.a[0]; (users[own] = users[own] || { n: x.a[0], op: OWNS[x.op], at: [] }).at.push(i); }
        if (x.op === 'OTE') { if (coils[x.a[0]] != null) warn.push({ r: i, m: x.a[0] + ' has an output on rung ' + coils[x.a[0]] + ' and on rung ' + i + '. The last one scanned wins.' }); else coils[x.a[0]] = i; }
      });
    });
    for (var u in users) if (users[u].at.length > 1) warn.push({ r: users[u].at[users[u].at.length - 1], m: shared(users[u]) });
    return { errors: err, warnings: warn };
  }
  function fits(ref, t) {
    if (t === 'bool') return ref.k === 'b';
    if (t === 'num') return ref.k === 'n';
    if (t === 'res') return ref.k === 'TIMER' || ref.k === 'COUNTER';
    return ref.k === t;
  }
  /* Every place a tag is used. */
  function crossRef(p, name) {
    var out = [];
    p.rungs.forEach(function (r, i) { each(r.e, function (x) { if (x.br) return; x.a.forEach(function (s, k) { if (s.split('.')[0] === name) out.push({ r: i, op: x.op, ref: s, w: !!RO.INS[x.op].args[k].w }); }); }); });
    return out;
  }

  Object.assign(RO, { Controller: Controller, TYPES: TYPES, LIMITS: LIMITS, NAME_RE: NAME, NUM_RE: NUM, parseRung: parseRung, rungText: rungText, eachIns: each, program: program, pack: pack, unpack: unpack, cloneProgram: clone, verify: verify, owners: owners, tooBig: tooBig, badName: badName, readNum: readNum, zeroPreset: zeroPreset, refFits: fits, crossRef: crossRef, toInt: toInt, endsInOutput: endsInOutput });
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
