/* RungOut: planting a fault for a buddy. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Everything here works with no server. A built-in fault is a short code. A player's own program is a longer code,
   small enough for a QR picture most of the time, or a file. Whatever comes in from someone else is checked and
   rebuilt from known pieces (RO.unpack). Nothing in it is ever run as code or put on the page as markup. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {};
  var AB = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  var MAX_IN = 24000, MAX_OUT = 120000, QR_MAX = 1000, MAX_INS = 900;
  function lists() { return [RO.CELL.LOGIC, RO.CELL.WIRE, RO.HW, RO.LOGIC]; }
  function sum(n) { var h = 0x2f1b ^ n; h = Math.imul(h ^ (h >>> 7), 0x9e3b) >>> 0; h = Math.imul(h ^ (h >>> 11), 0x6d2b) >>> 0; return (h ^ (h >>> 13)) & 1023; }
  /* 25 bits: list 3, position 8, salt 4, check 10. HERE: where the few faults in this copy sit in the app's lists. */
  var HERE = [[],[9],[0,6],[0,1]];
  RO.readCode = function (text) {
    var s = String(text).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/^RUNG/, '').replace(/O/g, '0').replace(/[IL]/g, '1'), n = 0;
    if (s.length !== 5) return null;
    for (var i = 0; i < 5; i++) { var v = AB.indexOf(s[i]); if (v < 0) return null; n = n * 32 + v; }
    var ck = n % 1024, body = Math.floor(n / 1024) ^ (Math.imul(ck, 37) & 32767); if (sum(body) !== ck) return null;
    var list = body >> 12, pos = (body >> 4) & 255, all = lists(); i = (HERE[list] || []).indexOf(pos); return i >= 0 ? { list: list, pos: pos, item: all[list][i] } : { away: 1 };
  };

  /* A program somebody broke by hand. It brings the good one along. */
  function full(q) {
    if (!q || !Array.isArray(q.tags)) throw new Error('That is not a RungOut program');
    var io = RO.pack({ tags: RO.ioTags(), rungs: [] }).tags; return RO.unpack({ tags: io.concat(q.tags), rungs: q.rungs });
  }
  function text(s, n) { return typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, n) : ''; }
  function unzip(t) { try { return root.LZString.decompressFromEncodedURIComponent(t); } catch (e) { return null; } }
  function whole(j) { try { return !!JSON.parse(j); } catch (e) { return false; } }
  /* Reads a short code, a long code, or the inside of a file. Returns what it is or throws a plain sentence. */
  RO.readShare = function (raw) {
    var s = String(raw == null ? '' : raw).trim(), d;
    if (!s) throw new Error('There is nothing to read yet.');
    if (s.length > MAX_IN) throw new Error('That is too big to be a RungOut program.');
    var m = /RUNGOUT1\.([A-Za-z0-9+\-$]+)/.exec(s);
    if (m) {
      var j = unzip(m[1]), tail = s.slice(m.index + 9).split(/[\s>]+/), k; /* Some mail and message apps break a long code over lines, or start each line with a mark. Put it back together a piece at a time. */
      if (!whole(j)) { for (k = 1; k < tail.length && /^[A-Za-z0-9+\-$]+$/.test(tail[k]); k++); for (var stop = Math.max(1, k - 40); !whole(j) && k > stop; k--) j = unzip(tail.slice(0, k).join('')); }
      if (!j) throw new Error('That code is damaged or only part of it was copied.'); if (j.length > MAX_OUT) throw new Error('That is too big to be a RungOut program.'); s = j; }
    else if (s[0] !== '{') { var q = /RUNG[-\s]*([0-9A-Za-z]{5})\b/i.exec(s), c = RO.readCode(q ? q[1] : s); if (!c) throw new Error('That is not a RungOut code. Check it for a typo.'); if (c.away) throw new Error('That code is good, but its fault is only in the RungOut app. Open it there.'); return { kind: 'fault', list: c.list, pos: c.pos, item: c.item }; }
    try { d = JSON.parse(s); } catch (e) { throw new Error('That code is damaged or only part of it was copied.'); }
    if (!d || typeof d !== 'object' || d.v !== 1) throw new Error('That was made by a different version of RungOut.');
    var out = { kind: 'program', title: text(d.t, 60) || 'From a buddy', note: text(d.n, 300) };
    try { out.program = full(d.p); if (d.b != null) out.broken = full(d.b); } catch (e) { throw new Error('That program did not check out: ' + e.message + '.'); }
    [out.program, out.broken].forEach(function (p) { var n = 0; if (p) p.rungs.forEach(function (r) { RO.eachIns(r.e, function () { n++; }); }); if (n > MAX_INS) throw new Error('That is too big to be a RungOut program.'); });
    [out.program, out.broken].forEach(function (p) { if (p && RO.verify(p).errors.length) throw new Error('That program did not check out: ' + RO.verify(p).errors[0].m); });
    if (out.broken) out.kind = 'planted';
    return out;
  };

  /* ---------- does a repaired program do what the original did? ----------
     Both run the same made-up shift: buttons tapped, the switch turned, the eye blocked, the E-stop hit. */
  function rng(seed) { return function () { seed = (seed + 0x6d2b79f5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var ACTS = [['PB_Start', 'Start was pushed'], ['PB_Stop', 'Stop was pushed'], ['PB_Blue', 'the blue button was pushed'], ['PB_Yellow', 'the yellow button was pushed'], ['auto', 'the selector was turned'], ['eyeBlock', 'the photo eye was blocked'], ['estop', 'the E-stop was hit'], ['wait', '']];
  function shift(seed) {
    var r = rng(seed), t = 500, ev = [], order = seed % 2 ? [0, 2, 3, 5, 0, 1, 4, 0, 5, 6, 0] : [2, 3, 0, 4, 3, 5, 2, 1, 0, 6, 3], i;
    for (i = 0; i < 26; i++) { var a = i < order.length ? order[i] : Math.floor(r() * 8), len = i % 3 ? 200 + Math.floor(r() * 60) * 10 : 1500 + Math.floor(r() * 250) * 10; ev.push({ at: t, a: a, len: len }); t += len + 300 + Math.floor(r() * (i % 4 ? 80 : 500)) * 10; }
    return { ev: ev, end: t + 1500 };
  }
  function record(prog, sh) {
    var r = new RO.Rig(prog), m = r.m, log = {}, was = {}, t, i = 0, rel = []; RO.IO.outputs.forEach(function (k) { log[k] = []; was[k] = 0; });
    var slide = []; log.fault = 0;
    function put(k, on) { if (k === 'auto') { if (on) m.auto = m.auto ? 0 : 1; } else if (k === 'estop' || k === 'eyeBlock') m[k] = on; else if (k !== 'wait') m.press[k] = on; }
    for (t = 0; t < sh.end; t += 10) {
      while (i < sh.ev.length && sh.ev[i].at <= t) { var e = sh.ev[i++], k = ACTS[e.a][0]; put(k, 1); rel.push([t + e.len, k]); }
      rel = rel.filter(function (x) { if (x[0] <= t) { put(x[1], 0); return false; } return true; });
      r.tick(); if (r.c.mode === 'faulted' && !log.fault) log.fault = t || 1;
      for (k in was) if (m.cmd[k] !== was[k]) { was[k] = m.cmd[k]; log[k].push(t); }
      if (t % 250 === 0) slide.push(m.axis.pos());
    }
    log.slide = slide; return log;
  }
  /* Null when they match, or a sentence about the first difference. Small timing differences are fine. */
  RO.compare = function (good, mine) {
    for (var s = 1; s <= 4; s++) {
      var sh = shift(s), a = record(good, sh), b = record(mine, sh), first = null, k;
      if (b.fault && !a.fault) return 'The controller faults.';
      RO.IO.outputs.forEach(function (o) {
        var x = blips(a[o]), y = blips(b[o]), n = Math.max(x.length, y.length);
        for (var i = 0; i < n; i++) {
          var p = x[i], q = y[i], at = p == null ? q : q == null ? p : Math.min(p, q); if (at > sh.end - 600) break;
          if (p == null || q == null || Math.abs(p - q) > 180 + at * 0.02) { if (!first || at < first.at) first = { at: at, o: o }; break; }
        }
      });
      for (k = 0; k < a.slide.length; k++) if (Math.abs(a.slide[k] - b.slide[k]) > 60 && Math.abs(a.slide[Math.max(0, k - 2)] - b.slide[k]) > 60 && Math.abs((a.slide[k + 2] || a.slide[k]) - b.slide[k]) > 60) { if (!first || k * 250 < first.at) first = { at: k * 250, o: 'Slide' }; break; }
      if (first) {
        var why = ''; sh.ev.forEach(function (e) { if (e.at <= first.at && ACTS[e.a][1]) why = ACTS[e.a][1]; });
        return (first.o === 'Slide' ? 'The slide does not move' : RO.IO.out[first.o] + ' (' + first.o + ') does not act') + ' the way the original did' + (why ? ' after ' + why : '') + '.';
      }
    }
    return null;
  };
  /* Drop pulses too short to matter, then list the changes. */
  function blips(list) { var out = []; for (var i = 0; i < list.length; i += 2) if (list[i + 1] == null || list[i + 1] - list[i] > 30) { out.push(list[i]); if (list[i + 1] != null) out.push(list[i + 1]); } return out; }

  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
