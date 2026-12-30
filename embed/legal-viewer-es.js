/* BLAN Services, LLC - in-app legal viewer, for an app that also bundles the Spanish pages (terms-es.html and
 * privacy-es.html). `node build.mjs --copy` writes this file into such an app as legal-viewer.js; every other app
 * gets embed/legal-viewer.js, which knows nothing about the -es files. Do not edit in the app. Keep the two files
 * in step: this one is legal-viewer.js plus the Spanish parts.
 *
 * Opens the app's bundled Terms and Privacy pages full-screen with a Done button. Works offline and inside the
 * iPhone/Android app wrappers, where plain links to a page would leave the app with no way back.
 *
 * Language: when the app's page is in Spanish (<html lang="es">, or es-MX and the like) at the moment a page is
 * opened, the Spanish copy is opened and the bar reads in Spanish; otherwise the English one, as before. The pages
 * link to each other (Spanish to English and back), and those links stay inside the viewer.
 *
 *   <script src="legal-viewer.js"></script>          (classic script: sets window.BLANLegal)
 *   BLANLegal.open('terms')   BLANLegal.open('privacy')   BLANLegal.contact()
 *   BLANLegal.links()  -> HTML for a "Terms of Use · Privacy Policy · Contact" row (buttons with data-blan-legal),
 *                         in Spanish when the app's page is in Spanish
 *   BLANLegal.gate = function (go) { ... go(); }   optional, for kids apps: runs before anything that leaves the app
 *                      (Contact email, and web or email links inside the Terms/Privacy pages). Call go() once a
 *                      grown-up passes the parent gate; don't call it to stay in the app.
 */
(function () {
  var EMAIL = 'blanservicesllc@blanservicesllc.com';
  var PUBLIC = 'https://blanservicesllc.com/';
  var here = (document.currentScript && document.currentScript.src) || location.href;
  var base = here.slice(0, here.lastIndexOf('/') + 1);
  var WORDS = {
    en: { terms: 'Terms of Use', privacy: 'Privacy Policy', contact: 'Contact', done: 'Done' },
    es: { terms: 'Términos de uso', privacy: 'Política de privacidad', contact: 'Contacto', done: 'Listo' }
  };
  var PAGE = /^(terms|privacy)(-es)?\.html(#.*)?$/;   // the four bundled pages

  // The app's language right now: Spanish when its page says so, otherwise English.
  function appLang() { return /^es\b/i.test(document.documentElement.lang || '') ? 'es' : 'en'; }

  function open(page) {
    var name = page === 'privacy' ? 'privacy' : 'terms';
    var lang = appLang();
    var wrap = document.createElement('div');
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#fbfaf6;display:flex;flex-direction:column;' +
      'padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid #d9d6cc;background:#fff;' +
      'font:600 16px -apple-system,system-ui,Segoe UI,Roboto,sans-serif;color:#1d2420';
    var title = document.createElement('span');
    title.style.flex = '1';
    var done = document.createElement('button');
    done.type = 'button';
    done.textContent = WORDS[lang].done;   // the button follows the app's language
    done.style.cssText = 'font:600 16px inherit;padding:8px 16px;border-radius:10px;border:0;background:#2f6b3f;color:#fff;cursor:pointer';
    var frame = document.createElement('iframe');
    frame.style.cssText = 'flex:1;width:100%;border:0;background:#fbfaf6';
    // The bar's title names the page that is showing, in that page's language.
    function label(which, l) {
      title.textContent = WORDS[l][which];
      title.lang = l;
      wrap.setAttribute('aria-label', title.textContent);
      frame.title = title.textContent;
    }
    label(name, lang);
    frame.src = base + name + (lang === 'es' ? '-es' : '') + '.html';
    frame.onload = function () {
      var doc; try { doc = frame.contentDocument; } catch (err) { return; }
      if (!doc) return;
      // A link inside the viewer may have opened another of the four pages: name that one.
      var now; try { now = PAGE.exec(frame.contentWindow.location.pathname.split('/').pop()); } catch (err) { now = null; }
      if (now) label(now[1], now[2] ? 'es' : 'en');
      doc.addEventListener('click', function (e) {
        var a = e.target && e.target.closest && e.target.closest('a[href]');
        if (!a) return;
        var href = a.getAttribute('href');
        if (PAGE.test(href) || href.charAt(0) === '#') return; // stays in the viewer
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
    var w = WORDS[appLang()];
    var b = 'style="background:none;border:0;padding:4px 0;color:inherit;text-decoration:underline;font:inherit;cursor:pointer"';
    return '<span class="blan-legal-links"><button type="button" ' + b + ' data-blan-legal="terms">' + w.terms + '</button> &middot; ' +
      '<button type="button" ' + b + ' data-blan-legal="privacy">' + w.privacy + '</button> &middot; ' +
      '<button type="button" ' + b + ' data-blan-legal="contact" data-blan-subject="' + (appName || '') + '">' + w.contact + '</button></span>';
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
