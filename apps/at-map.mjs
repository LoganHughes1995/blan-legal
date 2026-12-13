const trailRisk = `<p>Hiking and backpacking, including on the Appalachian Trail, are dangerous activities that can cause serious injury, illness or death. Risks include falls, steep and rocky terrain, river and stream crossings, lightning, hypothermia, heat illness, dehydration, contaminated water, wildlife (including bears, snakes and ticks that carry disease), getting lost, lack of cell service, delayed rescue, vehicle traffic at road crossings, and the actions of other people. Trail routes, shelters, water sources, parking, roads and town services change, close or move without notice.</p>`;
export { trailRisk };

export default {
  slug: 'at-map',
  name: 'AT Map',
  tagline: 'A funny, friendly illustrated map of the Appalachian Trail, Springer Mountain to Katahdin.',
  audience: 'general',
  purchases: { model: 'free' },
  terms: {
    whatItIs: `<p>AT Map is an illustrated, humorous map of the Appalachian Trail for <b>entertainment and trip-planning inspiration only</b>. Mileages, elevations, water sources, shelter capacities, access points, parking and town services are approximate, simplified and may be out of date. Characters, jokes and stories are fictional. The virtual hike is a game.</p>
<p><b>AT Map is not a navigation tool.</b> Do not use it to navigate, to find water or shelter, or to make safety decisions. AT Map is not affiliated with or endorsed by the Appalachian Trail Conservancy, the National Park Service, the U.S. Forest Service or any trail club, and uses no official logos or blazes.</p>`,
    safetyTitle: 'on the trail',
    safety: `<ul><li>Before any hike, check current official sources (the Appalachian Trail Conservancy, the National Park Service, the land manager and local trail clubs) for route, closures, water, weather, permits and regulations.</li>
<li>Carry a real map and compass or a dedicated navigation device, and know how to use them. Tell someone your plan.</li>
<li>Carry enough water, food, clothing and gear for the conditions, and treat all water.</li>
<li>Follow Leave No Trace principles and all regulations, including food-storage and camping rules.</li></ul>`,
    risks: trailRisk,
    indemnityFocus: 'any hike or trip you take',
    thirdParty: '<p>State borders are simplified from Natural Earth (public domain). The trail route is simplified from the NPS Appalachian National Scenic Trail / ATC official route centerline, credited with thanks; those organizations do not endorse the App.</p>',
  },
  privacy: {
    summary: 'AT Map collects nothing. Your passport stamps, virtual hike and settings stay on your device. No accounts, ads, analytics or tracking.',
    collect: '<p>Nothing. We do not receive, store, sell or share any information about you or how you use the App.</p>',
    device: '<p>Your Trail Passport stamps, virtual-hike progress, season and unit settings are saved on your device.</p>',
    permissions: [
      '<b>Sharing:</b> when you share a postcard, the App hands the image to your device\'s share sheet; where it goes next is your choice.',
    ],
    thirdParties: [],
  },
};
