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
