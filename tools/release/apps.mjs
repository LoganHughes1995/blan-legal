// Where each app lives, for the release checker (tools/release/check.mjs and shots.mjs).
//   repo   the app's repository folder, expected next to this one (../<repo>)
//   test   the test website that shows the current app; screenshots are taken there
//   icon   the app's icon in its repository
//   shots  the two screens on the home page slide: `tap` is what to press, in order, after agreeing to the terms
//          (visible text, or a CSS selector starting with "css:"); the first is the back phone, the second the front.
//          Also: "?Got it" presses it only if it is there, "scroll:bottom" goes to the end of the page, and
//          "type:<selector>=<text>" fills in a box
// An app missing here is still checked on the website side, and reported as "not set up".
const test = (repo) => `https://loganhughes1995.github.io/${repo}/`;
const app = (repo, more = {}) => ({ repo, test: test(repo), icon: 'icons/icon-192.png', shots: [{ name: 'home', tap: [] }], ...more });

// QuoteLedger: a made-up job with one line, so the list of jobs and the quote have something in them.
const quoteJob = ['Skip for now', '+ New job', 'type:.sheet input[data-key=customer]=Sample Customer', 'type:.sheet input[data-key=title]=Back deck', 'css:.sheet button:text-is("Create")',
  '+ Custom line', 'type:.sheet input >> nth=0=Deck board', 'type:.sheet input >> nth=1=20', 'type:.sheet input >> nth=3=12', 'css:.sheet button:text-is("Add")'];

export default {
  'at-map': app('AT-Map', { icon: 'assets/icon-192.png', shots: [{ name: 'map', tap: [] }, { name: 'passport', tap: ['css:#menuBtn', 'Trail Passport'] }] }),
  basketcraft: app('BasketPro', { icon: 'public/icons/icon-192.png' }),
  canner: app('Canner', { icon: 'icon-192.png' }),
  cratepit: app('CratePit', { shots: [{ name: 'play', tap: ['css:button:has-text("Start") >> visible=true', 'css:#drop'] }] }),
  cribpm: app('Glowstead', { icon: 'public/icons/icon-192.png' }),
  dopebook: app('DopeBook', { shots: [{ name: 'dope', tap: ['css:#demo'] }, { name: 'reticle', tap: ['css:#demo', 'TAP TO OPEN'] }] }),
  flockbook: app('FlockBook', { icon: 'public/icons/icon-192.png' }),
  freezerbook: app('FreezerBook', { icon: 'public/icons/icon-192.png', shots: [{ name: 'animals', tap: ['Choose an animal'] }, { name: 'elk', tap: ['Choose an animal', 'css::text-is("Elk") >> visible=true'] }] }),
  hidetan: app('HideTan', { icon: 'public/icons/icon-192.png', shots: [{ name: 'home', tap: ['?Got it'] }, { name: 'methods', tap: ['css:[role=button]:has-text("All 11"), a:has-text("All 11")'] }] }),
  knottedup: app('KnottedUp', { shots: [{ name: 'home', tap: [] }, { name: 'board', tap: ['Figure eight'] }] }),
  mashheads: app('MashHeads'),
  meathacker: app('MeatHacker'),
  quoteledger: app('QuoteLedger', { shots: [{ name: 'quotes', tap: [...quoteJob, 'css::text-is("Quotes") >> visible=true >> nth=-1'] }, { name: 'preview', tap: [...quoteJob, 'Preview and send', '?Continue anyway'] }] }),
  rungout: app('RungOut', { shots: [{ name: 'home', tap: [] }, { name: 'ladder', tap: ['Fix the logic', 'It only runs while', 'css:button:text-is("Go to it")'] }] }),
  // SnagMap is the fishing maps inside AT Map now: only its bundled Terms and Privacy are checked.
  snagmap: app('AT-Map', { test: null, legalOnly: '_fishing' }),
  supperdice: app('WhatsForSupper', { icon: 'public/icons/icon-192.png' }),
  trapsmith: app('TrapSmith', { icon: 'public/icons/icon-192.png' }),
  wonderhouse: app('wonder-house', { shots: [{ name: 'home', tap: [] }, { name: 'home-bottom', tap: ['scroll:bottom'] }, { name: 'garden', tap: ['Garden'] }] }),
};
