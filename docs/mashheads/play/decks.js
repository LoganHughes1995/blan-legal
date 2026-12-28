/* Mash Heads: the character sets and their question ideas. Every set is 6 creatures by 6 jobs, so 36 characters. Copyright (c) 2026 BLAN Services, LLC. All rights reserved.
   Each question lists who is a clear yes and who is a maybe (people could argue about it). Everyone else is a clear no.
   A mash-up is a yes if either half is, else a maybe if either half is, else a no. js/game.js uses this to drop questions that no longer help. */
(function (root) {
  'use strict';
  /* q(words, clear yes, maybe) */
  function q(t, yes, maybe) { return { t: t, yes: yes.split(' '), maybe: maybe ? maybe.split(' ') : [] }; }
  function names(list) { return list.map(function (p) { var s = p.split(':'); return { id: s[0], n: s[1] }; }); }

  var backwoods = {
    id: 'backwoods', name: 'Backwoods', free: true, blurb: 'Critters with outdoor jobs', show: ['raccoon warden', 'bear lumber', 'trout banjo'],
    c: names(['bear:Bear', 'raccoon:Raccoon', 'buck:Buck', 'owl:Owl', 'trout:Trout', 'frog:Bullfrog']),
    j: names(['fisher:Fly Fisher', 'warden:Game Warden', 'lumber:Lumberjack', 'bees:Beekeeper', 'banjo:Banjo Picker', 'river:River Guide']),
    q: [
      q('Do you have fur?', 'bear raccoon buck'),
      q('Can you fly?', 'owl'),
      q('Do you have antlers?', 'buck'),
      q('Do you live in the water?', 'trout', 'frog'),
      q('Did you hatch from an egg?', 'owl trout frog'),
      q('Are you up all night?', 'raccoon owl', 'frog buck bear'),
      q('Do you sleep through the winter?', 'bear frog', 'raccoon'),
      q('Do you have scales?', 'trout'),
      q('Do you have ears that stick up?', 'bear raccoon buck', 'owl'),
      q('Do you have four legs?', 'bear raccoon buck frog'),
      q('Would you raid a trash can?', 'bear raccoon'),
      q('Are you slimy?', 'trout frog'),
      q('Can you climb a tree?', 'bear raccoon', 'owl lumber'),
      q('Does your face look like it has a mask on?', 'raccoon', 'bees'),
      q('Do you have claws?', 'bear raccoon owl'),
      q('Do you have a beak?', 'owl'),
      q('Do you eat bugs?', 'trout frog', 'bear raccoon owl'),
      q('Are you bigger than a grown-up?', 'bear', 'buck'),
      q('Could you beat me in a race on land?', 'bear buck', 'raccoon'),
      q('Would I be scared to meet you in the dark?', 'bear', 'owl raccoon lumber'),
      q('Do you love honey?', 'bear bees', 'raccoon'),
      q('Would you smell like fish?', 'trout fisher', 'bear owl'),
      q('Do you have a badge?', 'warden'),
      q('Could you write me a ticket?', 'warden'),
      q('Do you work on the water?', 'fisher river'),
      q('Do you play music?', 'banjo'),
      q('Might you get stung at work?', 'bees', 'fisher lumber river warden'),
      q('Is your job loud?', 'lumber banjo', 'river'),
      q('Do you use something sharp at work?', 'lumber fisher'),
      q('Do you wear a helmet?', 'river'),
      q('Does your hat have a brim all the way around?', 'fisher warden bees banjo'),
      q('Are you holding something with a long handle or pole?', 'fisher lumber river', 'banjo'),
      q('Could you bring home supper from work?', 'fisher', 'bees'),
      q('Are you wearing red plaid?', 'lumber'),
      q('Do you need things quiet to do your job?', 'fisher', 'warden bees'),
      q('Is it your job to keep people safe?', 'warden river'),
      q('Do you use string at work?', 'fisher banjo')
    ]
  };

  var list = [backwoods];
  root.MashDecks = { list: list };
  list.forEach(function (d) { root.MashDecks[d.id] = d; });
})(typeof window !== 'undefined' ? window : globalThis);
