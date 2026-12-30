/* Anonymous page counting for blanservicesllc.com (see stats/README.md).
   Sends only the visitor's date and which page it is, once a day per page per
   browser, plus "a quote was started" in the free web version of QuoteLedger.
   No cookie, ID, name, address or anything typed on a page. Shows nothing.
   Not counted: ?nocount (remembered in this browser), Global Privacy Control,
   automated browsers and any copy of the site not on blanservicesllc.com. */
(function () {
  var API = 'https://smqbuzqtnemlcqmiwhzr.supabase.co/rest/v1/rpc/site_count';
  var KEY = 'sb_publishable_YfIAqFmM6emjOUQ9ukSH9Q_04eWyed_'; // publishable key, safe to be public
  var me = document.currentScript;
  var page = me && me.getAttribute('data-page');
  var ls;
  try {
    ls = window.localStorage;
    if (/[?&]nocount(=|&|$)/.test(location.search)) ls.setItem('blan-nocount', '1');
    if (ls.getItem('blan-nocount') === '1') return;
  } catch (e) { return; }
  if (!page || navigator.webdriver || navigator.globalPrivacyControl) return;
  if (location.protocol !== 'https:' || location.hostname !== 'blanservicesllc.com') return;
  if (!window.fetch) return;

  var now = new Date();
  var day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);

  function send(what) {
    try {
      fetch(API, {
        method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_day: day, p_what: what })
      }).catch(function () {});
    } catch (e) {}
  }

  // Each page once a day per browser.
  try {
    var seen = JSON.parse(ls.getItem('blan-counted') || '{}');
    if (!seen || seen.day !== day) seen = { day: day, pages: [] };
    if (seen.pages.indexOf(page) < 0) {
      seen.pages.push(page);
      ls.setItem('blan-counted', JSON.stringify(seen));
      send(page);
    }
  } catch (e) {}

  // QuoteLedger in your browser: count "Create" on a new job, or adding an estimate to a new job.
  if (page === '/quoteledger/try/') {
    document.addEventListener('click', function (ev) {
      try {
        var b = ev.target && ev.target.closest && ev.target.closest('footer button.primary');
        var box = b && b.closest('[role="dialog"]');
        if (!box) return;
        var title = box.getAttribute('aria-label');
        var pick = box.querySelector('select');
        if (title === 'New job' || (title === 'Add to quote' && pick && pick.value === 'New job')) send('quoteledger-try:quote-started');
      } catch (e) {}
    }, true);
  }
})();
