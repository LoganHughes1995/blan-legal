/* RungOut: page helpers. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Everything is built from nodes and textContent, so a tag name or a buddy's note can never turn into markup. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {}, UI = RO.UI = {}, NS = 'http://www.w3.org/2000/svg';
  function fill(el, kids) { kids.forEach(function (k) { if (k == null || k === false) return; if (Array.isArray(k)) fill(el, k); else el.appendChild(k.nodeType ? k : document.createTextNode(String(k))); }); return el; }
  function props(el, a, svg) {
    for (var k in a || {}) { var v = a[k]; if (v == null || v === false) continue; if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v); else if (k === 'class' && !svg) el.className = v; else if (k === 'value' && !svg) el.value = v; else el.setAttribute(k, v === true ? '' : v); }
    return el;
  }
  UI.h = function (tag, a) { return fill(props(document.createElement(tag), a), Array.prototype.slice.call(arguments, 2)); };
  UI.s = function (tag, a) { return fill(props(document.createElementNS(NS, tag), a, 1), Array.prototype.slice.call(arguments, 2)); };
  UI.clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  UI.put = function (el) { return fill(UI.clear(el), Array.prototype.slice.call(arguments, 1)); };
  var h = UI.h;
  UI.btn = function (label, fn, cls, more) { return h('button', Object.assign({ type: 'button', class: cls || null, onclick: fn }, more), label); };
  /* A search box. Phones can report the same text again when the keyboard closes. Drawing the list again then would pull it out from under a tap. */
  UI.search = function (el, paint) { var was = el.value; el.setAttribute('autocorrect', 'off'); el.addEventListener('input', function () { if (el.value === was) return; was = el.value; paint(); }); };
  /* Something in a drawing that can be pressed: works by touch, mouse and keyboard. */
  UI.press = function (g, label, fn) {
    g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', label);
    g.addEventListener('click', function (e) { e.stopPropagation(); fn(e); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(e); } }); return g;
  };

  UI.field = function (label, el) { return h('label', { class: 'field' }, h('span', null, label), el); };

  /* ---------- bottom sheet ---------- */
  var open = null;
  UI.sheet = function (title, body, o) {
    var back = open && open.back && open.back.isConnected ? open.back : document.activeElement; UI.closeSheet(true); o = o || {};
    var panel = h('div', { class: 'sheet' + (o.tall ? ' tall' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
      h('div', { class: 'sheethead' }, h('h2', { tabindex: '-1' }, title), UI.btn('Done', function () { UI.leaveSheet(); }, 'link', { 'data-close': '1' })), h('div', { class: 'sheetbody' }, body));
    var from = null, old = document.getElementById('toast'), veil = h('div', { class: 'veil', onpointerdown: function (e) { from = e.target; }, onclick: function (e) { if (e.target === veil && (from === veil || !from)) UI.leaveSheet(); } }, panel);
    veil.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); UI.leaveSheet(); return; }
      if (e.key !== 'Tab') return; var f = Array.prototype.filter.call(panel.querySelectorAll('button,input,select,textarea,a[href],[tabindex="0"]'), function (x) { return !x.disabled; }); if (!f.length) return;
      if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === panel.querySelector('h2'))) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    if (old) old.className = ''; document.body.appendChild(veil); document.body.classList.add('sheeton'); open = { veil: veil, back: back, done: o.onclose, boxes: o.typed ? Array.prototype.map.call(panel.querySelectorAll(o.typed), function (x) { return [x, x.value]; }) : [] }; var hd = panel.querySelector('h2'); if (hd.focus) hd.focus({ preventScroll: true }); return panel;
  };
  /* True, and it says so, when something was typed on this sheet and never saved. Once is enough: the warning has a button that throws it away. */
  UI.typed = function () {
    if (!open || !open.boxes.some(function (b) { return b[0].isConnected && b[0].value.trim() !== b[1].trim(); })) return false; var o = open, bd = o.veil.querySelector('.sheetbody'), w = o.veil.querySelector('.typed');
    if (!w) { w = h('div', { class: 'typed tip', role: 'alert' }, h('p', null, 'What you typed is not saved yet.'), h('div', { class: 'row' }, UI.btn('Keep typing', function () { w.remove(); }, 'go', { 'data-do': 'keeptyping' }), UI.btn('Throw it away', function () { UI.closeSheet(); }, '', { 'data-do': 'droptyping' }))); bd.insertBefore(w, bd.firstChild); }
    if (w.scrollIntoView) w.scrollIntoView({ block: 'nearest' }); w.querySelector('button').focus({ preventScroll: true }); return true;
  };
  /* Done, a tap outside, Escape and the phone's Back: the ways out that save nothing. */
  UI.leaveSheet = function () { var a = document.activeElement; if (open && a && a.blur && open.veil.contains(a)) a.blur(); /* a box that saves when you leave it */ if (!UI.typed()) UI.closeSheet(); };
  UI.kept = function () { if (open) open.boxes.forEach(function (b) { b[1] = b[0].value; }); };
  UI.closeSheet = function (quiet) {
    if (!open) return; var o = open; open = null; o.veil.remove(); document.body.classList.remove('sheeton'); if (!quiet && o.back && o.back.isConnected && o.back.focus) o.back.focus({ preventScroll: true }); if (o.done) o.done(); var L = later; later = []; L.forEach(function (f) { f(); });
  };
  var later = []; UI.afterSheet = function (f) { later.push(f); };
  UI.sheetOpen = function () { return !!open; };
  UI.ask = function (title, text, yes, fn, no) {
    UI.sheet(title, [text ? h('p', null, text) : null, h('div', { class: 'row' }, UI.btn(yes, function () { UI.closeSheet(); fn(); }, 'go'), UI.btn(no || 'Never mind', function () { UI.closeSheet(); }))]);
  };
  var tt = null;
  UI.toast = function (msg, bad) {
    var t = document.getElementById('toast'); if (!t) { t = h('div', { id: 'toast', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(t); /* the next touch puts it away, so it is never in front of a button for long */ document.addEventListener('pointerdown', function () { t.className = ''; }, true); }
    t.textContent = msg; t.className = 'on' + (bad ? ' bad' : ''); clearTimeout(tt); tt = setTimeout(function () { t.className = ''; }, Math.min(7000, 2200 + msg.length * 45));
  };
  UI.clock = function (sec) { sec = Math.max(0, Math.floor(sec)); return Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2); };
  UI.num = function (v) { if (typeof v === 'number' && v % 1) v = Number(v.toPrecision(7)); return typeof v !== 'number' ? String(v) : Math.round(v * 100) / 100 === v ? String(v) : v.toFixed(2); };
  /* Hold a real button down with a finger, a mouse or the keyboard. */
  UI.hold = function (el, down, up) {
    var on = false; function d(e) { if (e.button) return; if (e.cancelable) e.preventDefault(); if (on) return; on = true; if (el.setPointerCapture && e.pointerId != null) try { el.setPointerCapture(e.pointerId); } catch (x) { /* already gone */ } down(); }
    function u() { if (!on) return; on = false; up(); }
    el.addEventListener('pointerdown', d); ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(function (k) { el.addEventListener(k, u); });
    el.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); d(e); } }); el.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') u(); });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  };
  /* The E-stop. A tap pushes it in and another tap resets it, and the words under it say which one is next. It acts the moment it is touched,
     however long the finger stays, and two touches in the same instant count as one so it cannot bounce right back out. */
  UI.estop = function (isIn, set, note, more) {
    var word = h('span', null, 'E-stop'), at = -1e9, touched = false, el = h('button', Object.assign({ type: 'button', class: 'opb estop', 'aria-pressed': 'false' }, more), h('i'), word);
    function flip() { var t = Date.now(); if (t - at < 250) return; at = t; var on = isIn() ? 0 : 1; set(on); el.show(); note(on); }
    el.addEventListener('pointerdown', function (e) { if (e.button) return; touched = true; flip(); });
    el.addEventListener('keydown', function () { touched = false; });
    el.addEventListener('click', function () { if (touched) { touched = false; return; } flip(); });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    el.show = function () { var on = !!isIn(), w = on ? 'Tap to reset' : 'E-stop'; if (word.textContent === w) return; word.textContent = w; el.classList.toggle('in', on); el.setAttribute('aria-pressed', String(on)); el.setAttribute('aria-label', on ? 'E-stop, pushed in. Tap to reset.' : 'E-stop'); };
    return el;
  };
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
