// Rolling slides on the home page. Without this script the slides still show and swipe; this adds the
// automatic rolling (with no sliding motion for people who turned on Reduce Motion), the buttons and the wrap from the last slide back to the first.
// A slide with a gameplay clip starts as a still picture; the clip is fetched when the slides get next to it, plays while
// its slide is showing, and the slide waits for it to run through once. It stores and sends nothing.
(function () {
  var deck = document.getElementById('deck');
  if (!deck) return;
  var track = deck.querySelector('.deck-track'), bar = deck.querySelector('.deck-bar');
  var count = deck.querySelector('.deck-count'), playBtn = deck.querySelector('[data-deck="play"]');
  var n = track.children.length, HOLD = 3000;
  if (n < 2) return;

  // A copy of the first slide sits after the last one, so rolling past the end keeps moving forward.
  var copy = track.children[0].cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.inert = true;
  track.appendChild(copy);

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var playing = true, hover = false, focus = false, touching = false, seen = true, timer = 0, settle = 0;

  function width() { return track.clientWidth || 1; }
  function at() { return Math.round(track.scrollLeft / width()); }
  function jump(i) { track.scrollTo({ left: i * width(), behavior: 'instant' }); }
  function go(i) { track.scrollTo({ left: i * width(), behavior: calm.matches ? 'instant' : 'smooth' }); }
  function next() { if (at() >= n) jump(0); go(at() + 1); }
  function prev() { if (at() <= 0) jump(n); go(at() - 1); }
  function label() { count.textContent = (at() % n + 1) + ' / ' + n; }

  // The gameplay clip. Left alone it follows the slides' own Play / Pause; it waits for a press of its button when the
  // device asks for less motion or less data, or won't start a video by itself (an iPhone in Low Power Mode).
  var clip = track.querySelector('.slide-clip'), clipBtn = null, clipAt = -1, clipWant = null, clipStuck = false;
  function clipOn() { return !!clip && !clip.paused && clip.readyState > 2; }
  function clipWanted() {
    var net = navigator.connection;
    return clipWant === null ? playing && !calm.matches && !(net && net.saveData) : clipWant;
  }
  function clipLabel() {
    var ran = clip.classList.contains('on');
    clipBtn.textContent = clip.paused ? 'Play clip' : 'Pause clip';
    clipBtn.classList.toggle('big', !ran);
    clipBtn.hidden = !ran && !clipStuck && clipWanted();
  }
  function clipSync() {
    if (!clip) return;
    var i = at();
    if (!clip.src && clipWanted() && (i === clipAt || i === clipAt - 1)) { clip.src = clip.getAttribute('data-src'); clip.preload = 'auto'; }
    if (i === clipAt && seen && !document.hidden && clipWanted()) {
      if (clip.paused) { var p = clip.play(); if (p && p.catch) p.catch(function (e) { if (e.name !== 'AbortError') clipStuck = true; clipLabel(); }); }
    } else {
      if (!clip.paused) clip.pause();
      if (i !== clipAt && clip.currentTime) clip.currentTime = 0;
    }
    clipLabel();
  }

  function arm() {
    clearTimeout(timer);
    clipSync();
    if (playing && !hover && !focus && !touching && seen && !document.hidden) timer = setTimeout(function () { next(); arm(); }, clipOn() && at() === clipAt ? Math.max(HOLD, (clip.duration - clip.currentTime) * 1000 || 0) : HOLD);
  }
  function setPlaying(on) {
    playing = on;
    playBtn.setAttribute('aria-label', on ? 'Pause the slides' : 'Play the slides');
    playBtn.querySelector('path').setAttribute('d', on ? 'M9 5v14M15 5v14' : 'M8 5l11 7-11 7z');
    arm();
  }

  track.addEventListener('scroll', function () {
    label();
    clearTimeout(settle);
    settle = setTimeout(function () { if (!touching && at() >= n) jump(0); arm(); }, 160);
  }, { passive: true });
  deck.querySelector('[data-deck="prev"]').addEventListener('click', function () { prev(); arm(); });
  deck.querySelector('[data-deck="next"]').addEventListener('click', function () { next(); arm(); });
  playBtn.addEventListener('click', function () { clipWant = null; setPlaying(!playing); });

  // Hold still only while the mouse is on a slide's button, or someone is touching or tabbing through a slide.
  // Not for the whole slide: it fills so much of the page that the mouse is nearly always on it.
  track.addEventListener('pointerover', function (e) {
    var on = e.pointerType === 'mouse' && !!e.target.closest('.slide-go,.clipbtn');
    if (on !== hover) { hover = on; arm(); }
  });
  track.addEventListener('pointerleave', function () { hover = false; arm(); });
  track.addEventListener('touchstart', function () { touching = true; arm(); }, { passive: true });
  ['touchend', 'touchcancel'].forEach(function (t) { track.addEventListener(t, function () { touching = false; arm(); }, { passive: true }); });
  track.addEventListener('focusin', function (e) { focus = e.target.matches(':focus-visible'); arm(); });
  track.addEventListener('focusout', function () { focus = false; arm(); });
  document.addEventListener('visibilitychange', arm);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; arm(); }, { threshold: 0.4 }).observe(track);

  if (clip && clip.play) {
    clipAt = Array.prototype.indexOf.call(track.children, clip.closest('.slide'));
    clipBtn = clip.parentNode.querySelector('.clipbtn');
    clip.muted = true;
    clip.addEventListener('playing', function () { clip.classList.add('on'); clipStuck = false; clipLabel(); arm(); });
    clip.addEventListener('pause', clipLabel);
    clipBtn.addEventListener('click', function () { clipWant = clip.paused; arm(); });
    window.addEventListener('pageshow', arm);
  } else clip = null;

  // Keep the same slide in view when the window or phone is turned.
  var here = 0, w = width();
  track.addEventListener('scroll', function () { if (width() === w) here = at(); }, { passive: true });
  window.addEventListener('resize', function () { if (width() !== w) { w = width(); jump(here); } });

  bar.hidden = false;
  label();
  setPlaying(playing);
})();
