/* RungOut: opening a file from a buddy. No server, no account.
   What comes in is read by RO.readShare, which checks it before anything else sees it. Copyright (c) 2026 BLAN Services, LLC. All rights reserved. */
(function (root) {
  'use strict';
  var RO = root.RO = root.RO || {}, UI = RO.UI, h = UI.h, B = RO.Buddy = {};
  B.readFile = function (f, got) { if (f.size > 100000) { UI.toast('That is too big to be a RungOut file.', true); return; } var r = new root.FileReader(); r.onload = function () { got(String(r.result)); }; r.onerror = function () { UI.toast('That file could not be read.', true); }; r.readAsText(f); };
  if (typeof module !== 'undefined') module.exports = RO;
})(typeof window !== 'undefined' ? window : globalThis);
