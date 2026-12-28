/* Mash Heads: the pictures. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Every picture is drawn here in a 100 by 100 box, so any critter goes with any job.
   Backwoods layers, back to front: job.back, critter.body, job.body, critter.head, job.face, job.hat, critter.over, job.hand. */
(function (root) {
  'use strict';
  var INK = '#2a2018';
  var g = function (inner, extra) { return '<g stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" ' + (extra || '') + '>' + inner + '</g>'; };
  var eyes = function (x, y, r) {
    r = r || 5.2;
    return [50 - x, 50 + x].map(function (cx) {
      return '<circle cx="' + cx + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke-width="1.6"/><circle cx="' + (cx + 0.6) + '" cy="' + (y + 0.8) + '" r="' + (r * 0.55).toFixed(1) + '" fill="' + INK + '" stroke="none"/><circle cx="' + (cx + 1.8) + '" cy="' + (y - 1) + '" r="' + (r * 0.2).toFixed(1) + '" fill="#fff" stroke="none"/>';
    }).join('');
  };
  var TORSO = 'M13 101 Q13 71 50 71 Q87 71 87 101Z';
  var torso = function (fill) { return '<path d="' + TORSO + '" fill="' + fill + '"/>'; };

  var CRITTERS = {
    bear: {
      body: torso('#4a3527') + '<path d="M34 101 Q34 81 50 81 Q66 81 66 101Z" fill="#6a4d38" stroke="none"/>',
      head: '<circle cx="26" cy="34" r="8.5" fill="#4a3527"/><circle cx="74" cy="34" r="8.5" fill="#4a3527"/><circle cx="26" cy="35" r="4" fill="#a97c55" stroke="none"/><circle cx="74" cy="35" r="4" fill="#a97c55" stroke="none"/><ellipse cx="50" cy="50" rx="27" ry="24" fill="#4a3527"/><ellipse cx="50" cy="60" rx="14.5" ry="10.5" fill="#cf9f6c" stroke-width="1.4"/><ellipse cx="50" cy="54.5" rx="5.6" ry="3.8" fill="' + INK + '" stroke="none"/><path d="M50 58 V62 M43.5 62.5 Q47 66.5 50 62.5 Q53 66.5 56.5 62.5" fill="none" stroke-width="1.8"/>' + eyes(11, 44)
    },
    raccoon: {
      body: '<path d="M20 98 Q2 92 6 70 Q8 60 16 62 Q22 66 18 76 Q18 86 30 90Z" fill="#8f9594"/><path d="M6.5 70 L18.5 73 M7 81 L20 80" stroke="#35312f" stroke-width="5" stroke-linecap="butt"/>' + torso('#8f9594') + '<path d="M34 101 Q34 81 50 81 Q66 81 66 101Z" fill="#d9dad4" stroke="none"/>',
      head: '<path d="M27 42 L20 20 L42 30Z" fill="#8f9594"/><path d="M73 42 L80 20 L58 30Z" fill="#8f9594"/><path d="M28 36 L24.5 25.5 L35 30.5Z" fill="#35312f" stroke="none"/><path d="M72 36 L75.5 25.5 L65 30.5Z" fill="#35312f" stroke="none"/><path d="M50 26 Q70 26 75 44 Q84 54 72 62 Q62 74 50 74 Q38 74 28 62 Q16 54 25 44 Q30 26 50 26Z" fill="#9ea3a1"/><path d="M50 36 Q36 32 27 45 Q23 53 31 57 Q42 58 50 48 Q58 58 69 57 Q77 53 73 45 Q64 32 50 36Z" fill="#35312f" stroke="none"/><path d="M29 40 Q38 32 47 37" stroke="#f4f1e8" stroke-width="4" fill="none"/><path d="M71 40 Q62 32 53 37" stroke="#f4f1e8" stroke-width="4" fill="none"/><ellipse cx="50" cy="62" rx="12" ry="9.5" fill="#f4f1e8" stroke-width="1.2"/><ellipse cx="50" cy="56.5" rx="4.8" ry="3.4" fill="' + INK + '" stroke="none"/><path d="M50 60 V63.5 M44.5 64 Q47.5 67 50 64 Q52.5 67 55.5 64" fill="none" stroke-width="1.7"/>' + eyes(12, 47, 4.8)
    },
    buck: {
      body: torso('#b98148') + '<path d="M36 101 Q36 78 50 78 Q64 78 64 101Z" fill="#f0e2c6" stroke="none"/>',
      head: ['M37 32 Q24 28 16 14 M22.5 22 Q20 12 24 4 M29 27.5 Q30 18 34 11', 'M63 32 Q76 28 84 14 M77.5 22 Q80 12 76 4 M71 27.5 Q70 18 66 11'].map(function (d) { return '<path d="' + d + '" fill="none" stroke-width="7"/><path d="' + d + '" fill="none" stroke="#efdcae" stroke-width="3.6"/>'; }).join('') +
        '<path d="M34 40 Q18 30 9 38 Q14 50 34 50Z" fill="#b98148"/><path d="M66 40 Q82 30 91 38 Q86 50 66 50Z" fill="#b98148"/><path d="M31 42 Q21 36 14 39 Q19 46 31 47Z" fill="#eec9a5" stroke="none"/><path d="M69 42 Q79 36 86 39 Q81 46 69 47Z" fill="#eec9a5" stroke="none"/><path d="M50 26 Q69 26 69 46 Q69 56 63 66 Q58 74 50 74 Q42 74 37 66 Q31 56 31 46 Q31 26 50 26Z" fill="#c58d52"/><ellipse cx="50" cy="65" rx="11.5" ry="8.5" fill="#f6ead2" stroke-width="1.2"/><ellipse cx="50" cy="60" rx="6" ry="4" fill="' + INK + '" stroke="none"/><path d="M45 67.5 Q50 71 55 67.5" fill="none" stroke-width="1.7"/>' + eyes(9.5, 46)
    },
    owl: {
      body: torso('#b9592b') + '<path d="M32 101 Q32 79 50 79 Q68 79 68 101Z" fill="#f0d9b0" stroke="none"/><path d="M41 86 l3 3 3-3 M53 86 l3 3 3-3 M47 93 l3 3 3-3" fill="none" stroke="#b9592b" stroke-width="2"/>',
      head: '<path d="M26 44 L17 17 L42 29Z" fill="#b9592b"/><path d="M74 44 L83 17 L58 29Z" fill="#b9592b"/><ellipse cx="50" cy="50" rx="28" ry="24" fill="#b9592b"/><circle cx="38" cy="48" r="13" fill="#f0d9b0" stroke="none"/><circle cx="62" cy="48" r="13" fill="#f0d9b0" stroke="none"/><circle cx="38" cy="47" r="8.6" fill="#ffc93c" stroke-width="1.7"/><circle cx="62" cy="47" r="8.6" fill="#ffc93c" stroke-width="1.7"/><circle cx="38.6" cy="47.5" r="4.3" fill="' + INK + '" stroke="none"/><circle cx="62.6" cy="47.5" r="4.3" fill="' + INK + '" stroke="none"/><circle cx="40.2" cy="45.8" r="1.4" fill="#fff" stroke="none"/><circle cx="64.2" cy="45.8" r="1.4" fill="#fff" stroke="none"/><path d="M45 54 Q50 51 55 54 L50 65Z" fill="#e0a93b" stroke-width="1.6"/>'
    },
    trout: {
      body: '<path d="M18 92 L2 76 L6 98Z" fill="#e08a72"/><path d="M82 92 L98 76 L94 98Z" fill="#e08a72"/>' + torso('#5f918c') + '<path d="M33 101 Q33 79 50 79 Q67 79 67 101Z" fill="#f3e6d2" stroke="none"/>',
      head: '<path d="M50 14 Q60 16 64 30 H36 Q40 16 50 14Z" fill="#e08a72"/><path d="M50 25 Q76 27 77 54 Q77 77 50 77 Q23 77 23 54 Q24 27 50 25Z" fill="#5f918c"/><path d="M26.5 63 Q32 75.4 50 75.4 Q68 75.4 73.5 63 Q62 52 50 52 Q38 52 26.5 63Z" fill="#f3e6d2" stroke="none"/><path d="M24.4 52 Q31 52 35 58 L29 65 Q24.5 60 24.4 52Z M75.6 52 Q69 52 65 58 L71 65 Q75.5 60 75.6 52Z" fill="#e87f86" stroke="none"/><g fill="' + INK + '" stroke="none"><circle cx="43" cy="33" r="1.7"/><circle cx="57" cy="33" r="1.7"/><circle cx="50" cy="39" r="1.7"/><circle cx="34" cy="37" r="1.5"/><circle cx="66" cy="37" r="1.5"/></g><ellipse cx="50" cy="63" rx="13" ry="7" fill="#e87f86"/><ellipse cx="50" cy="63" rx="7.6" ry="3" fill="#6d2430" stroke="none"/>' + eyes(16, 47, 5.8)
    },
    frog: {
      hat: 'translate(3 3.5) scale(.94)',
      body: torso('#6f9f35') + '<path d="M32 101 Q32 79 50 79 Q68 79 68 101Z" fill="#eef0b8" stroke="none"/>',
      head: '<path d="M50 33 Q72 33 79 50 Q85 64 72 70 Q62 75 50 75 Q38 75 28 70 Q15 64 21 50 Q28 33 50 33Z" fill="#7cb03c"/><path d="M24 62 Q31 73.6 50 73.6 Q69 73.6 76 62 Q62 67 50 67 Q38 67 24 62Z" fill="#eef0b8" stroke="none"/><path d="M21.5 58 Q35 67 50 67 Q65 67 78.5 58" fill="none"/><circle cx="46.5" cy="54" r="1.3" fill="' + INK + '" stroke="none"/><circle cx="53.5" cy="54" r="1.3" fill="' + INK + '" stroke="none"/>',
      over: [30, 70].map(function (x) { return '<circle cx="' + x + '" cy="39" r="10.5" fill="#7cb03c"/><circle cx="' + x + '" cy="38.5" r="7.2" fill="#ffd76a" stroke-width="1.6"/><ellipse cx="' + x + '" cy="39" rx="4.6" ry="3.3" fill="' + INK + '" stroke="none"/><circle cx="' + (x + 1.8) + '" cy="37.6" r="1.1" fill="#fff" stroke="none"/>'; }).join('')
    }
  };

  var JOBS = {
    fisher: {
      body: '<path d="M15 101 Q14 76 36 72.5 L44 101Z" fill="#c9b276"/><path d="M85 101 Q86 76 64 72.5 L56 101Z" fill="#c9b276"/><rect x="22" y="86" width="13" height="10" rx="2" fill="#ab9355" stroke-width="1.6"/><path d="M22 90 H35" stroke-width="1.4"/>',
      hat: '<path d="M33 27 L36 11 Q50 5 64 11 L67 27Z" fill="#b5a262"/><path d="M33.4 25 L34.6 18.6 Q50 14.6 65.4 18.6 L66.6 25 Q50 22 33.4 25Z" fill="#7a6a38" stroke="none"/><path d="M20 33 Q24 24 34 25 Q50 21 66 25 Q76 24 80 33 Q66 28.5 50 28.5 Q34 28.5 20 33Z" fill="#b5a262"/><path d="M40 17 l-4-4 M40 17 l-5.5 0 M40 17 l-3 4" stroke="#e0402e" stroke-width="2.6"/><path d="M59 17 l4-4 M59 17 l5.5 0 M59 17 l3 4" stroke="#ffd23f" stroke-width="2.6"/>',
      hand: '<path d="M80 100 Q92 60 86 5" fill="none" stroke-width="5"/><path d="M80 100 Q92 60 86 5" fill="none" stroke="#a5622f" stroke-width="2"/><path d="M86 5 Q97 14 95 40" fill="none" stroke-width="1.2"/><circle cx="85" cy="82" r="6.5" fill="#d9d4c6"/><circle cx="85" cy="82" r="2" fill="' + INK + '" stroke="none"/><path d="M95 40 l-4 6 M95 40 l4 6 M95 40 v8" stroke="#e0402e" stroke-width="2.4"/>'
    },
    warden: {
      body: torso('#5d6f45') + '<path d="M50 74 L37 72.4 L43 86Z M50 74 L63 72.4 L57 86Z" fill="#74895a"/><path d="M47 77 H53 L55 97 L50 101 L45 97Z" fill="#33402a" stroke-width="1.6"/><rect x="21" y="87" width="14" height="11" rx="2" fill="#4c5b38" stroke-width="1.6"/>',
      hat: '<path d="M34 27 Q31 9 42 7 Q46 7 50 11 Q54 7 58 7 Q69 9 66 27Z" fill="#8a5f35"/><path d="M33.6 26.5 L33.4 20.6 Q50 25 66.6 20.6 L66.4 26.5Z" fill="#3a2617" stroke="none"/><ellipse cx="50" cy="28.5" rx="33" ry="5.4" fill="#8a5f35"/><circle cx="50" cy="22" r="2.6" fill="#ffd23f" stroke-width="1.2"/>',
      hand: '<path d="M73 76.5 l3.4 6.2 7 1.2 -4.9 5.1 1 7 -6.5 -3 -6.5 3 1 -7 -4.9 -5.1 7 -1.2Z" fill="#ffd23f"/>'
    },
    lumber: {
      body: torso('#b8352a') + '<path d="M26.5 76 V101 M39 73 V101 M61 73 V101 M73.5 76 V101" stroke="#3a1512" stroke-width="4" stroke-linecap="butt" opacity=".75"/><path d="M17 86 H83 M14 96 H86" stroke="#3a1512" stroke-width="4" stroke-linecap="butt" opacity=".75"/><path d="M50 75 L38 72 L43 84Z M50 75 L62 72 L57 84Z" fill="#cf4a3c"/>',
      hat: '<circle cx="50" cy="7" r="5" fill="#f4e6c8"/><path d="M27 29 Q27 9 50 9 Q73 9 73 29Z" fill="#c23a2d"/><path d="M38 12 Q35 18 35 24 M50 10 V24 M62 12 Q65 18 65 24" fill="none" stroke="#8a221a" stroke-width="2"/><rect x="24" y="22.5" width="52" height="10" rx="4.5" fill="#8f251c"/>',
      hand: '<path d="M77 101 L86 47" stroke-width="7"/><path d="M77 101 L86 47" stroke="#c98f4e" stroke-width="3.6"/><path d="M80 46 L93 48.5 L91.5 60 Q99 58 99 69 Q88 71 78 58Z" fill="#c4ccd0" transform="rotate(6 88 55) translate(0 -8)"/>'
    },
    bees: {
      body: torso('#f3ead4') + '<path d="M50 76 V101" stroke="#b9a981" stroke-width="2.4"/><path d="M33 88 H43 V98 H33Z" fill="#e2d5b2" stroke-width="1.6"/>',
      hat: '<path d="M18 27 Q13 60 23 77 Q50 87 77 77 Q87 60 82 27Z" fill="#fff" fill-opacity=".3" stroke-width="2.2"/><path d="M27 31 Q24 58 31 79 M38.5 31 Q37 58 41 81 M50 31 V82 M61.5 31 Q63 58 59 81 M73 31 Q76 58 69 79 M17 42 Q50 50 83 42 M16.5 56 Q50 65 83.5 56 M19 68 Q50 78 81 68" fill="none" stroke-width=".7" opacity=".6"/><path d="M34 26 Q33 8 50 8 Q67 8 66 26Z" fill="#f7edcf"/><path d="M33.8 26 L34 20 Q50 24 66 20 L66.2 26Z" fill="#c9882b" stroke="none"/><ellipse cx="50" cy="27.5" rx="36" ry="5.6" fill="#f7edcf"/>',
      hand: [[86, 88, 1.15], [90, 12, 1], [10, 58, 1]].map(function (b) { return '<g transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + b[2] + ')"><ellipse cx="-2.5" cy="-5.5" rx="3" ry="4.4" fill="#eaf5fb" stroke-width="1.2" transform="rotate(-20 -2.5 -5.5)"/><ellipse cx="3" cy="-5.5" rx="3" ry="4.4" fill="#eaf5fb" stroke-width="1.2" transform="rotate(20 3 -5.5)"/><ellipse rx="7.4" ry="5" fill="#ffc42e" stroke-width="1.6"/><path d="M-2.4 -4.4 V4.4 M2 -4.6 V4.6" stroke-width="2.4" stroke-linecap="butt"/></g>'; }).join('')
    },
    banjo: {
      body: torso('#f0e3c4') + '<path d="M26 101 V88 H74 V101Z" fill="#40638e"/><path d="M34 90 V80 H66 V90" fill="#40638e"/><path d="M36 81 L28 74.5 M64 81 L72 74.5" stroke-width="7"/><path d="M36 81 L28 74.5 M64 81 L72 74.5" stroke="#40638e" stroke-width="3.6"/><circle cx="37" cy="83" r="2" fill="#ffd23f" stroke-width="1"/>',
      hat: '<path d="M35 26 Q34 8 50 8 Q66 8 65 26Z" fill="#e9c35c"/><path d="M34.8 26 L34.8 19 Q50 23 65.2 19 L65.2 26Z" fill="#b5402c" stroke="none"/><path d="M15 32 Q18 23 34 24 Q50 27 66 24 Q82 23 85 32 Q76 29 68 32 Q50 35 32 32 Q24 29 15 32Z" fill="#e9c35c"/><path d="M40 13 Q50 10.5 60 13 M39 17 Q50 14.5 61 17" fill="none" stroke="#b98f31" stroke-width="1.4"/>',
      hand: '<path d="M66 84 L95 45" stroke-width="8.5"/><path d="M66 84 L95 45" stroke="#6b4022" stroke-width="5"/><path d="M91 44 l5-7 5 4 -5 7Z" fill="#6b4022"/><circle cx="63" cy="86" r="14" fill="#8a552b"/><circle cx="63" cy="86" r="10.6" fill="#fbf3df" stroke-width="1.4"/><path d="M57 91 L90 48 M60 93 L92.5 50" stroke-width=".9"/><path d="M55 90 L61 95" stroke-width="2"/>'
    },
    river: {
      body: '<path d="M14 101 Q14 76 38 72 L38 101Z" fill="#ee7a2c"/><path d="M86 101 Q86 76 62 72 L62 101Z" fill="#ee7a2c"/><path d="M38 72.5 V101 M62 72.5 V101" stroke-width="2"/><path d="M15 88 H85" stroke="#2f3a44" stroke-width="5" stroke-linecap="butt"/><rect x="45" y="84" width="10" height="8" rx="2" fill="#ffd23f" stroke-width="1.6"/>',
      hat: '<path d="M25.5 32 L27.5 56 Q33 72 50 76" fill="none" stroke="#2f3a44" stroke-width="2.6"/><path d="M74.5 32 L72.5 56 Q67 72 50 76" fill="none" stroke="#2f3a44" stroke-width="2.6"/><path d="M24 34 Q21 7 50 7 Q79 7 76 34 Q64 29 50 29 Q36 29 24 34Z" fill="#3a78c2"/><path d="M35 14 Q33 19 33 24 M44.5 11 V23 M55.5 11 V23 M65 14 Q67 19 67 24" fill="none" stroke="#1f3f69" stroke-width="3.6"/>',
      hand: '<path d="M80 101 L87 42" stroke-width="6.5"/><path d="M80 101 L87 42" stroke="#e9d2a0" stroke-width="3"/><path d="M82.5 46 Q78 24 86 10 Q91 5 96 11 Q100 28 92.5 47Z" fill="#ffd23f"/><path d="M87.5 44 L90.5 18" stroke="#c4961c" stroke-width="1.8"/>'
    }
  };

  /* Sets drawn in layers register here. */
  var SETS = { backwoods: { c: CRITTERS, j: JOBS, plain: '#d8c39a', line: '#b1986a' } };
  function layered(set, c, j) {
    var C = c && set.c[c], J = j && set.j[j];
    if (!C) C = { body: torso(set.plain), head: '<ellipse cx="50" cy="50" rx="25" ry="24" fill="' + set.plain + '"/><path d="M38 44 Q50 40 62 44 M36 52 Q50 48 64 52 M39 60 Q50 57 61 60" fill="none" stroke="' + set.line + '" stroke-width="2"/>' };
    var hat = J ? (C.hat ? '<g transform="' + C.hat + '">' + J.hat + '</g>' : J.hat) : '';
    return g((J && J.back || '') + C.body + (J ? J.body : '') + C.head + (J && J.face || '') + hat + (C.over || '') + (J ? J.hand : ''));
  }

  /* art(set id, creature id or null, job id or null) gives the SVG text. With no creature it draws a plain head, for the job pictures along the top. */
  function art(id, c, j) {
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + layered(SETS[id], c, j) + '</svg>';
  }

  root.MashArt = { art: art };
})(typeof window !== 'undefined' ? window : globalThis);
