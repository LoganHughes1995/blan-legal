/* Mash Heads on the website: a match against the computer. No screens in here. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   You and the computer each get a card, dealt separately, so you can both hold the same one. You take turns: ask one question or make one guess.
   m.you: your card, and your board of what the computer could be. m.cpu: the computer's card, and its board of what you could be.
   The computer never looks at your card. think() is given only its own board and the questions it has asked, and that board changes only by what you answer. */
(function (root) {
  'use strict';
  var G = root.MashGame, SET = 'backwoods', d = G.deck(SET);

  /* How well the computer plays. A question that splits its board evenly is a good one. It picks from the better ones GOOD times in 100 and from
     any useful one the rest of the time. Early on, plenty count as better, so a match never opens the same way.
     With two or three characters left it sometimes takes a chance on a guess.
     tests/match.test.mjs measures how often it wins. */
  var GOOD = 85, GUESS = { 2: 75, 3: 25 };

  function think(mind) {
    var cards = G.left(mind.x), n = cards.length;
    if (n === 1 || G.rnd(100) < (GUESS[n] || 0)) return { guess: cards[G.rnd(n)] };
    function fresh(q) { return !mind.asked.some(function (p) { return p.t === q.t; }); }
    var pool = G.useful(d, mind.x).filter(fresh); if (!pool.length) pool = G.direct(d, cards).filter(fresh);
    if (!pool.length) return { guess: cards[G.rnd(n)] };
    if (G.rnd(100) < GOOD) {
      var even = pool.map(function (q) { var yes = 0, no = 0; cards.forEach(function (i) { var a = G.answer(d, q, i); if (a === 2) yes++; else if (a === 0) no++; }); return Math.min(yes, no); });
      var top = Math.max.apply(null, even); pool = pool.filter(function (q, k) { return even[k] >= top * (n > 18 ? .6 : .8); });
    }
    return { ask: pool[G.rnd(pool.length)].t };
  }

  function match(recent) { var m = { score: [0, 0], first: 0, recent: G.recent(recent) }; round(m); return m; }
  function round(m) {
    m.you = G.match('solo', SET, m.recent).g[0]; m.recent = G.remember(m.recent, m.you.card); m.cpu = G.deal(SET);
    m.turn = m.first; m.skip = -1; m.over = null; m.guess = false; m.asked = false; m.now = null; m.last = null;
    if (m.turn === 1) m.now = think({ x: m.cpu.x, asked: m.cpu.asked });
  }
  /* The turn passes, unless the other one is missing theirs. Returns true if the same one goes again. */
  function pass(m) {
    var next = 1 - m.turn, again = m.skip === next; m.asked = false; m.guess = false; m.now = null;
    if (again) m.skip = -1; else m.turn = next;
    if (m.turn === 1) m.now = think({ x: m.cpu.x, asked: m.cpu.asked });
    return again;
  }
  function finish(m, who) { m.guess = false; m.now = null; m.score[who]++; m.over = { who: who, match: m.score[who] >= G.NEED }; }

  /* A wrong guess costs the next turn. If the other one was about to miss theirs, the two cancel out. */
  function miss(m, who) { m.skip = m.skip === 1 - who ? -1 : who; }

  /* Your turn. The computer answers from its own card: 2 yes, 1 kind of, 0 no. */
  function ask(m, t) { var q = G.question(d, t); if (!q || m.turn || m.asked || m.over) return -1; var a = G.answer(d, q, m.cpu.card); m.you.asked.push({ t: t, a: a, done: false }); m.asked = true; return a; }
  function guess(m, i) {   /* a wrong one ends your turn */
    m.guess = false; if (i === m.cpu.card) { finish(m, 0); return true; }
    if (!m.you.x[i]) G.set(m.you, [i], true); miss(m, 0); pass(m); return false;
  }
  /* The computer's turn. What your card would say, for a friendly second look at an answer that doesn't fit. The computer isn't told. */
  function truth(m) { return m.now.ask ? G.answer(d, G.question(d, m.now.ask), m.you.card) : m.now.guess === m.you.card ? 2 : 0; }
  function kind(g, t) { var q = G.question(d, t), c = G.left(g.x), some = c.some(function (i) { return G.answer(d, q, i) === 1; }); G.set(g, c.filter(function (i) { return G.answer(d, q, i) !== 1 && (some || G.answer(d, q, i) === 0); }), true); }
  /* Your answer to its question. Yes crosses off the clear nos and no crosses off the clear yeses, so an answer you could argue about never costs you.
     Kind of leaves the ones that really could go either way. If your answers fit nobody, it starts its board again. */
  function reply(m, a) {
    var t = m.now.ask, was = G.left(m.cpu.x).length; if (a === 1) kind(m.cpu, t); else G.apply(m.cpu, t, a); m.cpu.h = []; m.cpu.asked.push({ t: t, a: a, done: true });
    var n = G.left(m.cpu.x).length; m.last = { t: t, a: a, cut: was - n, lost: !n };
    if (!n) { m.cpu.x = m.cpu.x.map(function () { return false; }); m.cpu.asked = []; }
    return pass(m);
  }
  /* You settle its guess. A wrong one costs it a turn. */
  function settle(m) {
    var i = m.now.guess; if (i === m.you.card) { finish(m, 1); return true; }
    m.cpu.x[i] = true; m.last = { miss: i }; miss(m, 1);
    if (!G.left(m.cpu.x).length) { m.cpu.x = m.cpu.x.map(function () { return false; }); m.cpu.asked = []; }
    pass(m); return false;
  }
  function next(m) { if (m.over && m.over.match) { m.score = [0, 0]; m.first = 0; } else m.first = 1 - m.first; round(m); }

  /* Read a saved match back, or null if it can't be trusted. */
  function whole(v, n) { return typeof v === 'number' && v >= 0 && v < n && v % 1 === 0; }
  function side(s) { var r = G.restore({ mode: 'solo', set: SET, g: [s], score: [0, 0], first: 0, turn: 0, seen: 2, phase: 'play' }); return r && r.g[0]; }
  function restore(s) {
    if (!s || !Array.isArray(s.score) || !whole(s.score[0], G.NEED + 1) || !whole(s.score[1], G.NEED + 1) || !whole(s.first, 2) || !whole(s.turn, 2)) return null;
    var you = side(s.you), cpu = side(s.cpu), o = s.over, n = s.now; if (!you || !cpu) return null;
    if (o && !whole(o.who, 2)) return null; if (n && !(whole(n.guess, G.N) || typeof n.ask === 'string' && G.question(d, n.ask))) return null; if (!o && !!n !== (s.turn === 1)) return null;
    return { score: s.score.slice(0, 2), first: s.first, recent: G.recent(s.recent), you: you, cpu: cpu, turn: s.turn, skip: whole(s.skip, 2) ? s.skip : -1, over: o ? { who: o.who, match: !!o.match } : null, guess: false, asked: !!s.asked && !!you.asked.length, now: o || !n ? null : typeof n.ask === 'string' ? { ask: n.ask } : { guess: n.guess }, last: null };
  }
  root.MashMatch = { SET: SET, think: think, match: match, pass: pass, ask: ask, guess: guess, truth: truth, reply: reply, settle: settle, next: next, restore: restore };
})(typeof window !== 'undefined' ? window : globalThis);
