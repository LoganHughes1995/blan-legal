/* RungOut: what is kept on this device. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Nothing here leaves the phone. A saved program goes back through RO.unpack when it is read, so a damaged one is dropped. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {}, KEY = 'rungout.v1', S = RO.Store = {}, D;
  function blank() { return { terms: 0, set: { names: 'code', flow: 1, theme: 'auto', text: 'std' }, best: {}, saves: [], cur: null, job: null, myst: { n: 0, best: 0, last: [] }, seen: {} }; }
  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function count(v, top) { return isNum(v) && v >= 0 ? Math.min(top, Math.floor(v)) : 0; }
  S.load = function () {
    D = blank(); var o = null; try { o = JSON.parse(root.localStorage.getItem(KEY)); } catch (e) { o = null; }
    if (o && typeof o === 'object') { for (var k in D) if (o[k] != null && typeof o[k] === typeof D[k]) D[k] = k === 'set' || k === 'myst' ? Object.assign(D[k], o[k]) : o[k]; if (o.cur && typeof o.cur === 'object') D.cur = o.cur; if (!Array.isArray(D.saves)) D.saves = []; D.saves = D.saves.filter(function (s) { return s && typeof s === 'object' && typeof s.n === 'string' && s.n && s.p; }); if (D.cur && typeof D.cur.n !== 'string') D.cur.n = 'My program'; if (D.job && typeof D.job.id !== 'string') D.job = null; if (!Array.isArray(D.myst.last)) D.myst.last = []; D.myst.n = count(D.myst.n, 1e9); D.myst.best = count(D.myst.best, 100);
      Object.keys(D.best).forEach(function (id) { var b = D.best[id]; if (!b || typeof b !== 'object' || !isNum(b.score) || !isNum(b.stars) || !isNum(b.time) || b.score < 0 || b.score > 100 || b.stars < 0 || b.stars > 3 || b.time < 0) delete D.best[id]; else b.stars = Math.round(b.stars); }); }
    return S.d = D;
  };
  S.save = function () { try { root.localStorage.setItem(KEY, JSON.stringify(D)); return true; } catch (e) { return false; } };
  S.erase = function () { var t = D.terms; try { root.localStorage.removeItem(KEY); } catch (e) { /* private mode */ } S.load(); D.terms = t; S.save(); };
  S.open = function (rec) { try { var p = RO.unpack(rec.p); return RO.verify(p).errors.length ? null : p; } catch (e) { return null; } };
  /* Keep the better score. */
  S.score = function (id, r) { var b = D.best[id], better = !b || r.score > b.score || (r.score === b.score && r.time < b.time); if (better) D.best[id] = { score: r.score, stars: r.stars, time: Math.round(r.time) }; S.save(); return better && !!b; };
  S.load();
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
