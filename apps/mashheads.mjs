export default {
  slug: 'mashheads',
  // A game: it has an app page with its Terms and Privacy, but is listed on /games/, not in the home page groups.
  game: true,
  effectiveDate: 'December 26, 2026',
  name: 'Mash Heads',
  tagline: 'A guessing game of mixed-up characters for the whole family. Ask yes or no questions and work out who they are.',
  listing: {
    subtitle: 'Guess the mixed-up character',
    short: 'Ask yes or no questions and work out who they are. Two phones, one phone or just you.',
    description: `Who's a Raccoon Game Warden? Who's a Trout Banjo Picker? Ask good questions and find out first.

Everyone gets a secret character that is a mash-up of two things. Take turns asking yes or no questions, cross off the ones it can't be, and make your guess.

THREE WAYS TO PLAY
• Two phones: each player uses their own. The phones don't connect, so it works at camp, in the car or anywhere with no signal
• One phone: pass it back and forth
• Just me: the phone picks a character and answers your questions. See how few you need

HELP WHEN YOU'RE STUCK
• Question ideas that only show questions still worth asking
• Tap what they said and the misses are crossed off for you
• One fib each per round, if you dare

BEST OF 5
First to win 3 rounds takes the match.

FOR GROWN-UPS
• No ads, no accounts, no chat and no data collection
• Works offline
• Anything that leaves the app sits behind a grown-ups question

Terms of Use: https://blanservicesllc.com/mashheads/terms.html
Privacy Policy: https://blanservicesllc.com/mashheads/privacy.html`,
  },
  about: {
    who: 'Families and friends, from kids who can read a short question on up.',
    highlights: [
      'Three ways to play: two phones, one phone passed around, or just you against the phone',
      'Question ideas that drop out once they no longer help',
      'Drawn characters, 36 to a set, starting with the outdoor Backwoods set',
      'Works with no signal, because the phones never need to connect',
      'No ads, no accounts, no chat and no data collection',
    ],
  },
  // The match against the computer on the website. It is not the app itself (see README).
  web: { path: 'play/', button: 'Play Mash Heads', note: 'Play a match against the computer, right here in your browser. It uses the free Backwoods set, and your game stays on your device.' },
  stores: { appStore: '', googlePlay: '' },
  audience: 'kids',
  purchases: {
    model: 'free+iap',
    iap: 'The Backwoods set is free, and each of the other character sets can be played for one free game on each device. <b>All sets</b> is a one-time, non-consumable in-app purchase (US $0.99 at the time of writing) that opens every other set. It is offered only in the grown-ups area, behind a grown-ups question, so children cannot buy it. It is not a subscription.',
    testing: 'Test builds and the website version may include every set at no charge; that does not entitle anyone to them free in the store versions.',
  },
  terms: {
    whatItIs: `<p>Mash Heads is a guessing game for families and friends. The characters are made up. Questions, hints and answers in the App are for fun. They are simplified, they can be argued about, and they are not facts about real animals, jobs or safety.</p>
<p>The App has no ads, no chat, no accounts and no way for players to contact each other through it. Two phones playing together do not connect to each other. Each one deals its own card and keeps its own score, so what players say to each other is up to them.</p>`,
    safetyTitle: 'playing safely',
    safety: `<ul><li>Do not play while driving, riding a bicycle, walking near traffic or water, or doing anything else that needs your attention.</li>
<li>A grown-up should decide when, where and how long children play, and supervise young children with a phone.</li>
<li>The App shows characters with axes, fishing hooks, beehives, wild animals and fast cars as cartoons. It is not an invitation to touch, approach or copy any of them.</li></ul>`,
    risks: `<p>Using a phone can distract you from what is around you, and passing one from hand to hand can lead to drops, damage and disagreements. The parent or guardian decides whether a child may play and is responsible for supervision.</p>`,
    indemnityFocus: 'how you or a child in your care use the App with other people',
  },
  privacy: {
    summary: 'Mash Heads collects no personal information from children or anyone else. The game is saved only on your device. No ads, analytics, tracking, chat or accounts.',
    collect: '<p>None. The App does not ask for a name, email address, birthday, location, contacts or any other personal information, and it does not send any information about how it is used to us or to anyone else.</p>',
    device: '<p>To remember where you left off, the App saves the game in progress, the score, your best results, which characters you picked, which free games you have played, whether the extra sets are open, and the version of the Terms that was accepted. Erase the game and scores in Grown-ups &rsaquo; Erase my game, or remove everything by clearing the site data or deleting the App.</p>',
    permissions: [],
    thirdParties: [
      '<b>Purchases:</b> the one-time unlock is sold and processed by Apple or Google. To check whether it was bought, the App asks Apple\'s or Google\'s own purchase system on the device; no information is sent to us or to any other company.',
      '<b>Links out (grown-ups only):</b> after a grown-ups question, the App can start an email to us or open our public pages in your browser. Those use your email app and browser, which have their own privacy practices.',
    ],
    children: `<p>Mash Heads is made for families, including children. It is built to comply with the U.S. Children's Online Privacy Protection Act (COPPA), Apple's Kids Category rules and the Google Play Families Policy. Because we do not collect personal information from children, there is nothing for us to review, share or delete. If we ever add a feature that would collect personal information from children, we will update this policy first and obtain verifiable parental consent before any collection begins. Parents may contact us at any time with questions.</p>`,
  },
};
