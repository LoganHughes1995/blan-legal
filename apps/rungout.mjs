// The unlock is built but switched off, so the Terms call it planned. What is free (Logan, Dec 28, 2026): 2 logic and
// 2 wiring work orders, 1 mystery fault, the element library, the beginner lessons and solving a buddy's fault. When it goes
// on sale: drop planned, bump effectiveDate, and copy this back to the RungOut repo.
export default {
  slug: 'rungout',
  effectiveDate: 'December 28, 2026',
  name: 'RungOut',
  tagline: 'A ladder logic and control wiring trainer: read the complaint, find the fault, fix it, and prove it.',
  listing: {
    subtitle: 'Ladder logic troubleshooting',
    short: 'Find the fault in the logic or the wiring, fix it, and build your own.',
    description: `The machine is down and the operator has one sentence for you. Is it the logic, or is it a wire?

RungOut is a pocket trainer for ladder logic and control circuits. It has a working controller, a small machine and real wiring behind every device, all simulated on your phone.

FIX THE LOGIC
• 16 work orders, each one a small program with one mistake in it
• Watch the rungs live, change the ladder, load it and run the checkout

FIX THE WIRING
• 19 work orders on 12, 24, 48 and 120 volt control circuits
• Put a meter on any two points, kill the power, ohm it out and swap the bad part

SERVICE CALLS
• 12 jobs for people who already work on machines, no lessons first
• A guard door panel that will not reset, a loose wire, a wrong part, a bad connection under load and other people's workarounds

MYSTERY FAULT
• The whole machine is down and nobody tells you whether it is the logic or the wiring

BUILD YOUR OWN
• Write a program and run five lights, two motors, a linear servo, an air cylinder, a horn and a stack light
• One program, one routine, one task

BREAK IT FOR A BUDDY
• Plant a fault and send it by text, QR code or file. Your buddy needs no account to open it

SLOW MOTION
• Watch the controller work one rung at a time and see why the last rung wins

ELEMENT LIBRARY
• 36 instructions in plain words, each with a rung you can try

RungOut is a trainer, not a work procedure. It does not qualify anyone to work on live equipment. It is not made by, tied to or approved by any controller maker.

Terms of Use: https://blanservicesllc.com/rungout/terms.html
Privacy Policy: https://blanservicesllc.com/rungout/privacy.html`,
  },
  about: {
    who: 'Maintenance techs, electricians, controls people and students who want to get faster at finding what is wrong.',
    highlights: [
      '16 logic work orders and 19 wiring work orders, each opening with what the operator says',
      '12 service calls for people who already work on machines: a guard door panel, a loose wire, a wrong part, somebody else\'s workaround',
      'A virtual meter on simulated 12, 24, 48 and 120 volt control circuits',
      'Mystery faults on a whole machine: logic or wiring, you find out',
      'Build your own ladder and run lights, motors, a cylinder and a linear servo',
      'A library of 36 instructions, each with a rung to try',
      'Plant a fault for a buddy and send it by text, QR code or file, with no account',
    ],
  },
  stores: { appStore: '', googlePlay: '' },
  web: { path: 'play/', button: 'Try RungOut free in your browser', note: 'The free part of RungOut on any phone or computer: two logic work orders, two wiring work orders, one mystery fault, the beginner lessons and the element library. No sign-up, and your scores stay on your device.' },
  audience: 'general',
  minorsNote: 'Minors may use RungOut only with the permission and supervision of a parent or guardian who accepts these Terms.',
  purchases: {
    model: 'free+iap',
    planned: true,
    iap: 'The planned unlock, <b>RungOut Full</b>, is a one-time, non-consumable in-app purchase (US $6.99 at the time of writing). As planned, two logic work orders, two wiring work orders, one mystery fault, the element library, the beginner lessons and solving a fault a friend sends you stay free; the unlock opens every work order, the service calls, unlimited mystery faults, making and sending faults, and Build your own. It will not be a subscription.',
  },
  terms: {
    whatItIs: `<p>RungOut is an educational simulation of ladder logic and low-voltage and 120 volt control circuits. The controller, the machine, the wiring, the meter and every fault in the App are simulated. <b>Finding a fault in the App is practice. It is not a work procedure, and it does not qualify, certify or authorize anyone to work on real equipment.</b></p>
<p>The simulation is simplified. Real controllers, drives, motors, sensors, power supplies and meters behave differently from the ones in the App and from each other, and instructions with the same name can work differently from one make, model or version to the next. The explanations, hints, scores and automated checks <b>can contain mistakes</b> and have not been reviewed by a licensed engineer or a certified instructor. Always check the manual for the actual equipment.</p>
<p><b>Do not load, copy or adapt a program from the App into a real controller, and do not use the App to design, commission, test or approve a real machine or safety circuit.</b> The emergency stop, the guard door panel and the interlocks in the App are teaching examples and are not a safety system.</p>
<p>The App is independent. It is not made by, affiliated with, sponsored by or approved by any maker of controllers, software or test equipment.</p>
<p><b>Codes and files from other people.</b> The App can open a program or fault that someone else sends you as text, a QR code or a file. We do not see, review or control what other people send. The titles and notes in them are the sender's words, not ours.</p>`,
    safetyTitle: 'electricity and machines',
    safety: `<ul><li>Work on real electrical equipment only if you are qualified and authorized to do so. Control voltages, 120 volts included, can kill you.</li>
<li>Follow your lockout and tagout procedure and prove the power is off with a tested meter before you touch anything. A switch, stop button or emergency stop is not a lockout.</li>
<li>Use test instruments, leads and protective equipment rated for the job, and check them before and after use.</li>
<li>Never measure resistance on a live circuit. The App only warns you. A real meter, circuit or person can be hurt.</li>
<li>Stay clear of moving machinery. Machines can start without warning, and air, springs, gravity and stored charge can move them with the power off.</li>
<li>Do not defeat interlocks, guards or emergency stops, and do not force inputs or outputs on a real machine unless your site rules allow it and everyone is clear.</li>
<li>Follow your employer's rules, the equipment maker's instructions and the electrical codes and laws that apply. Where they differ from the App, follow them.</li>
<li>Do not use the App while operating machinery or doing live work.</li></ul>`,
    risks: `<p>Working on electrical and automated equipment involves electric shock, arc flash, burns, fire, unexpected machine movement, crushing, entanglement, falling loads, stored energy, damaged equipment and lost production, any of which can cause injury or death. Using what you learned in the App on real equipment does not remove these risks and can add to them if the equipment behaves differently.</p>`,
    extraLosses: 'LOST PRODUCTION, DOWNTIME, SCRAP, OR LOSS OF OR DAMAGE TO MACHINES, CONTROLLERS, PROGRAMS OR PROPERTY',
    indemnityFocus: 'any work you do on real electrical or automated equipment, or any program or file you send to someone else',
  },
  privacy: {
    summary: 'RungOut collects nothing about you. It has no accounts, ads, analytics or tracking. Your programs, scores and settings stay on your device unless you choose to send one to someone.',
    collect: '<p>Nothing. We do not receive, store, sell or share any information about you or how you use the App.</p>',
    device: '<p>Your best scores, the programs you save, the program you are working on, a work order you left unfinished, which mystery faults you have had lately, your settings (instruction names, green power flow, colors, text size), the version of the Terms you accepted, whether you have the unlock and which free mystery fault you were given are saved on your device. They are never sent to us. Erase your scores, programs and settings any time with "Erase my progress" in the App. Clearing the site data or deleting the App removes everything.</p>',
    permissions: [
      '<b>Camera (optional):</b> used only while you are scanning a QR code that a friend made. The picture is read on your device to find the code. It is not saved and not sent anywhere. You can type or paste the code or choose a picture instead.',
    ],
    thirdParties: [
      '<b>Purchases (planned):</b> the one-time unlock will be sold and processed by Apple or Google. To check whether it was bought, the App will ask Apple\'s or Google\'s own purchase system on the device; no information is sent to us or to any other company.',
      '<b>Sending a program or fault:</b> if you share one, the App makes a code, QR code or file and hands it to the app you pick, such as messages or email. It holds the program, the title and any note you typed. That app has its own privacy practices.',
      '<b>Links out:</b> the App can start an email to us and can open our public pages in your browser. Those use your email app and browser, which have their own privacy practices.',
    ],
  },
};
