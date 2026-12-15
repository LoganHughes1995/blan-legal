// Faces for the turnable BLAN logo on the home page. Each face is a small SVG (viewBox 0 0 100 100) drawn on
// top of the steel plate that CSS paints behind it. build.mjs uses blanFace() for the static logo and copies
// this file, followed by logo3d.js, to docs/logo3d.js for the 3D version.
function blanFace(letter, style, uid) {
  var id = 'bl' + uid;
  var font = 'font-family="\'Arial Black\',\'Helvetica Neue\',Impact,Arial,sans-serif" font-weight="900" font-size="72" text-anchor="middle" x="50" y="51" dominant-baseline="central"';
  var t = function (attrs) { return '<text ' + font + ' ' + attrs + '>' + letter + '</text>'; };
  var defs = '<defs><linearGradient id="' + id + 'l" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#e2e4e5"/><stop offset="1" stop-color="#8f969b"/></linearGradient>'
    + '<radialGradient id="' + id + 'b" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stop-color="#eef0f0"/><stop offset="0.55" stop-color="#7d8388"/><stop offset="1" stop-color="#3a3e42"/></radialGradient>'
    + '<clipPath id="' + id + 'c">' + t('') + '</clipPath></defs>';
  var bolt = function (x, y, r) { r = r || 4; return '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 0.8) + '" fill="rgba(0,0,0,.35)"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + 'b)"/><path d="M' + (x - r * 0.55) + ' ' + y + 'h' + (r * 1.1) + '" stroke="rgba(0,0,0,.45)" stroke-width="0.9"/>'; };
  var edge = '<rect x="1.2" y="1.2" width="97.6" height="97.6" rx="5" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.4" stroke-dasharray="17 3 9 2 23 4 11 2"/>';
  var body = '';
  if (style === 'rivet') {
    body = t('fill="rgba(0,0,0,.5)" transform="translate(1.6 2)"') + t('fill="rgba(255,255,255,.28)" transform="translate(-.7 -.7)"') + t('fill="url(#' + id + 'l)"')
      + bolt(10, 10) + bolt(90, 10) + bolt(10, 90) + bolt(90, 90);
  } else if (style === 'stencil') {
    body = t('fill="rgba(255,255,255,.18)" transform="translate(.8 .9)"') + t('fill="#17191b"')
      + '<g clip-path="url(#' + id + 'c)" fill="#5f666b"><rect x="0" y="33" width="100" height="3.4"/><rect x="0" y="62" width="100" height="3.4"/></g>'
      + '<path d="M8 92h22M70 92h22" stroke="rgba(255,255,255,.25)" stroke-width="1.2"/>';
  } else if (style === 'beam') {
    body = t('fill="#2a2e31" stroke="#2a2e31" stroke-width="8" stroke-linejoin="miter"') + t('fill="url(#' + id + 'l)" stroke="#555c61" stroke-width="1.2"')
      + t('fill="none" stroke="rgba(0,0,0,.35)" stroke-width="0.7" transform="translate(0 .2) scale(1 1)" stroke-dasharray="2 3"')
      + bolt(20, 94, 2.4) + bolt(40, 94, 2.4) + bolt(60, 94, 2.4) + bolt(80, 94, 2.4);
  } else if (style === 'laser') {
    body = t('fill="#121416"') + t('fill="none" stroke="rgba(255,140,60,.35)" stroke-width="3"') + t('fill="none" stroke="#ffb46e" stroke-width="1.1" stroke-dasharray="46 1.6"')
      + '<path d="M6 6h7M6 6v7M94 94h-7M94 94v-7" stroke="rgba(255,255,255,.35)" stroke-width="0.9" fill="none"/>';
  } else {
    body = bolt(18, 50) + bolt(82, 50) + '<path d="M30 50h40" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';
  }
  return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + defs + body + edge + '</svg>';
}


// Turnable 3D BLAN logo. Runs after the page has loaded; the static logo in the HTML stays put for anyone with
// reduced motion turned on or a browser without 3D transforms.
(function () {
  var root = document.getElementById('blanlogo');
  if (!root) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var can3d = window.CSS && CSS.supports && CSS.supports('transform-style', 'preserve-3d');
  if (reduce || !can3d) return;

  function rustTexture() {
    var c = document.createElement('canvas'); c.width = c.height = 160;
    var g = c.getContext('2d'); if (!g) return '';
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 220; i++) {
      var x = rnd() * 160, y = rnd() * 160, r = 2 + rnd() * (rnd() < 0.15 ? 22 : 7);
      var grd = g.createRadialGradient(x, y, 0, x, y, r);
      var a = 0.05 + rnd() * 0.16, hue = rnd() < 0.5 ? '150,72,30' : '120,62,34';
      grd.addColorStop(0, 'rgba(' + hue + ',' + a + ')'); grd.addColorStop(1, 'rgba(' + hue + ',0)');
      g.fillStyle = grd; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (var j = 0; j < 500; j++) { g.fillStyle = 'rgba(' + (rnd() < 0.5 ? '255,255,255' : '0,0,0') + ',' + (0.03 + rnd() * 0.06) + ')'; g.fillRect(rnd() * 160, rnd() * 160, 1, 1); }
    try { return c.toDataURL('image/png'); } catch (e) { return ''; }
  }

  function start() {
    var tex = rustTexture();
    if (tex) root.style.setProperty('--rust', 'url(' + tex + ')');
    var styles = ['rivet', 'stencil', 'beam', 'laser'];
    var blocks = [].slice.call(root.querySelectorAll('.blk'));
    var readout = root.querySelector('.blread');
    var idleText = readout ? readout.textContent : '';
    var state = blocks.map(function (b, n) {
      var L = b.getAttribute('data-letter');
      var faces = styles.map(function (s, k) { return '<div class="face f' + k + '">' + blanFace(L, s, n + '' + k) + '</div>'; }).join('')
        + '<div class="face ft">' + blanFace('', 'cap', n + 't') + '</div><div class="face fb">' + blanFace('', 'cap', n + 'b') + '</div>';
      b.innerHTML = '<div class="cube">' + faces + '</div>';
      b.setAttribute('tabindex', '0'); b.setAttribute('role', 'button'); b.setAttribute('aria-label', 'Turn the letter ' + L);
      return { el: b, cube: b.firstChild, ry: 0, rx: 0 };
    });
    root.classList.add('is3d');

    var norm = function (a) { return ((a % 360) + 360) % 360; };
    function show(s, animate) {
      s.cube.style.transition = animate ? '' : 'none';
      s.cube.style.transform = 'rotateX(' + s.rx + 'deg) rotateY(' + s.ry + 'deg)';
    }
    function say(s) { if (readout) readout.textContent = 'Y ' + norm(s.ry).toFixed(1) + '°   X ' + s.rx.toFixed(1) + '°'; }
    function settle(s) { s.ry = Math.round(s.ry / 90) * 90; s.rx = 0; show(s, true); say(s); }

    state.forEach(function (s) {
      var drag = null;
      s.el.addEventListener('pointerdown', function (e) {
        if (e.button && e.button !== 0) return;
        drag = { x: e.clientX, y: e.clientY, ry: s.ry, rx: s.rx, moved: false };
        try { s.el.setPointerCapture(e.pointerId); } catch (_) {}
        root.classList.add('dragging');
      });
      s.el.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
        drag.moved = true;
        s.ry = drag.ry + dx * 0.7;
        s.rx = Math.max(-35, Math.min(35, drag.rx - dy * 0.4));
        show(s, false); say(s);
      });
      var end = function (tap) {
        if (!drag) return;
        if (tap && !drag.moved) s.ry -= 90;
        drag = null; root.classList.remove('dragging'); settle(s);
      };
      s.el.addEventListener('pointerup', function () { end(true); });
      s.el.addEventListener('pointercancel', function () { end(false); });
      s.el.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') s.ry += 90;
        else if (e.key === 'ArrowLeft' || e.key === 'Enter' || e.key === ' ') s.ry -= 90;
        else return;
        e.preventDefault(); settle(s);
      });
    });
    var reset = root.querySelector('.blreset');
    if (reset) {
      reset.hidden = false;
      reset.addEventListener('click', function () { state.forEach(function (s) { s.ry = 0; s.rx = 0; show(s, true); }); if (readout) readout.textContent = idleText; });
    }
  }

  var later = function () { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(start); };
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
})();
