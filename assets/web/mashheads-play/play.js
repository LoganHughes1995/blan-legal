/* Mash Heads on the website: the screens for a match against the computer. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   web/match.js holds the match. Nothing leaves the browser: the match in progress is kept in this browser so a reload doesn't lose it. */
(function () {
  'use strict';
  var KEY = 'mashheads.play.v1', G = window.MashGame, M = window.MashMatch, Art = window.MashArt.art, d = G.deck(M.SET);
  var $ = function (id) { return document.getElementById(id); }, app = $('app'), modalBox = $('modal');
  var m = null, recent = [];
  try { var old = JSON.parse(localStorage.getItem(KEY) || 'null'); if (old) { m = M.restore(old.m); recent = G.recent(old.recent); } } catch (e) { m = null; /* a broken save starts fresh */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ m: m, recent: m ? m.recent : recent })); } catch (e) { /* full or private: the game still plays */ } }

  var screen = m ? 'play' : 'home', modal = null, msg = '', drawn = '', back = null;
  function pic(i) { return Art(d.id, d.c[Math.floor(i / 6)].id, d.j[i % 6].id); }
  function btn(a, text, cls, more) { return '<button type="button" class="' + (cls || 'btn') + '" data-a="' + a + '"' + (more || '') + '>' + text + '</button>'; }
  var S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var UNDO = S + '<path d="M9 6 L4 11 L9 16 M4 11 H14 Q20 11 20 16.500 V19"/></svg>', HOUSE = S + '<path d="M3.500 11.500 L12 4 L20.500 11.500 M6 10 V20 H18 V10 M10 20 V14.500 H14 V20"/></svg>';
  var FLIP = '<svg class="fl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="fx" d="M6 6 L18 18 M18 6 L6 18"/><path class="fb" d="M5 13 L10 18 L19 7"/></svg>';
  var SAY = ['No', 'Kind of', 'Yes'];

  /* ---------- the first screen ---------- */
  function home() {
    var t = '', c = '#1D2E24', pine = 'M0 -40 L10 -24 H6 L15 -10 H9 L19 6 H3 V13 H-3 V6 H-19 L-9 -10 H-15 L-6 -24 H-10Z';
    [[14, 236, 1.5], [46, 246, 1.15], [350, 244, 1.2], [380, 234, 1.6], [84, 252, .8], [312, 252, .85]].forEach(function (p) { t += '<path transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')" d="' + pine + '" fill="' + c + '"/>'; });
    return '<div class="scene"><a class="site" href="/games/">‹ BLAN Services</a><svg viewBox="0 0 390 290" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="-400" y="-200" width="1200" height="490" fill="#f0b765"/><rect x="-400" y="90" width="1200" height="200" fill="#f7dda0"/><path d="M0 90 Q60 78 120 92 T250 88 T390 94 V120 H0Z" fill="#f7dda0"/><circle cx="300" cy="112" r="30" fill="#fff3d0"/>' +
      '<path d="M-10 290 V152 Q30 128 66 146 Q104 112 150 140 Q196 118 236 146 Q286 116 330 142 Q366 128 400 146 V290Z" fill="#7f9c8c"/><path d="M-10 290 V186 Q40 156 92 180 Q150 150 206 182 Q270 152 322 180 Q362 162 400 182 V290Z" fill="#54796a"/><path d="M-10 290 V224 Q60 196 134 218 Q210 196 280 220 Q340 202 400 220 V290Z" fill="#335746"/>' + t + '<path d="M-10 290 V262 Q90 246 195 254 Q300 246 400 262 V290Z" fill="' + c + '"/></svg>' +
      '<h1>Mash Heads</h1><div class="cast" aria-hidden="true">' + d.show.map(function (s) { var p = s.split(' '); return Art(d.id, p[0], p[1]); }).join('') + '</div></div>' +
      '<p class="lead">You and the computer each get a secret mash-up. Take turns asking yes or no questions. Guess first to win.</p>' +
      btn('start', 'Play the computer', 'btn main go') + btn('rules', 'How to play') +
      '<p class="fine">This is the free Backwoods set, with 36 characters. The <a href="/mashheads/">Mash Heads app</a> has more sets and lets you play with family. It’s coming to the App Store and Google Play.</p>' +
      '<p class="fine">No ads and no accounts, and your game stays in this browser. By playing, a parent, guardian or other adult agrees to the <a href="/mashheads/terms.html">Terms of Use</a> and <a href="/mashheads/privacy.html">Privacy Policy</a>.</p>';
  }

  /* ---------- the board ---------- */
  function pips(n) { var s = ''; for (var k = 0; k < G.NEED; k++) s += '<i' + (k < n ? ' class="on"' : '') + '></i>'; return '<span class="pips" aria-hidden="true">' + s + '</span>'; }
  function score() { return '<div class="score" role="img" aria-label="Best of 5. You ' + m.score[0] + ', computer ' + m.score[1] + '">You' + pips(m.score[0]) + '<span>Best of 5</span>' + pips(m.score[1]) + 'Computer</div>'; }
  function shell() {
    return '<div class="sd"><header class="top">' + btn('home', HOUSE, 'ib hm', ' aria-label="Main screen"') + '<div class="t"><h2 id="who"></h2><div class="s" id="left"></div></div>' + btn('rules', '?', 'ib', ' aria-label="How to play"') + btn('undo', UNDO, 'ib', ' id="undo" aria-label="Undo"') + '</header>' + score() +
      '<div id="mine"><div class="mine"><span class="mart">' + pic(m.you.card) + '</span><div class="mtxt"><small>Your secret card</small><b>' + G.name(d, m.you.card) + '</b><small>The computer could have it too</small></div></div></div></div>' +
      '<div class="brd"><div class="grid" id="grid"><span class="cnr" aria-hidden="true">Whole line</span>' + d.j.map(function (j, k) { return btn('col', Art(d.id, null, j.id) + FLIP, 'hd tophd', ' data-i="' + k + '" aria-label="Every ' + j.n + '"'); }).join('') +
      d.c.map(function (c, r) { return btn('row', Art(d.id, c.id, null) + FLIP, 'hd sidehd', ' data-i="' + r + '" aria-label="Every ' + c.n + '"') + d.j.map(function (j, k) { return btn('cell', Art(d.id, c.id, j.id), 'cell', ' data-i="' + (r * 6 + k) + '" aria-label="' + c.n + ' ' + j.n + '"'); }).join(''); }).join('') + '</div></div>' +
      '<p class="status" id="status" aria-live="polite"></p><div class="tray" id="tray"></div>';
  }
  function hint(n) {
    if (m.guess) return 'Tap the one you think the computer has.';
    if (msg) return msg;
    if (m.turn) return m.now.ask ? 'Answer for your own card. The computer only knows what you tell it.' : 'Is it right?';
    if (m.asked) return n === 1 ? 'One left! You can guess on your next turn.' : 'Cross off the ones it can’t be, then let the computer go.';
    if (!n) return 'All crossed off, so something isn’t right. Tap one to bring it back, or use undo.';
    return n === 1 ? 'One left. Time to guess!' : 'The computer’s card is one of these. Ask one question or make one guess.';
  }
  function tray(n) {
    var q, last;
    if (m.turn) {
      if (m.now.ask) return '<div class="idea cpu"><p><small>The computer asks</small>' + m.now.ask + '</p><div class="r yn">' + btn('say', 'Yes', 'ib yes', ' data-k="2"') + btn('say', 'Kind of', 'ib kind', ' data-k="1"') + btn('say', 'No', 'ib no', ' data-k="0"') + '</div></div>';
      return '<div class="idea cpu"><div class="r"><span class="mart">' + pic(m.now.guess) + '</span><p><small>The computer makes a guess</small>Are you ' + G.aName(d, m.now.guess) + '?</p></div><div class="r yn">' + btn('say', 'Yes', 'ib yes', ' data-k="2"') + btn('say', 'No', 'ib no', ' data-k="0"') + '</div></div>';
    }
    if (m.asked) {
      last = m.you.asked[m.you.asked.length - 1]; q = G.question(d, last.t);
      var more = !last.done && G.left(m.you.x).some(function (i) { return G.answer(d, q, i) !== last.a; });
      return '<div class="idea cpu"><p><small>' + last.t + '</small>' + ['No.', 'Kind of. It could go either way.', 'Yes!'][last.a] + '</p>' + (more ? '<div class="r yn">' + btn('auto', 'Cross them off for me', 'ib') + '</div>' : '') + '</div>' + btn('pass', 'Computer’s turn', 'btn main wide');
    }
    if (m.guess) return btn('guess', 'Cancel guess', 'btn wide');
    return btn('ask', 'Ask a question', 'btn main', n < 2 ? ' disabled' : '') + btn('guess', 'Guess', n < 2 ? 'btn main' : 'btn');
  }
  function put(id, html) {   /* change a part only when it is different, and keep the focus nearby */
    var el = $(id); if (el._h === html) return; var f = el.contains(document.activeElement); el._h = html; el.innerHTML = html; if (f) { var t = el.querySelector('button:not(:disabled)'); if (t) t.focus({ preventScroll: true }); }
  }
  function board() {
    var g = m.you, n = G.left(g.x).length, cells = $('grid').querySelectorAll('.cell');
    for (var i = 0; i < 36; i++) { cells[i].classList.toggle('x', g.x[i]); cells[i].setAttribute('aria-pressed', g.x[i]); }
    [].forEach.call($('grid').querySelectorAll('.hd'), function (h) { var off = G.lineOff(g, h.dataset.a, +h.dataset.i); h.classList.toggle('off', off); h.setAttribute('aria-pressed', off); h.disabled = m.guess; });
    $('grid').classList.toggle('gm', m.guess); $('undo').disabled = !g.h.length;
    put('who', m.turn ? 'Computer’s turn' : 'Your turn'); put('left', 'You have ' + n + ' left. It has ' + G.left(m.cpu.x).length + '.'); put('status', hint(n)); put('tray', tray(n)); fit();
  }
  /* Spare height on a tall phone goes above the board too, not all below it. The question the computer asks may use it. */
  function fit() {
    var t = $('tray'), b = $('grid'), s = $('status'); if (!t || !b) return;
    if (getComputedStyle(app).display === 'grid') { app.style.removeProperty('--drop'); return; }
    var now = parseFloat(app.style.getPropertyValue('--drop')) || 0, H = document.documentElement.clientHeight, spare = H - (s.offsetTop - now + Math.max(s.offsetHeight, 66)) - 150;
    app.style.setProperty('--drop', Math.max(0, Math.round(spare * .6)) + 'px');
  }
  window.addEventListener('resize', fit);

  /* ---------- the end of a round ---------- */
  function win() {
    var o = m.over, a = m.you.card, b = m.cpu.card, same = a === b, won = !o.who;
    var title = won ? o.match ? 'You win the match!' : 'You got it!' : o.match ? 'The computer took the match' : 'The computer got you';
    var pair = '<div class="pair' + (won ? ' pop' : '') + '"><div>' + pic(a) + '</div><div>' + pic(b) + '</div></div>';
    return '<div class="full' + (won ? ' sun' : '') + '"><p class="push">' + title + '</p>' +
      (same ? pair + '<h2 class="name">You matched!</h2><p>You were both ' + G.aName(d, a) + '. That happens about 1 time in 36.</p>'
        : won ? '<div class="art pop">' + pic(b) + '</div><h2 class="name">The computer was ' + G.aName(d, b) + '</h2><p>You were ' + G.aName(d, a) + '.</p>'
          : pair + '<h2 class="name">It was ' + G.aName(d, b) + '</h2><p>You were ' + G.aName(d, a) + '. ' + (o.match ? 'Good game. Want another go?' : 'Get it next round.') + '</p>') +
      score() + '<div class="btns">' + btn('home', 'Home') + btn('next', o.match ? 'New match' : 'Next round', 'btn main') + '</div></div>';
  }

  /* ---------- pop-ups ---------- */
  function popup() {
    var t = modal, s = '', cls = 'box'; if (!t) return '';
    if (t.t === 'confirm') s = '<div class="art">' + pic(t.i) + '</div><h2>Is it ' + G.aName(d, t.i) + '?</h2><p>If it’s wrong, you miss your next turn.</p><div class="btns">' + btn('close', 'Not yet') + btn('sure', 'Final guess', 'btn main') + '</div>';
    else if (t.t === 'wrong') s = '<h2>Not ' + G.aName(d, t.i) + '</h2><p>' + (t.even ? 'You were both off, so the computer goes now and then it’s you.' : 'You miss your next turn, so the computer goes twice.') + ' It’s crossed off for you.</p>' + btn('close', 'OK', 'btn main');
    else if (t.t === 'quit') s = '<h2>Do you want to quit this game?</h2><p>You’ll lose your card and the score.</p><p class="sm">Just need a break? Close this page instead. Your game will be here when you come back in this browser.</p><div class="btns">' + btn('quit', 'Quit') + btn('close', 'Keep playing', 'btn main') + '</div>';
    else if (t.t === 'look') s = '<div class="art">' + pic(m.you.card) + '</div><h2>Look at your card again</h2><p>' + (m.now.ask ? '“' + m.now.ask + '” For ' + G.aName(d, m.you.card) + ', we’d say ' + SAY[t.v].toLowerCase() + '.' : t.v ? 'You are ' + G.aName(d, m.you.card) + ', so it got you.' : 'You’re ' + G.aName(d, m.you.card) + ', so it guessed wrong.') + '</p>' + (m.now.ask ? '<div class="btns">' + btn('keep', 'Keep “' + SAY[t.k] + '”') + btn('fix', 'Say “' + SAY[t.v] + '”', 'btn main') + '</div>' : btn('fix', 'Say “' + SAY[t.v] + '”', 'btn main'));
    else if (t.t === 'ask') { cls += ' lft'; var c = G.choices(m.you); s = '<h2>Ask the computer</h2>' + (c.length ? '<p class="sm">These still narrow down your board.</p><div class="qs">' + c.map(function (q) { return btn('q', q.t, 'ib', ' data-t="' + q.t + '"'); }).join('') + '</div>' : '<p>You’ve asked everything that helps. Cross off what you learned, or make a guess.</p>') + btn('close', 'Back', 'btn'); }
    else if (t.t === 'rules') { cls += ' lft'; s = '<h2>How to play</h2><ol><li>You and the computer each get a secret card. It’s a mash-up of two things, like a Raccoon Game Warden.</li><li>On your turn, ask one yes or no question. Cross off the ones it can’t be. The buttons on the top and left turn a whole row or column off, or back on.</li><li>On its turn, the computer asks about your card. Look at your card and answer. “Kind of” is fine when it could go either way.</li><li>You can guess instead of asking. Right wins the round. Wrong means you miss your next turn, and the computer plays by the same rule.</li><li>First to win 3 rounds takes the match.</li></ol><h3>Does it peek?</h3><p>No. The computer only uses what you tell it. If an answer doesn’t fit your card, this page asks you to look again, but it doesn’t tell the computer.</p><h3>Same card?</h3><p>It can happen. The cards are dealt separately, so don’t rule yours out.</p>' + btn('close', 'Got it', 'btn main'); }
    return '<div class="modal"><div class="' + cls + '" role="dialog" aria-modal="true">' + s + '</div></div>';
  }

  /* ---------- draw ---------- */
  var shownModal = '';
  function render() {
    if (screen === 'play' && !m) screen = 'home';
    var now = screen === 'home' ? 'home' : m.over ? 'win' : 'board', key = now + '|' + (now === 'board' ? [m.score, m.first, m.you.card].join() : '');
    app.classList.toggle('two', now === 'board');
    if (now !== 'board') { if (key !== drawn) { app.innerHTML = now === 'home' ? home() : win(); window.scrollTo(0, 0); } }
    else { if (key !== drawn) { app.innerHTML = shell(); window.scrollTo(0, 0); } board(); }
    drawn = key;
    var p = popup();
    if (p !== shownModal) { modalBox.innerHTML = p; app.inert = !!p; if (p) { var f = modalBox.querySelector('.main') || modalBox.querySelector('button'); f.focus({ preventScroll: true }); modalBox.firstChild.scrollTop = 0; } else if (back && document.contains(back) && !back.disabled) back.focus({ preventScroll: true }); shownModal = p; }
    save();
  }

  /* ---------- taps ---------- */
  function crossed(n) { return n ? 'Crossed off ' + n + '.' : 'Nothing new to cross off.'; }
  function news(again) {   /* what the computer just did, said on your turn */
    var l = m.last; if (m.turn) return 'You miss this turn, so the computer goes again.'; if (!l) return '';
    var s = l.miss !== undefined ? 'It guessed wrong, so it misses its next turn.' : l.lost ? 'Your answers don’t fit anyone on its board, so the computer is starting its board again.' : l.cut ? 'The computer crossed off ' + l.cut + '.' : 'That didn’t help the computer.';
    return s + (again ? ' You go again.' : ' Your turn.');
  }
  function say(a) { if (m.now.ask) { var again = M.reply(m, a); msg = news(again); } else if (!M.settle(m)) msg = news(false); }
  function act(a, el) {
    var g = m && m.you, i = +el.dataset.i, keep = msg, k = +el.dataset.k; msg = '';
    switch (a) {
      case 'start': m = M.match(recent); screen = 'play'; msg = 'You go first. Ask a question!'; break;
      case 'home':   /* every way out of a game comes through here, so it always asks first */
        if (m.over && m.over.match) { recent = m.recent; m = null; screen = 'home'; } else { modal = { t: 'quit' }; msg = keep; } break;
      case 'quit': recent = m.recent; m = null; modal = null; screen = 'home'; break;
      case 'rules': modal = { t: 'rules' }; msg = keep; break;
      case 'close': modal = null; msg = keep; break;
      case 'cell':
        if (m.guess) { if (g.x[i]) msg = 'You crossed that one off. Cancel the guess to bring it back.'; else modal = { t: 'confirm', i: i }; break; }
        G.set(g, [i], !g.x[i]); msg = (g.x[i] ? 'Crossed off ' : 'Brought back ') + G.name(d, i) + '.'; break;
      case 'row': case 'col':
        if (m.guess) break; var off = G.flip(g, a, i), who = a === 'row' ? d.c[i].n : d.j[i].n; msg = off ? 'Turned off every ' + who + '. Tap the button again to bring them back.' : 'Brought back ' + who + '.'; break;
      case 'undo': if (G.undo(g)) msg = 'Undone.'; break;
      case 'ask': modal = { t: 'ask' }; msg = keep; break;
      case 'q': M.ask(m, el.dataset.t); modal = null; break;
      case 'auto': var last = g.asked[g.asked.length - 1]; last.done = true; msg = crossed(G.apply(g, last.t, last.a, true)); break;
      case 'guess': m.guess = !m.guess; break;
      case 'sure': i = modal.i; modal = M.guess(m, i) ? null : { t: 'wrong', i: i, even: m.skip < 0 }; break;
      case 'pass': modal = null; if (M.pass(m)) msg = m.turn ? '' : 'The computer misses its turn, so go again.'; break;
      case 'say': var v = M.truth(m), clear = m.now.ask ? v !== 1 && k !== 1 && k !== v || k === 1 && v !== 1 : k !== v; if (clear) { modal = { t: 'look', k: k, v: v }; msg = keep; } else say(k); break;
      case 'keep': k = modal.k; modal = null; say(k); break;
      case 'fix': k = modal.v; modal = null; say(k); break;
      case 'next': M.next(m); msg = m.turn ? 'New cards. The computer goes first this round.' : 'New cards. You go first.'; break;
      default: msg = keep;
    }
    render();
  }
  function tap(e) { var t = e.target.closest('[data-a]'); if (!t || t.disabled) return; if (!modal) back = t; act(t.dataset.a, t); }
  app.addEventListener('click', tap); modalBox.addEventListener('click', tap);
  document.addEventListener('keydown', function (e) { if (modal && e.key === 'Escape') { modal = null; render(); } });
  render();
})();
