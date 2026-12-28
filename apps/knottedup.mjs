export default {
  slug: 'knottedup',
  effectiveDate: 'December 28, 2026',
  privacyDate: 'December 26, 2026',   // privacy only; the terms keep effectiveDate
  name: 'KnottedUp',
  tagline: 'A knot-tying trainer: watch each knot tied, trace it yourself, then tie it freelance while the app checks your work.',
  listing: {
    subtitle: 'Learn knots by tying them',
    short: 'Watch a knot, trace it, then tie it yourself on the rope board. 110 knots.',
    description: `Most knot apps show you a knot. KnottedUp makes you tie it.

Seventy of its 110 knots go on the rope board. Watch one tied a crossing at a time. Then trace the rope yourself and choose over or under at each crossing. Thirty of them you can also tie freelance on a blank board. If it is wrong, KnottedUp tells you what you tied instead (yes, it knows a granny when it sees one) and replays the step where it went wrong. The other forty are taught step by step.

ON THE ROPE BOARD
• Watch: the knot tied slowly, with a caption for every crossing
• Trace: drag the rope end along the path and pick over or under. Hints on the first run, none after
• Freelance, on thirty knots: a blank board. Draw the rope your own way and tap each crossing to set it

IT CHECKS THE KNOT, NOT THE DRAWING
• Draw it big, small, lopsided or mirrored: the app reads how the rope crosses, not how neat it is
• Wrong knots get named where it can tell: a granny, half a knot, or no knot at all
• "Show me where" replays the knot and stops on the step that went wrong

NINE KNOTS FREE
• Stoppers: overhand, figure eight
• Joining knots: square knot, sheet bend
• Loops: bowline
• Hitches: clove hitch, cow hitch, two half hitches, round turn and two half hitches
• Three rounds of the Which knot? game
• One unlock opens the other 101 knots and the whole game. Pay once, no subscription

WHICH KNOT?
• Read a situation, pick the knot that fits it, then go and tie it

FIND MY KNOT
• Say what you are trying to do and get the right knot, with the reason

JOBS
• Whole tasks from start to finish, such as a tarp ridgeline or a food bag hang, with each step linked to the knot it uses

EASY TO USE
• Left-handed view
• Works offline and keeps your progress on your device

KnottedUp teaches general-purpose knots for camp, garden, boats, fishing and gear. Knots used in climbing, rescue and tree work are described for reference only. The app is not for climbing, rescue, lifting people or any use where a failed knot could hurt someone.

Terms of Use: https://blanservicesllc.com/knottedup/terms.html
Privacy Policy: https://blanservicesllc.com/knottedup/privacy.html`,
  },
  about: {
    who: 'Campers, scouts, gardeners and anyone who has tied a granny and called it a square knot.',
    highlights: [
      '110 knots, 70 of them on the rope board: watch one tied, trace it choosing over or under at each crossing, and tie thirty of them freelance on a blank board',
      'Freelance checking that reads how the rope crosses, so a big, small, lopsided or mirrored drawing still counts',
      'Wrong knots named where the app can tell (a granny, half a knot, no knot at all), with a replay of the step that went wrong',
      'Nine knots free: stoppers, joining knots, a loop and hitches. One unlock opens the rest',
      'Find my knot: say what you are doing and get the right knot with the reason',
      'Jobs such as a tarp ridgeline and a food bag hang, each step linked to the knot it uses',
    ],
  },
  stores: { appStore: '', googlePlay: '' },
  audience: 'general',
  minorsNote: 'Minors may use KnottedUp only with the permission and supervision of a parent or guardian who accepts these Terms.',
  // Dec 24: Logan set a one-time $2.99 unlock. js/app.js has the split (first nine knots and 3 Which knot? rounds
  // free) but no store purchase yet, so the Terms call it planned. When the store purchase is built: drop planned,
  // add the purchase check to privacy, bump effectiveDate.
  purchases: {
    model: 'free+iap',
    planned: true,
    iap: 'The planned unlock, <b>KnottedUp Full</b>, is a one-time, non-consumable in-app purchase (US $2.99 at the time of writing). As planned, the first nine knots and three rounds of Which knot? stay free, and the unlock opens every knot and every Which knot? situation. It will not be a subscription.',
  },
  terms: {
    whatItIs: `<p>KnottedUp provides general educational information about tying knots: animated demonstrations, practice exercises, step-by-step pictures and written steps, a knot chooser, a quiz game and step-by-step tasks. Some knots are drawn as flat diagrams and tied on a screen; others are described in words and pictures only. <b>A knot tied on a screen is practice, not proof that you can tie it in rope</b>, and the App cannot see or check a knot tied in real rope.</p>
<p>The App's check of a practice knot is automated and can be wrong: it can accept a knot that is not correct or reject one that is. Its suggestions about which knot suits a task, including the answers in the game, are general guidance only. Photographs of real knots come from other people, are credited in the App, and can show a variation of the knot or a knot that is not fully tightened. <b>The written steps, pictures and captions can contain mistakes</b> and have not been reviewed by a certified instructor. Whether a knot holds depends on the rope, its condition and thickness, how the knot is dressed and tightened, the load and the conditions, none of which the App knows.</p>
<p><b>Reference-only knots.</b> The App describes some knots that are used in climbing, mountaineering, rappelling, rescue, fall protection and tree work, and marks them "Reference only". They are included so that you can recognize them and understand what they are for. <b>Reading about, practicing or being quizzed on a knot in the App does not make you competent to use it where a person's safety depends on it, and you must not rely on the App for that.</b></p>
<p><b>KnottedUp is not for climbing, mountaineering, rappelling, rescue, fall protection, tree work, rigging, lifting or towing, sailing or boating safety, or any other use where a failed knot could injure or kill a person or damage property.</b> Those activities need in-person instruction from a qualified person and equipment rated for the purpose. Nothing in the App is professional advice.</p>
<p><b>Methods tied around the body.</b> A few methods are shown tied around your own waist or body, for practice. Practice them only standing on the ground, with no load on the rope and nothing that could pull it tight. Never rely on a knot tied from the App to hold your weight or anyone else's.</p>
<p><b>Pictures may be AI-generated.</b> Some drawings and pictures in KnottedUp may have been made with AI. They may not show every detail correctly, including which strand goes over and which goes under. If a picture and the written steps do not match, go by the written steps, then tie the knot in real rope and test it. A knot tied wrong can slip or fail. Never trust a knot with a load or with anyone's safety based on a picture alone.</p>`,
    safetyTitle: 'rope and knots',
    safety: `<ul><li>Never use a knot learned in the App to hold a person or anything overhead. That includes every knot marked "Reference only".</li>
<li>Practice a method tied around your waist or body only on the ground with no load on the rope, and never tie yourself to anything that can move, fall or pull.</li>
<li>Tie every knot in the real rope you will use and test it with a safe, gradual pull before you rely on it. Check it again from time to time: knots can work loose.</li>
<li>Leave a tail and snug every knot down. Inspect rope before use and do not use rope that is cut, frayed, stiff, melted or sun-damaged.</li>
<li>Keep clear of a rope under tension. A rope or knot that fails can whip back hard.</li>
<li>Never put a rope or loop around your own or anyone's neck, and supervise children around rope and cord.</li>
<li>Wear gloves when a rope may run through your hands. Look up and around before throwing a line, and do not set up under dead branches.</li>
<li>Follow the rules of the land you are on, including food storage rules in bear country. Where they differ from the App, follow the rules.</li></ul>`,
    risks: `<p>Using rope and knots involves loads that can shift, fall or swing; ropes and knots that can slip, jam, roll over or break; rope burn, cuts and crushed or trapped fingers; trips and entanglement; strangulation; a rope around the body tightening under load; falls; falling branches and thrown weights; and injury, death or property damage if a knot or rope fails. Following the App's guidance does not remove these risks.</p>`,
    extraLosses: 'LOSS OF OR DAMAGE TO GEAR, LOADS OR PROPERTY',
    indemnityFocus: 'any knot you tie or any use you make of rope',
  },
  privacy: {
    summary: 'KnottedUp collects nothing about you. It has no accounts, ads, analytics or tracking. Your progress and settings stay on your device.',
    collect: '<p>Nothing. We do not receive, store, sell or share any information about you or how you use the App.</p>',
    device: '<p>Which levels you have finished for each knot, your place in a job, your Which knot? totals and which situations have come up, your settings (left-handed view, light or dark look, hints, loop size, reference picture, which lists are open) and the version of the Terms you accepted are saved on your device. They are never sent to us. Erase them any time with "Reset my progress" in the App, or by clearing the site data or deleting the App.</p>',
    permissions: [],
    thirdParties: [
      '<b>Links out:</b> the App can start an email to us and can open our public pages in your browser. Those use your email app and browser, which have their own privacy practices.',
      '<b>Photographs of knots:</b> some knots are shown with a photograph taken by someone else and shared on Wikimedia Commons under an open license. The photographs are stored inside the App, so viewing them sends nothing anywhere. Each credit has links to the photograph\'s page on Wikimedia Commons and to its license at creativecommons.org; if you tap one, that site opens in your browser under its own privacy practices.',
    ],
  },
};
