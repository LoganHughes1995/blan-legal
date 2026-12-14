export default {
  slug: 'dopebook',
  name: 'DopeBook',
  tagline: 'Long-range rifle ballistics calculator, dope book and Hunt Sim.',
  audience: 'adult',
  minorsNote: 'Anyone younger may use the App only under the direct supervision of a parent or guardian who accepts these Terms, and must follow all firearm laws that apply to minors.',
  purchases: {
    model: 'free+iap',
    iap: 'The free version includes the ballistic calculator and tools for one rifle. <b>DopeBook Full</b> is a one-time, non-consumable in-app purchase (US $7.99 at the time of writing) that unlocks unlimited rifles, range cards, the shot log and the Hunt Sim. It is not a subscription. Features may change or be added over time.',
    testing: 'Test builds and the website version may include every feature at no charge; that does not entitle anyone to them free in the store versions.',
  },
  terms: {
    whatItIs: `<p>DopeBook is a rifle ballistics calculator. It produces <b>predictions</b> of bullet drop, wind drift and holds from the data you enter and from published or estimated figures (ballistic coefficients, muzzle velocities, drag models, atmosphere and weather readings) that can be wrong, incomplete or out of date. Missing data is estimated, and every estimate is a guess. A prediction is not a substitute for confirming your dope by live fire.</p>
<p>The <b>Hunt Sim</b> is a game. Its scenarios, animal reactions, hit-placement outcomes, tracking distances, blood trails, recovery odds and ethics notes are simplified simulations for practice and entertainment. They are not hunting, veterinary, tracking or legal advice and must not be followed or relied on in the field.</p>
<p>Nothing in the App is firearms training, gunsmithing, reloading, legal or professional advice.</p>`,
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
    summary: 'DopeBook keeps your rifles, loads and shot log on your own device. It has no accounts, ads, analytics or tracking. Your location is sent only to a free weather service, and only when you ask for local weather.',
    collect: '<p>We do not collect your personal information. We do not receive, store, sell or share your rifles, loads, shot log, location or anything else you enter. The only information that leaves your device is the weather lookup and, in the store apps once purchases are switched on, the purchase check (section 4).</p>',
    device: '<p>Your rifles, scopes, loads, shot log, range cards, settings and the last weather reading are saved on your device. They leave it only if you export a backup or CSV file yourself.</p>',
    permissions: [
      '<b>Location (only while using the App):</b> used when you tap <i>Get local weather</i> or turn on weather at launch. Your latitude and longitude are sent over an encrypted connection to the weather service (section 4). Your latitude is also used on the device for the compass (magnetic to true north) and the Coriolis correction.',
      '<b>Motion and compass sensors:</b> read on the device to measure shot direction and angle. This data is not stored or sent anywhere.',
      '<b>Files and sharing:</b> when you export a backup, CSV or range card, the App hands the file to your device\'s share sheet; where it goes next is your choice.',
    ],
    thirdParties: [
      '<b>Weather:</b> the U.S. National Weather Service (api.weather.gov), or MET Norway (api.met.no) outside the U.S., receives the coordinates of a weather request. The request carries no name, account or device ID.',
      '<b>Purchases (store apps, once switched on):</b> RevenueCat, a purchase-checking service working for us, receives an anonymous app-generated ID, your purchase status and store receipt, your IP address and basic technical details (app version, device model, OS) to confirm whether DopeBook Full is unlocked. See revenuecat.com/privacy.',
    ],
  },
};
