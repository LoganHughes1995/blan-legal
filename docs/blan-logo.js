/* BLAN Services, LLC interactive logo for the home page.
   Four steel letter blocks, six finishes each. Drag a letter to spin that block (it snaps to 90 degree detents),
   tap a letter to flip it, drag the background to tilt the view, or use the finish buttons, Shuffle and Spin it.
   The page ships a flat steel version of the logo; this script turns it into the 3D one after the page loads.
   With reduced motion it still works, just calmer. In a browser without 3D transforms the flat version stays. No libraries, no requests. */
(function(){
  "use strict";
  var root = document.getElementById('blanlogo');
  if (!root) return;
  if (!(window.CSS && CSS.supports && CSS.supports('transform-style', 'preserve-3d'))) return;
  function $(name){ return root.querySelector('[data-bx="' + name + '"]'); }
  var started = false;
  function go(){
    if (started) return; started = true;
    try { start(); root.classList.add('on'); }
    catch (err) {   /* anything goes wrong: the flat steel logo stays, and the reason is logged for debugging */
      root.classList.remove('on');
      root.setAttribute('data-bx-error', String(err && err.message || err).slice(0, 200));
      if (window.console && console.error) console.error('BLAN logo could not start:', err);
    }
  }
  function later(){ setTimeout(go, 120); }
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  setTimeout(go, 4000);   /* don't wait forever on a slow image */

  function start(){
  var stage   = $('stage');
  var mark    = $('mark');
  var gizmo   = $('gizmo');
  var shadow  = $('shadow');
  var selEl   = $('sel');
  var hitsEl  = $('hits');
  var viewName= $('viewName');
  var viewSub = $('viewSub');
  var axX     = $('axX');
  var axY     = $('axY');
  var statusEl= $('status');
  var hint    = $('hint');
  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); /* calmer: no intro spin, sway or embers */

  /* ---------- faces: each side of every block is a different trade finish ---------- */
  var FACE_DEFS = [
    { f:'front',  t:'',                 name:'MACHINED STEEL', pose:[0, 0] },
    { f:'right',  t:'rotateY(90deg)',   name:'STENCIL SPRAY',  pose:[0, -90] },
    { f:'back',   t:'rotateY(180deg)',  name:'CAST IRON',      pose:[0, 180] },
    { f:'left',   t:'rotateY(-90deg)',  name:'DIAMOND PLATE',  pose:[0, 90] },
    { f:'top',    t:'rotateX(90deg)',   name:'HAZARD STRIPE',  pose:[-90, 0] },
    { f:'bottom', t:'rotateX(-90deg)',  name:'ENGRAVED ALLOY', pose:[90, 0] }
  ];
  var POSES = {};
  FACE_DEFS.forEach(function(fd){ POSES[fd.f] = fd.pose; });
  var FACE_NAME = {};
  FACE_DEFS.forEach(function(fd){ FACE_NAME[fd.f] = fd.name; });

  var NORMALS = {
    front:[0,0,1], back:[0,0,-1], right:[1,0,0],
    left:[-1,0,0], top:[0,-1,0], bottom:[0,1,0]
  };
  var FACE_UP = {
    front:[0,-1,0], back:[0,-1,0], right:[0,-1,0],
    left:[0,-1,0], top:[0,0,-1], bottom:[0,0,1]
  };

  /* rotation helpers (CSS matrices, y-down) */
  function applyRy(v, deg){
    var r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    return [v[0]*c + v[2]*s, v[1], -v[0]*s + v[2]*c];
  }
  function applyRx(v, deg){
    var r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    return [v[0], v[1]*c - v[2]*s, v[1]*s + v[2]*c];
  }
  function applyRz(v, deg){
    var r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    return [v[0]*c - v[1]*s, v[0]*s + v[1]*c, v[2]];
  }
  function nearestEquiv(current, desired){
    var base = ((desired % 360) + 360) % 360;
    var k = Math.round((current - base) / 360);
    return base + 360 * k;
  }
  function dominantFace(rx, ry){
    var best = 'front', bz = -2;
    for (var k in NORMALS){
      var n = applyRx(applyRy(NORMALS[k], ry), rx);
      if (n[2] > bz){ bz = n[2]; best = k; }
    }
    return best;
  }
  /* pick the in-plane roll (multiple of 90) that leaves the showing face's letter upright */
  function uprightRoll(tx, ty, currentZ){
    var f = dominantFace(tx, ty);
    var up = applyRx(applyRy(FACE_UP[f], ty), tx);
    var bestZ = 0, bestScore = -2;
    [0, 90, 180, 270].forEach(function(cand){
      var z = nearestEquiv(currentZ, cand);
      var u = applyRz(up, z);
      var score = -u[1] - Math.abs(u[0]) * 0.5;
      if (score > bestScore){ bestScore = score; bestZ = z; }
    });
    return bestZ;
  }

  /* ---------- build the four blocks + hit targets ---------- */
  var LETTERS = ['B','L','A','N'];
  var cubes = [];
  LETTERS.forEach(function(letter, i){
    var cube = document.createElement('div');
    cube.className = 'cube';
    var faceEls = {};
    FACE_DEFS.forEach(function(fd, fi){
      var face = document.createElement('div');
      face.className = 'face';
      face.setAttribute('data-f', fd.f);
      face.style.transform = (fd.t ? fd.t + ' ' : '') + 'translateZ(calc(var(--bs) / 2))';
      var l = document.createElement('span');
      l.className = 'ltr'; l.textContent = letter;
      face.appendChild(l);
      ['tl','tr','bl','br'].forEach(function(p){
        var r = document.createElement('span');
        r.className = 'rv ' + p;
        face.appendChild(r);
      });
      var spec = document.createElement('span');
      spec.className = 'spec';
      spec.textContent = '0' + (fi + 1) + ' · ' + fd.name;
      face.appendChild(spec);
      cube.appendChild(face);
      faceEls[fd.f] = face;
    });
    mark.appendChild(cube);

    var hit = document.createElement('button');
    hit.className = 'hit';
    hit.type = 'button';
    hit.setAttribute('data-i', String(i));
    hit.setAttribute('aria-label', 'Spin the ' + letter + ' block');
    hit.style.transform = 'translateX(calc(var(--bs) * ' + ((i - 1.5) * 1.42).toFixed(3) + '))';
    hitsEl.appendChild(hit);

    cubes.push({
      el: cube, hit: hit, faceEls: faceEls,
      letter: letter, off: (i - 1.5) * 1.42,
      rx: reduced ? 0 : -32, ry: reduced ? 0 : 58, rz: 0,
      vx: 0, vy: 0, vz: 0, tx: 0, ty: 0, tz: 0,
      mode: reduced ? 'idle' : 'snap', freeAxis: 'y',
      delay: reduced ? 0 : i * 7, announce: true
    });
  });

  /* ---------- group view tilt: hard-clamped, can never flip the row ---------- */
  var HOME_GX = -10, HOME_GY = -14;
  var gX = HOME_GX, gY = HOME_GY;
  var GX_MIN = -30, GX_MAX = 16, GY_MIN = -34, GY_MAX = 34;
  function clampGroup(){
    if (gX < GX_MIN) gX = GX_MIN; if (gX > GX_MAX) gX = GX_MAX;
    if (gY < GY_MIN) gY = GY_MIN; if (gY > GY_MAX) gY = GY_MAX;
  }

  var activeIdx = -1;
  var interacted = false;
  function markInteracted(){
    if (!interacted){ interacted = true; hint.classList.add('gone'); }
  }
  function setActive(i){
    activeIdx = i;
    selEl.classList.add('on');
    selEl.style.transform =
      'translateX(calc(var(--bs) * ' + cubes[i].off.toFixed(3) + ')) translateY(calc(var(--bs) * .82))';
  }

  /* ---------- per-cube motion ---------- */
  function snapCube(c){
    c.tx = Math.round(c.rx / 90) * 90;
    c.ty = Math.round(c.ry / 90) * 90;
    c.tz = uprightRoll(c.tx, c.ty, c.rz);
    c.mode = 'snap'; c.announce = true;
  }
  function poseCube(c, pose){
    c.tx = nearestEquiv(c.rx, pose[0]);
    c.ty = nearestEquiv(c.ry, pose[1]);
    c.tz = uprightRoll(c.tx, c.ty, c.rz);
    c.mode = 'snap'; c.announce = true;
  }
  function stepCube(c, dRx, dRy){
    c.tx = nearestEquiv(c.rx, Math.round(c.rx / 90) * 90 + dRx);
    c.ty = nearestEquiv(c.ry, Math.round(c.ry / 90) * 90 + dRy);
    c.tz = uprightRoll(c.tx, c.ty, c.rz);
    c.mode = 'snap'; c.announce = true;
  }
  function stepCubePhysics(c){
    if (c.mode === 'free'){
      if (c.freeAxis === 'y'){
        c.ry += c.vy; c.vy *= 0.95;
        if (Math.abs(c.vy) < 0.55) snapCube(c);
      } else {
        c.rx += c.vx; c.vx *= 0.95;
        if (Math.abs(c.vx) < 0.55) snapCube(c);
      }
    } else if (c.mode === 'snap'){
      if (c.delay > 0){ c.delay--; return; }
      c.vx += (c.tx - c.rx) * 0.065;
      c.vy += (c.ty - c.ry) * 0.065;
      c.vz += (c.tz - c.rz) * 0.065;
      c.vx *= 0.72; c.vy *= 0.72; c.vz *= 0.72;
      c.rx += c.vx; c.ry += c.vy; c.rz += c.vz;
      if (Math.abs(c.tx - c.rx) < 0.08 && Math.abs(c.ty - c.ry) < 0.08 && Math.abs(c.tz - c.rz) < 0.08 &&
          Math.abs(c.vx) < 0.08 && Math.abs(c.vy) < 0.08 && Math.abs(c.vz) < 0.08){
        c.rx = c.tx; c.ry = c.ty; c.rz = c.tz;
        c.vx = c.vy = c.vz = 0;
        c.mode = 'idle';
        if (c.announce){ c.announce = false; clunkAt(c); }
      }
    }
  }

  /* ---------- audio: synthesized detent clunk ---------- */
  var AC = null, muted = false, noiseBuf = null, lastClunkAt = 0;
  function ensureAudio(){
    if (!AC){
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      AC = new Ctx();
      noiseBuf = AC.createBuffer(1, AC.sampleRate * 0.25, AC.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (AC.state === 'suspended') AC.resume();
  }
  function clunkSound(){
    if (!AC || muted) return;
    var now = performance.now();
    if (now - lastClunkAt < 55) return;
    lastClunkAt = now;
    var t = AC.currentTime;
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(110, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.16);
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    o.connect(g); g.connect(AC.destination);
    o.start(t); o.stop(t + 0.22);
    var src = AC.createBufferSource(); src.buffer = noiseBuf;
    var bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2100; bp.Q.value = 1.1;
    var g2 = AC.createGain();
    g2.gain.setValueAtTime(0.16, t);
    g2.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    src.connect(bp); bp.connect(g2); g2.connect(AC.destination);
    src.start(t); src.stop(t + 0.09);
    var o2 = AC.createOscillator(), g3 = AC.createGain();
    o2.type = 'triangle'; o2.frequency.value = 340;
    g3.gain.setValueAtTime(0.045, t + 0.01);
    g3.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    o2.connect(g3); g3.connect(AC.destination);
    o2.start(t + 0.01); o2.stop(t + 0.3);
  }
  var soundBtn = $('soundBtn');
  soundBtn.addEventListener('click', function(){
    ensureAudio();
    muted = !muted;
    soundBtn.classList.toggle('muted', muted);
    soundBtn.setAttribute('aria-pressed', String(!muted));
  });

  /* ---------- particles: embers + per-block snap bursts ---------- */
  var cv = $('fx'), ctx = cv.getContext('2d');
  var W = 0, H = 0, DPR = 1, bsPx = 90;
  function resize(){
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = stage.clientWidth; H = stage.clientHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (cubes.length && cubes[0].el.offsetWidth) bsPx = cubes[0].el.offsetWidth;
  }
  window.addEventListener('resize', resize);
  var embers = [], sparks = [];
  function newEmber(seed){
    return {
      x: Math.random() * W,
      y: seed ? Math.random() * H : H + 6,
      vy: -(0.25 + Math.random() * 0.55),
      sway: Math.random() * Math.PI * 2,
      sw: 0.3 + Math.random() * 0.9,
      r: 0.7 + Math.random() * 1.7,
      a: 0.25 + Math.random() * 0.5,
      ph: Math.random() * Math.PI * 2
    };
  }
  for (var e = 0; e < (reduced ? 0 : 26); e++) embers.push(newEmber(true));
  function burstAt(cx, cy){
    var n = reduced ? 8 : 26;
    for (var i = 0; i < n; i++){
      var ang = Math.random() * Math.PI * 2;
      var sp = 0.8 + Math.random() * 4.4;
      sparks.push({
        x: cx + (Math.random() - 0.5) * bsPx * 0.7,
        y: cy + (Math.random() - 0.5) * bsPx * 0.5,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.4,
        life: 34 + Math.random() * 30, age: 0,
        r: 0.8 + Math.random() * 1.9,
        hue: 22 + Math.random() * 22
      });
    }
  }
  var frameNo = 0;
  function drawFx(){
    ctx.clearRect(0, 0, W, H);
    frameNo++;
    var i, p;
    for (i = 0; i < embers.length; i++){
      p = embers[i];
      p.y += p.vy; p.sway += 0.012;
      p.x += Math.sin(p.sway) * p.sw * 0.4;
      if (p.y < -8){ embers[i] = newEmber(false); continue; }
      var flick = 0.65 + 0.35 * Math.sin(frameNo * 0.11 + p.ph);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,' + (120 + Math.floor(60 * flick)) + ',40,' + (p.a * flick).toFixed(3) + ')';
      ctx.fill();
    }
    for (i = sparks.length - 1; i >= 0; i--){
      p = sparks[i];
      p.age++;
      if (p.age > p.life){ sparks.splice(i, 1); continue; }
      p.vy += 0.075; p.vx *= 0.985; p.vy *= 0.99;
      p.x += p.vx; p.y += p.vy;
      var k = 1 - p.age / p.life;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * k + 0.3, 0, Math.PI * 2);
      ctx.fillStyle = 'hsla(' + p.hue + ', 96%, ' + (52 + 26 * k) + '%, ' + (0.9 * k).toFixed(3) + ')';
      ctx.fill();
    }
  }

  /* ---------- clunk feedback at one block ---------- */
  function clunkAt(c){
    burstAt(W / 2 + c.off * bsPx, H * 0.54);
    clunkSound();
    statusEl.classList.remove('flash');
    void statusEl.offsetWidth;
    statusEl.classList.add('flash');
  }

  /* ---------- HUD ---------- */
  function fmt(v){
    var n = ((v % 360) + 360) % 360;
    if (n > 180) n -= 360;
    var s = Math.abs(Math.round(n));
    return (n < 0 ? '-' : '+') + ('00' + s).slice(-3) + '°';
  }
  var lastViewKey = '', lastLocked = null;
  function updateHud(){
    var c = activeIdx >= 0 ? cubes[activeIdx] : null;
    /* dominant face of the active block, group tilt folded in */
    var f = 'front';
    if (c){
      var best = 'front', bz = -2;
      for (var k in NORMALS){
        var n = applyRz(applyRx(applyRy(NORMALS[k], c.ry), c.rx), c.rz);
        n = applyRx(applyRy(n, gY), gX);
        if (n[2] > bz){ bz = n[2]; best = k; }
      }
      f = best;
    }
    var key = c ? (c.letter + ':' + f) : 'none';
    if (key !== lastViewKey){
      lastViewKey = key;
      if (c){
        viewName.textContent = 'BLOCK ' + c.letter;
        viewSub.textContent = 'FACE · ' + FACE_NAME[f];
      } else {
        viewName.textContent = 'BLAN';
        viewSub.textContent = 'FOUR BLOCKS · SIX FACES EACH';
      }
    }
    axX.textContent = fmt(c ? c.rx : gX);
    axY.textContent = fmt(c ? c.ry : gY);
    var locked = true;
    for (var i = 0; i < cubes.length; i++) if (cubes[i].mode !== 'idle') locked = false;
    if (drag) locked = false;
    if (locked !== lastLocked){
      lastLocked = locked;
      statusEl.textContent = locked ? 'DETENT · LOCKED' : 'DETENT · FREE';
      statusEl.classList.toggle('free', !locked);
    }
  }

  /* ---------- render ---------- */
  var LIGHT = (function(){
    var l = [0.35, -0.72, 0.6], m = Math.sqrt(l[0]*l[0] + l[1]*l[1] + l[2]*l[2]);
    return [l[0]/m, l[1]/m, l[2]/m];
  })();
  function render(){
    mark.style.transform = 'rotateX(' + gX.toFixed(2) + 'deg) rotateY(' + gY.toFixed(2) + 'deg)';
    gizmo.style.transform = 'rotateX(' + gX.toFixed(2) + 'deg) rotateY(' + gY.toFixed(2) + 'deg)';
    for (var ci = 0; ci < cubes.length; ci++){
      var c = cubes[ci];
      c.el.style.transform =
        'translateX(calc(var(--bs) * ' + c.off.toFixed(3) + ')) ' +
        'rotateZ(' + c.rz.toFixed(2) + 'deg) rotateX(' + c.rx.toFixed(2) + 'deg) rotateY(' + c.ry.toFixed(2) + 'deg)';
      for (var k in NORMALS){
        var n = applyRz(applyRx(applyRy(NORMALS[k], c.ry), c.rx), c.rz);
        n = applyRx(applyRy(n, gY), gX);
        var d = n[0]*LIGHT[0] + n[1]*LIGHT[1] + n[2]*LIGHT[2];
        var b = (0.34 + 0.78 * Math.max(0, d)).toFixed(3);
        c.faceEls[k].style.filter = 'brightness(' + b + ')';
      }
    }
    var flat = Math.abs(Math.cos(gX * Math.PI / 180));
    shadow.style.opacity = (0.4 + 0.45 * flat).toFixed(3);
    updateHud();
  }

  /* ---------- main loop ---------- */
  function frame(){
    for (var i = 0; i < cubes.length; i++) stepCubePhysics(cubes[i]);
    if (!interacted && !reduced && !drag){
      /* gentle attract sway — group tilt only, and only before first touch.
         It never touches the blocks, so it can never undo a set letter. */
      var t = performance.now() * 0.0004;
      gY = HOME_GY + Math.sin(t) * 5;
      gX = HOME_GX + Math.cos(t * 0.7) * 3;
    }
    render();
    drawFx();
    if (visible) requestAnimationFrame(frame); else running = false;
  }

  /* ---------- input: per-letter drag is the star ---------- */
  var drag = null;
  stage.addEventListener('pointerdown', function(ev){
    ensureAudio();
    var hitEl = ev.target && ev.target.closest ? ev.target.closest('.hit') : null;
    if (hitEl){
      markInteracted();
      var idx = parseInt(hitEl.getAttribute('data-i'), 10);
      var c = cubes[idx];
      setActive(idx);
      c.mode = 'drag'; c.vx = c.vy = c.vz = 0; c.delay = 0;
      drag = { type:'cube', c: c, axis: null,
               startX: ev.clientX, startY: ev.clientY,
               lastX: ev.clientX, lastY: ev.clientY,
               sumX: 0, sumY: 0, t0: performance.now() };
    } else {
      drag = { type:'group', lastX: ev.clientX, lastY: ev.clientY };
    }
    if (stage.setPointerCapture) { try { stage.setPointerCapture(ev.pointerId); } catch (err) {} }
  });
  stage.addEventListener('pointermove', function(ev){
    if (!drag) return;
    var dx = ev.clientX - drag.lastX, dy = ev.clientY - drag.lastY;
    drag.lastX = ev.clientX; drag.lastY = ev.clientY;
    if (drag.type === 'group'){
      markInteracted();
      gY += dx * 0.28;
      gX += -dy * 0.28;
      clampGroup();
      return;
    }
    var c = drag.c;
    drag.sumX += dx; drag.sumY += dy;
    if (!drag.axis && Math.max(Math.abs(drag.sumX), Math.abs(drag.sumY)) > 9){
      drag.axis = Math.abs(drag.sumX) >= Math.abs(drag.sumY) ? 'y' : 'x';
    }
    if (drag.axis === 'y'){
      var sy = dx * 0.42;
      c.ry += sy;
      c.vy = c.vy * 0.6 + sy * 0.4;
    } else if (drag.axis === 'x'){
      var sx = -dy * 0.42;
      c.rx += sx;
      c.vx = c.vx * 0.6 + sx * 0.4;
    }
  });
  function endDrag(){
    if (!drag) return;
    var d = drag; drag = null;
    if (d.type === 'group') return;
    var c = d.c;
    var dist = Math.max(Math.abs(d.sumX), Math.abs(d.sumY));
    var dt = performance.now() - d.t0;
    if (!d.axis && dist < 8 && dt < 400){
      stepCube(c, 0, 90);            /* tap = flip this block 90° */
      return;
    }
    if (d.axis){
      c.freeAxis = d.axis;
      if (d.axis === 'y') c.vy *= 2.1; else c.vx *= 2.1;
      var v = d.axis === 'y' ? c.vy : c.vx;
      if (Math.abs(v) > 1.1){ c.mode = 'free'; }
      else snapCube(c);
    } else {
      snapCube(c);
    }
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  /* keyboard / focus flips on the hit targets */
  cubes.forEach(function(c, i){
    c.hit.addEventListener('keydown', function(ev){
      if (ev.key === 'Enter' || ev.key === ' '){
        ev.preventDefault();
        ensureAudio(); markInteracted(); setActive(i);
        stepCube(c, 0, 90);
      }
    });
    c.hit.addEventListener('focus', function(){ setActive(i); });
  });

  /* ---------- buttons: set every block to a finish, shuffle, spin ---------- */
  $('poseRow').addEventListener('click', function(ev){
    var btn = ev.target && ev.target.closest ? ev.target.closest('[data-pose]') : null;
    if (!btn) return;
    ensureAudio(); markInteracted();
    var pose = POSES[btn.getAttribute('data-pose')];
    cubes.forEach(function(c, i){ c.delay = i * 5; poseCube(c, pose); });
  });
  $('btnShuffle').addEventListener('click', function(){
    ensureAudio(); markInteracted();
    cubes.forEach(function(c, i){
      c.delay = i * 5;
      var fd = FACE_DEFS[Math.floor(Math.random() * FACE_DEFS.length)];
      poseCube(c, fd.pose);
    });
  });
  $('btnSpin').addEventListener('click', function(){
    ensureAudio(); markInteracted();
    cubes.forEach(function(c, i){
      setTimeout(function(){
        if (c.mode === 'drag') return;
        c.freeAxis = Math.random() < 0.5 ? 'y' : 'x';
        var v = (reduced ? 9 : 19 + Math.random() * 11) * (Math.random() < 0.5 ? -1 : 1);
        if (c.freeAxis === 'y'){ c.vy = v; c.vx = 0; } else { c.vx = v; c.vy = 0; }
        c.mode = 'free';
      }, i * 110);
    });
  });
  root.addEventListener('keydown', function(ev){
    var c = null;
    if (ev.key >= '1' && ev.key <= '4'){
      setActive(parseInt(ev.key, 10) - 1);
      markInteracted();
      return;
    }
    if (activeIdx < 0) {
      if (ev.key.indexOf('Arrow') === 0) setActive(0); else return;
    }
    c = cubes[activeIdx];
    var handled = true;
    if (ev.key === 'ArrowRight') stepCube(c, 0, 90);
    else if (ev.key === 'ArrowLeft') stepCube(c, 0, -90);
    else if (ev.key === 'ArrowUp') stepCube(c, -90, 0);
    else if (ev.key === 'ArrowDown') stepCube(c, 90, 0);
    else handled = false;
    if (handled){ ev.preventDefault(); ensureAudio(); markInteracted(); }
  });

  /* ---------- go ---------- */
  /* only animate while the logo is on screen, so the rest of the page stays smooth */
  var visible = true, running = true;
  if ('IntersectionObserver' in window){
    new IntersectionObserver(function(entries){
      visible = entries[entries.length - 1].isIntersecting;
      if (visible && !running){ running = true; resize(); requestAnimationFrame(frame); }
    }).observe(root);
  }
  resize();
  render();
  requestAnimationFrame(frame);
  }
})();
