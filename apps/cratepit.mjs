export default {
  slug: 'cratepit',
  // Played in the browser: /cratepit/ is the game itself, so no app page is made. It is listed on /games/ (GAMES in build.mjs).
  game: true,
  hosted: true,
  effectiveDate: 'December 27, 2026',
  privacyDate: 'January 2, 2027',
  name: 'CratePit',
  tagline: 'A 3D falling-crates puzzle. Fill a whole layer with no holes to make it vanish.',
  stores: { appStore: '', googlePlay: '' },
  purchases: { model: 'free' },
  terms: {
    whatItIs: `<p>CratePit is a free puzzle game you play in your web browser. Scores are for fun: they have no cash value, and there are no prizes. We may change the rules, fix the scoring, reset the daily pit or take the game down at any time.</p>`,
    safetyTitle: 'playing safely',
    safety: `<ul><li>Do not play while driving, walking near traffic, or doing anything else that needs your attention.</li>
<li>Take breaks. Stop if your eyes, hands or head start to hurt.</li>
<li>The game has moving 3D pictures and short flashes when a layer vanishes. If you have ever had seizures or are sensitive to flashing or moving images, ask a doctor before playing.</li></ul>`,
    risks: `<p>Playing on a screen can distract you from what is around you, and long sessions can cause eye strain, sore hands or motion discomfort. You decide when, where and how long to play.</p>`,
    minorsNote: 'Anyone younger may play with the permission of a parent or guardian who accepts these Terms.',
    indemnityFocus: 'how you use the App',
  },
  privacy: {
    summary: 'CratePit has no accounts, ads or cookies. It counts visits and daily pit scores without a name, account or device ID, and you can turn that off. Your games and settings are saved only on your device.',
    collect: `<p>We do not ask for your name, email address, birthday, location or any other personal information. To see how many people play and how hard the daily pit is, the App sends two small counts over the internet:</p>
<ul><li><b>Once a day when you open it:</b> the date you first played and today's date. Many people share the same dates, so this does not point to you.</li>
<li><b>When you finish a daily pit:</b> which day's pit it was, your score, how many layers you cleared and how many crates you placed. We compare your score with the other scores from that day and show you only how many you beat, tied or trailed. Nobody is shown anyone else's score, and there are no names to show.</li></ul>
<p>No name, account, device ID or advertising ID is sent with them. We keep only the totals for each day and the list of daily scores.</p>
<p><b>To turn counting off</b> on a device, open <a href="https://blanservicesllc.com/cratepit/?nocount">blanservicesllc.com/cratepit/?nocount</a> once in the browser you play in. Your daily scores are then not kept. To show how you did that day, the App still sends the score to compare it, without adding it to the list. A browser that sends a Global Privacy Control signal sends us nothing, so its scores are not compared.</p>`,
    device: '<p>Your best scores, today\'s daily pit so you can finish it later, your daily streak, your settings (sound, vibration, controls, map and timed or no rush), whether you have finished the learning run, the date you first played, and whether you turned counting off.</p>',
    permissions: [],
    thirdParties: ['<b>Counting (Supabase):</b> the counts described in section 1 are kept in a database hosted for us by Supabase in the United States. Like any web host, Supabase may log technical information such as your IP address to deliver and secure its service. We do not put IP addresses in our counts. See the <a href="https://supabase.com/privacy">Supabase Privacy Policy</a>.'],
    counting: '<p>The App contains <b>no advertising, cookies or data-broker software</b>. The only measuring it does is the anonymous counting in section 1. We do not sell or share your personal information, or use it for targeted advertising.</p>',
    children: '<p>CratePit is a general-audience game and is not directed to children under 13. We do not knowingly collect personal information from anyone, including children. If you believe a child has sent us personal information, contact us and we will delete it.</p>',
  },
};
