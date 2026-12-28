/* Mash Heads: the rules, with no screen in them. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Ways to play: two = two phones, pass = one phone handed back and forth, solo = guess the phone's card.
   Two phones never talk to each other. Each one deals its own card and keeps its own board, so both players can hold the same card
   (about 1 game in 36). One phone deals the same way. Nothing here may treat a player's own card as ruled out for the other player.
   A board is 36 mash-ups: number = critter * 6 + job. x[n] is true once that one is crossed off. */
(function (root) {
  'use strict';
  var N = 36, UNDO = 40;
  var Decks = root.MashDecks;

  function rnd(n) {
    var c = root.crypto;
    if (c && c.getRandomValues) { var a = new Uint32Array(1), top = Math.floor(4294967296 / n) * n; do { c.getRandomValues(a); } while (a[0] >= top); return a[0] % n; }
    return Math.floor(Math.random() * n);
  }
  function deck(id) { return Decks[real(id) ? id : 'backwoods']; }
  function real(id) { return Decks.list.some(function (d) { return d.id === id; }); }
  function article(word) { return /^[AEIOU]/i.test(word) ? 'an' : 'a'; }
  function name(d, i) { return d.c[Math.floor(i / 6)].n + ' ' + d.j[i % 6].n; }
  function aName(d, i) { var n = name(d, i); return article(n) + ' ' + n; }

  function deal(deckId) {
    return { deck: deck(deckId).id, card: rnd(N), x: new Array(N).fill(false), h: [], fib: false, hide: false, idea: null, seen: [], told: false, asked: [], count: 0, mix: null };
  }
  function left(x) { var out = []; for (var i = 0; i < N; i++) if (!x[i]) out.push(i); return out; }
  function line(kind, k) { return [0, 1, 2, 3, 4, 5].map(function (m) { return kind === 'row' ? k * 6 + m : m * 6 + k; }); }

  /* Cross off (or bring back) a list of mash-ups in one step, so Undo takes back one tap. */
  function set(g, ids, on) { g.h.push(g.x.map(function (v) { return v ? 1 : 0; }).join('')); if (g.h.length > UNDO) g.h.shift(); ids.forEach(function (i) { g.x[i] = on; }); }
  /* One tap turns a whole row or column off. The next tap brings it back, but not where the line that crosses it is also off. */
  function lineOff(g, kind, k) { return line(kind, k).every(function (i) { return g.x[i]; }); }
  function flip(g, kind, k) {
    var ids = line(kind, k), off = lineOff(g, kind, k); if (!off) { set(g, ids, true); return true; }
    var back = ids.filter(function (i) { return !line(kind === 'row' ? 'col' : 'row', kind === 'row' ? i % 6 : Math.floor(i / 6)).every(function (n) { return n === i || g.x[n]; }); });
    set(g, back.length ? back : ids, false); return false;
  }
  function undo(g) { if (!g.h.length) return false; g.x = g.h.pop().split('').map(function (v) { return v === '1'; }); return true; }

  /* 2 = clear yes, 1 = could be argued, 0 = clear no */
  function answer(d, q, i) {
    var c = d.c[Math.floor(i / 6)].id, j = d.j[i % 6].id;
    if (q.yes.indexOf(c) >= 0 || q.yes.indexOf(j) >= 0) return 2;
    return q.maybe.indexOf(c) >= 0 || q.maybe.indexOf(j) >= 0 ? 1 : 0;
  }
  /* A question still helps only if, of the mash-ups left on this board, at least one is a clear yes and at least one is a clear no.
     Once every one left would answer the same way, asking it is a wasted turn. */
  function helps(d, q, cards) {
    var yes = false, no = false;
    for (var k = 0; k < cards.length && !(yes && no); k++) { var a = answer(d, q, cards[k]); if (a === 2) yes = true; else if (a === 0) no = true; }
    return yes && no;
  }
  /* "Are you a Bear?" questions, for when the written ones run out. Any two different mash-ups differ in one half, so these can always split them. */
  function direct(d, cards) {
    var out = [];
    [['c', d.c], ['j', d.j]].forEach(function (half) {
      half[1].forEach(function (p) {
        var hit = cards.filter(function (i) { return (half[0] === 'c' ? d.c[Math.floor(i / 6)] : d.j[i % 6]).id === p.id; }).length;
        if (hit && hit < cards.length) out.push({ t: 'Are you ' + article(p.n) + ' ' + p.n + '?', yes: [p.id], maybe: [] });
      });
    });
    return out;
  }
  function useful(d, x) {
    var cards = left(x); if (cards.length < 2) return [];
    var w = d.q.filter(function (q) { return helps(d, q, cards); });
    return w.length ? w : direct(d, cards);
  }
  /* The next idea: a random useful one, with no repeats until every useful one has been shown. Returns its words, or null with fewer than two left. */
  function nextIdea(g) {
    var pool = useful(deck(g.deck), g.x).map(function (q) { return q.t; }).filter(function (t) { return t !== g.idea; });
    if (!pool.length) { if (left(g.x).length < 2) g.idea = null; return g.idea; }
    var fresh = pool.filter(function (t) { return g.seen.indexOf(t) < 0; });
    if (!fresh.length) { g.seen = []; fresh = pool; }
    g.idea = fresh[rnd(fresh.length)]; g.seen.push(g.idea);
    return g.idea;
  }
  /* After the board changes: swap out the idea on show if it stopped helping. Returns true if it changed. */
  function checkIdea(g) {
    if (!g.idea) return false;
    if (useful(deck(g.deck), g.x).some(function (q) { return q.t === g.idea; })) return false;
    g.idea = null; nextIdea(g); return true;
  }

  /* A tap on Yes or No under a question. Clear misses go, anything that could be argued stays. Returns how many were crossed off.
     sure = the phone gave the answer itself, so a could-be-argued one goes too. a: 2 yes, 1 kind of, 0 no. */
  function question(d, t) { var hit = d.q.filter(function (q) { return q.t === t; })[0]; return hit || direct(d, left(new Array(N).fill(false))).filter(function (q) { return q.t === t; })[0] || null; }
  function apply(g, t, a, sure) {
    var d = deck(g.deck), q = question(d, t); if (!q) return 0;
    var out = left(g.x).filter(function (i) { var v = answer(d, q, i); return sure ? v !== a : a === 2 ? v === 0 : v === 2; });
    if (out.length) set(g, out, true);
    return out.length;
  }

  /* Playing the phone. g.card is the phone's card. */
  /* Every question a set can ever offer, in one fixed order. mix is a shuffle of that order, made new for each card, so the list never opens the same way.
     The one on top is always one that a third to two thirds of the cards say yes to, so it is never nearly always yes or no. */
  function every(d) { return d.q.concat(direct(d, left(new Array(N).fill(false)))); }
  function even(d, q) { var all = left(new Array(N).fill(false)), yes = all.filter(function (i) { return answer(d, q, i) === 2; }).length; return yes >= N / 3 && yes <= N * 2 / 3 && helps(d, q, all); }
  function shuffle(d) {
    var list = every(d), mix = list.map(function (q, k) { return k; }), k, n, t;
    for (k = mix.length - 1; k > 0; k--) { n = rnd(k + 1); t = mix[k]; mix[k] = mix[n]; mix[n] = t; }
    for (k = 0; k < mix.length; k++) if (mix[k] < d.q.length && even(d, list[mix[k]])) { mix.unshift(mix.splice(k, 1)[0]); break; }
    return mix;
  }
  function choices(g) {
    var d = deck(g.deck), place = {};
    if (g.mix) { var list = every(d); g.mix.forEach(function (k, n) { place[list[k].t] = n; }); }
    return useful(d, g.x).filter(function (q) { return !g.asked.some(function (p) { return p.t === q.t; }); }).sort(function (a, b) { return g.mix ? place[a.t] - place[b.t] : 0; });
  }
  /* The phone's card: any of the 36 but the last few it had in this set. */
  var RECENT = 5;
  function secret(recent) { var c; do { c = rnd(N); } while (recent.indexOf(c) >= 0); return c; }
  function remember(recent, card) { return recent.concat([card]).slice(-RECENT); }
  function ask(g, t) { var d = deck(g.deck), q = question(d, t); if (!q) return -1; var a = answer(d, q, g.card); g.asked.push({ t: t, a: a, done: false }); g.count++; return a; }

  /* A match is best of 5: first to 3. */
  var NEED = 3;
  function match(mode, setId, recent) {
    var m = { mode: mode, set: deck(setId).id, score: [0, 0], first: 0 }; round(m);
    if (mode === 'solo') { m.g[0].card = secret((recent || []).slice(-RECENT)); m.g[0].mix = shuffle(deck(m.set)); }
    return m;
  }
  function round(m) {
    m.g = m.mode === 'pass' ? [deal(m.set), deal(m.set)] : [deal(m.set)];
    m.over = null; m.skip = -1; m.turn = 0; m.guess = false;
    m.phase = m.mode === 'pass' ? 'cover' : 'play'; m.seen = m.mode === 'pass' ? 0 : 2;   /* seen = how many players have looked at their card */
    if (m.mode === 'pass') m.g.forEach(function (g) { g.hide = true; });
  }
  function me(m) { return m.g[m.turn] || m.g[0]; }
  /* One phone: cover, look at your card, pass, the other looks, pass, then turns. */
  function uncover(m) { m.phase = m.seen < 2 ? 'learn' : 'play'; }
  function learned(m) { m.seen++; m.turn = m.seen < 2 ? 1 : m.first; m.phase = 'cover'; }
  /* Ends the turn. A player who guessed wrong misses the next one, so the other goes twice. Returns true if the same player goes again. */
  function endTurn(m) {
    var next = 1 - m.turn; me(m).hide = true; m.guess = false;
    if (m.skip === next) { m.skip = -1; return true; }
    m.turn = next; m.phase = 'cover'; return false;
  }
  /* who won the round: 0 you or player 1, 1 them or player 2 */
  function finish(m, who, card) { m.guess = false; m.score[who]++; m.over = { who: who, card: card, match: m.score[who] >= NEED }; }
  /* A guess when the phone knows the answer (one phone, or playing the phone). Returns true if right. */
  function guess(m, i) {
    var g = me(m), right = i === (m.mode === 'pass' ? m.g[1 - m.turn] : g).card;
    m.guess = false; if (m.mode === 'solo') g.count++;
    if (right) { if (m.mode === 'solo') m.over = { who: 0, card: i, match: true }; else finish(m, m.turn, i); return true; }
    if (!g.x[i]) set(g, [i], true); checkIdea(g);
    if (m.mode === 'pass') m.skip = m.turn;
    return false;
  }
  function nextRound(m) { if (m.over && m.over.match) { m.score = [0, 0]; m.first = 0; } else m.first = 1 - m.first; round(m); }

  /* Read a saved match back, or null if it can't be trusted. */
  function whole(v, n) { return typeof v === 'number' && v >= 0 && v < n && v % 1 === 0; }
  function restoreGame(s, setId) {
    if (!s || s.deck !== setId || !Array.isArray(s.x) || s.x.length !== N || !whole(s.card, N)) return null;
    var g = deal(setId), d = deck(setId), text = function (t) { return typeof t === 'string'; };
    g.card = s.card; g.x = s.x.map(Boolean); g.fib = !!s.fib; g.hide = !!s.hide; g.told = !!s.told; g.count = whole(s.count, 1000) ? s.count : 0;
    g.h = (Array.isArray(s.h) ? s.h : []).filter(function (r) { return text(r) && /^[01]{36}$/.test(r); }).slice(-UNDO);
    g.seen = (Array.isArray(s.seen) ? s.seen : []).filter(text).slice(-60);
    g.asked = (Array.isArray(s.asked) ? s.asked : []).filter(function (p) { return p && whole(p.a, 3) && question(d, p.t); }).map(function (p) { return { t: p.t, a: p.a, done: !!p.done }; });
    g.idea = useful(d, g.x).some(function (q) { return q.t === s.idea; }) ? s.idea : null;
    return g;
  }
  function cards36(list) { return (Array.isArray(list) ? list : []).filter(function (v) { return whole(v, N); }).slice(-RECENT); }
  function mixed(d, mix) { var n = every(d).length; return Array.isArray(mix) && mix.length === n && mix.every(function (v, k) { return whole(v, n) && mix.indexOf(v) === k; }) ? mix.slice() : shuffle(d); }
  function restore(s) {
    if (!s || ['two', 'pass', 'solo'].indexOf(s.mode) < 0 || !real(s.set) || !Array.isArray(s.g) || !Array.isArray(s.score)) return null;
    var g = s.g.map(function (x) { return restoreGame(x, s.set); }); if (g.length !== (s.mode === 'pass' ? 2 : 1) || g.indexOf(null) >= 0) return null;
    if (s.mode === 'solo') g[0].mix = mixed(deck(s.set), s.g[0].mix);
    if (!whole(s.score[0], NEED + 1) || !whole(s.score[1], NEED + 1) || !whole(s.first, 2) || !whole(s.turn, g.length) || !whole(s.seen, 3) || ['cover', 'learn', 'play'].indexOf(s.phase) < 0) return null;
    var o = s.over; if (o && !(whole(o.who, 2) && whole(o.card, N))) return null;
    /* A phone that was closed mid-turn opens on the cover, so nobody sees the other player's board. */
    return { mode: s.mode, set: s.set, score: s.score.slice(0, 2), first: s.first, g: g, over: o ? { who: o.who, card: o.card, match: !!o.match } : null, skip: whole(s.skip, 2) ? s.skip : -1, turn: s.turn, guess: false, seen: s.seen, phase: s.mode === 'pass' ? 'cover' : 'play' };
  }

  root.MashGame = { N: N, NEED: NEED, rnd: rnd, deck: deck, article: article, name: name, aName: aName, deal: deal, left: left, line: line, lineOff: lineOff, flip: flip, set: set, undo: undo, answer: answer, helps: helps, direct: direct, useful: useful, question: question,
    nextIdea: nextIdea, checkIdea: checkIdea, apply: apply, choices: choices, even: even, remember: remember, recent: cards36, ask: ask, match: match, round: round, me: me, uncover: uncover, learned: learned, endTurn: endTurn, finish: finish, guess: guess, nextRound: nextRound, restore: restore };
})(typeof window !== 'undefined' ? window : globalThis);
