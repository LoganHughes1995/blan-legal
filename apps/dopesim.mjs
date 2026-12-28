export default {
  slug: 'dopesim',
  name: 'DopeSim',
  effectiveDate: 'December 28, 2026',
  privacyDate: 'December 28, 2026',
  tagline: 'Long-range rifle ballistics calculator, dope book and Hunt Sim.',
  // Store page text (App Store / Google Play listing, Dec 15, 2026). Shown on the app's web page.
  listing: {
    subtitle: "Long-range dope, wind & holds",
    short: "Rifle dope in MIL or MOA, range cards and a shot log that work offline.",
    description: `Know your hold before you squeeze. Pick your rifle and factory load from the menus, and DopeSim gives you elevation and wind in MIL or MOA, plus the exact clicks for your scope.

Made for hunters and long-range shooters who want dope they can trust without typing in a spec sheet. It works offline at the range and keeps everything on your phone.

DOPE YOU CAN TRUST
• Full point-mass trajectory solver with G1 and G7 drag
• Accounts for air density, uphill and downhill angles, spin drift, Coriolis and powder temperature
• Elevation and windage in MIL, MOA and clicks, plus velocity, energy, time of flight and wind per mph
• Tested against an independent ballistics engine: within 0.03 MOA out to 1,200 yards

YOUR RIFLE, ALREADY FILLED IN
• About 90 popular rifles from Ruger, Remington, Savage, Tikka, Bergara, Browning, Winchester, Henry, Howa, CZ and more
• About 300 factory loads from 19 brands across 39 cartridges
• Missing data is estimated for you, and every guess is listed so you can check it

SEE THE SHOT
• Live reticle with your hold and wind bracket
• Turret view showing where each distance lands on your elevation knob
• Range cards you can print or share

READ THE CONDITIONS
• Local weather from free government sources fills in pressure, temperature, humidity, altitude and wind
• Point the phone at the target for shot direction and angle, or into the wind for wind direction

GET BETTER EVERY TRIP
• Log the dope that actually hit
• True your muzzle velocity or BC from real impacts

HUNT SIM (in DopeSim Full)
Practice the shot before the season: 20 game species, 9 hunt areas, 49 set scenarios and a steel range, solved with your own rifle and load. Uphill and downhill shots, gusting wind, mirage and range estimation included. The Hunt Sim is a practice game, not hunting advice.

Free with one rifle. DopeSim Full is a one-time unlock, not a subscription: unlimited rifles, range cards, the shot log and the Hunt Sim.

Ballistic solutions are predictions. Always confirm your dope with live fire.

Terms of Use: https://blanservicesllc.com/dopesim/terms.html
Privacy Policy: https://blanservicesllc.com/dopesim/privacy.html`,
  },
  // A short "who it's for" line and highlights for the home page, taken from the store text above.
  about: {
    who: "Hunters and long-range shooters who want dope they can trust without typing in a spec sheet.",
    highlights: [
      "Pick from about 90 rifles and 300 factory loads, and every estimated value is listed so you can check it",
      "Elevation and wind in MIL, MOA and exact scope clicks",
      "Accounts for air density, shot angle, spin drift, Coriolis and powder temperature",
      "Local weather fills in the conditions, and logging real hits trues up your data",
      "Free with one rifle, and a one-time unlock adds the rest, including the Hunt Sim practice game",
    ],
  },
  // Paste the live store links here once each app is approved; the web page then shows download and review buttons.
  stores: { appStore: '', googlePlay: '' },
  audience: 'adult',
  minorsNote: 'Anyone younger may use the App only under the direct supervision of a parent or guardian who accepts these Terms, and must follow all firearm laws that apply to minors.',
  purchases: {
    model: 'free+iap',
    iap: 'The free version includes the ballistic calculator and tools for one rifle. <b>DopeSim Full</b> is a one-time, non-consumable in-app purchase (US $7.99 at the time of writing) that unlocks unlimited rifles, range cards, the shot log and the Hunt Sim. It is not a subscription. Features may change or be added over time.',
    testing: 'Test builds and the website version may include every feature at no charge; that does not entitle anyone to them free in the store versions.',
  },
  terms: {
    whatItIs: `<p>DopeSim is a rifle ballistics calculator. It produces <b>predictions</b> of bullet drop, wind drift and holds from the data you enter and from published or estimated figures (ballistic coefficients, muzzle velocities, drag models, atmosphere and weather readings) that can be wrong, incomplete or out of date. Missing data is estimated, and every estimate is a guess. A prediction is not a substitute for confirming your dope by live fire.</p>
<p>The <b>Hunt Sim</b> is a game. Its scenarios, animal reactions, hit-placement outcomes, tracking distances, blood trails, recovery odds and ethics notes are simplified simulations for practice and entertainment. They are not hunting, veterinary, tracking or legal advice and must not be followed or relied on in the field.</p>
<p>Nothing in the App is firearms training, gunsmithing, reloading, legal or professional advice.</p>
<p><b>Pictures may be AI-generated.</b> Some drawings in DopeSim may have been made with AI. The animals are drawn for a game, and their shape, their size and where their vitals are shown may not be correct. Never choose where to aim at a real animal based on a DopeSim drawing; learn shot placement from a hunter-education course and qualified hunters.</p>`,
    safetyTitle: 'firearms',
    safety: `<ul><li>Treat every firearm as if it is loaded. Never point the muzzle at anything you are not willing to destroy. Keep your finger off the trigger until you are ready to shoot.</li>
<li>Be sure of your target and what is beyond it. A calculated hold never replaces positive identification of your target and a safe backstop.</li>
<li>Confirm your data with real shots at the distances you intend to use, and log them. Until then the App's figures are predictions.</li>
<li>Follow all federal, state, local and tribal laws and hunting regulations, including those on legal shooting distances, hours, weapons, ammunition and transport. Take a hunter-education course and learn shot placement and tracking from qualified people.</li>
<li>Never use the App, or look at your phone, in a way that distracts you while handling a loaded firearm.</li></ul>`,
    risks: `<p>Shooting and hunting are dangerous activities that can cause serious injury, death and property damage, including from firearm malfunction, ricochet, missed or misidentified targets, wounded animals, weather, terrain and the actions of others. A wrong input, a wrong published figure, a sensor or weather error, or a software error can make the App's predictions wrong, and a wrong hold can mean a miss, a wounded animal, a bullet landing somewhere you did not intend, or a legal violation.</p>`,
    extraLosses: 'MISSED OR WOUNDED GAME, OR FINES OR PENALTIES',
    indemnityFocus: 'any shot you take or any firearm you handle',
    thirdParty: '<p>Weather comes from free government services (the U.S. National Weather Service and MET Norway); their data can be wrong or unavailable. Factory ammunition figures are copied from published manufacturer data and may differ from your rifle, lot and conditions.</p>',
  },
  privacy: {
    summary: 'DopeSim keeps your rifles, loads and shot log on your own device. It has no accounts, ads, analytics or tracking. Your location is sent only to a free weather service, and only when you ask for local weather.',
    collect: '<p>We do not collect your personal information. We do not receive, store, sell or share your rifles, loads, shot log, location or anything else you enter. The only information that leaves your device is the weather lookup and, in the store apps once purchases are switched on, the purchase check (section 4).</p>',
    device: '<p>Your rifles, scopes, loads, shot log, range cards, settings, the last weather reading and the last location used for it are saved on your device. A logged shot also keeps the location that was filled in when you logged it. They leave it only if you export a backup or CSV file yourself.</p>',
    permissions: [
      '<b>Location (only while using the App):</b> used when you tap <i>Get local weather</i> or turn on weather at launch. Your latitude and longitude are sent over an encrypted connection to the weather service (section 4). Your latitude is also used on the device for the compass (magnetic to true north) and the Coriolis correction.',
      '<b>Motion and compass sensors:</b> read on the device to measure shot direction and angle. This data is not stored or sent anywhere.',
      '<b>Files and sharing:</b> when you export a backup, CSV or range card, the App hands the file to your device\'s share sheet; where it goes next is your choice.',
    ],
    thirdParties: [
      '<b>Weather:</b> the U.S. National Weather Service (api.weather.gov), or MET Norway (api.met.no) outside the U.S., receives the coordinates of a weather request. The request carries no name, account or device ID.',
      '<b>Purchases (store apps, once switched on):</b> RevenueCat, a purchase-checking service working for us, receives an anonymous app-generated ID, your purchase status and store receipt, your IP address and basic technical details (app version, device model, OS) to confirm whether DopeSim Full is unlocked. See revenuecat.com/privacy.',
    ],
  },
};
