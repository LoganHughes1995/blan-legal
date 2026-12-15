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
if (typeof module !== 'undefined') module.exports = { blanFace: blanFace };
