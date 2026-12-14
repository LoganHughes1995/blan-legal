/* BLAN Services, LLC - in-app legal viewer. Copied into each app by `node build.mjs --copy`; do not edit in the app.
 * Opens the app's bundled terms.html / privacy.html full-screen with a Done button. Works offline and inside the
 * iPhone/Android app wrappers, where plain links to a page would leave the app with no way back.
 *
 *   <script src="legal-viewer.js"></script>          (classic script: sets window.BLANLegal)
 *   BLANLegal.open('terms')   BLANLegal.open('privacy')   BLANLegal.contact()
 *   BLANLegal.links()  -> HTML for a "Terms of Use · Privacy Policy · Contact" row (buttons with data-blan-legal)
 *   BLANLegal.gate = function (go) { ... go(); }   optional, for kids apps: runs before anything that leaves the app
 *                      (Contact email, and web or email links inside the Terms/Privacy pages). Call go() once a
 *                      grown-up passes the parent gate; don't call it to stay in the app.
 */
(function () {
  var EMAIL = 'blanservicesllc@gmail.com';
  var PUBLIC = 'https://loganhughes1995.github.io/blan-legal/';
  var here = (document.currentScript && document.currentScript.src) || location.href;
  var base = here.slice(0, here.lastIndexOf('/') + 1);

  function open(page) {
    var name = page === 'privacy' ? 'privacy' : 'terms';
    var wrap = document.createElement('div');
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', name === 'privacy' ? 'Privacy Policy' : 'Terms of Use');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#fbfaf6;display:flex;flex-direction:column;' +
      'padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid #d9d6cc;background:#fff;' +
      'font:600 16px -apple-system,system-ui,Segoe UI,Roboto,sans-serif;color:#1d2420';
    var title = document.createElement('span');
    title.textContent = name === 'privacy' ? 'Privacy Policy' : 'Terms of Use';
    title.style.flex = '1';
    var done = document.createElement('button');
    done.type = 'button';
    done.textContent = 'Done';
    done.style.cssText = 'font:600 16px inherit;padding:8px 16px;border-radius:10px;border:0;background:#2f6b3f;color:#fff;cursor:pointer';
    var frame = document.createElement('iframe');
    frame.src = base + name + '.html';
    frame.title = title.textContent;
    frame.style.cssText = 'flex:1;width:100%;border:0;background:#fbfaf6';
    frame.onload = function () {
      var doc; try { doc = frame.contentDocument; } catch (err) { return; }
      if (!doc) return;
      doc.addEventListener('click', function (e) {
        var a = e.target && e.target.closest && e.target.closest('a[href]');
        if (!a) return;
        var href = a.getAttribute('href');
        if (/^(terms|privacy)\.html(#.*)?$/.test(href) || href.charAt(0) === '#') return; // stays in the viewer
        e.preventDefault();
        leave(function () { if (/^mailto:/i.test(href)) location.href = href; else window.open(a.href, '_blank'); });
      });
    };
    function close() { wrap.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    done.onclick = close;
    document.addEventListener('keydown', onKey);
    bar.appendChild(title); bar.appendChild(done);
    wrap.appendChild(bar); wrap.appendChild(frame);
    document.body.appendChild(wrap);
    done.focus();
  }

  // Anything that leaves the app goes through the app's parent gate when it set one (kids apps).
  function leave(go) {
    var gate = window.BLANLegal && window.BLANLegal.gate;
    if (typeof gate === 'function') gate(go); else go();
  }

  function contact(subject) {
    leave(function () { location.href = 'mailto:' + EMAIL + (subject ? '?subject=' + encodeURIComponent(subject) : ''); });
  }

  function links(appName) {
    var b = 'style="background:none;border:0;padding:4px 0;color:inherit;text-decoration:underline;font:inherit;cursor:pointer"';
    return '<span class="blan-legal-links"><button type="button" ' + b + ' data-blan-legal="terms">Terms of Use</button> &middot; ' +
      '<button type="button" ' + b + ' data-blan-legal="privacy">Privacy Policy</button> &middot; ' +
      '<button type="button" ' + b + ' data-blan-legal="contact" data-blan-subject="' + (appName || '') + '">Contact</button></span>';
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-blan-legal]');
    if (!t) return;
    e.preventDefault();
    var what = t.getAttribute('data-blan-legal');
    if (what === 'contact') contact(t.getAttribute('data-blan-subject')); else open(what);
  });

  window.BLANLegal = { open: open, contact: contact, links: links, email: EMAIL, publicUrl: PUBLIC, gate: null };
})();
