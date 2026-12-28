// Site copy that changes most often lives here, so it can be edited without touching layouts

export const SITE = {
  name: 'Rotabee',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  email: 'hello@rotabee.example',
  code: 'https://github.com/vladlox-creator/rotabee',
};

export type Plan = {
  id: 'solo' | 'team' | 'group';
  name: string;
  price: number | null; // pounds per month, null = custom
  blurb: string;
  sites: string;
  staff: string;
  features: string[];
};

export const PLANS: Plan[] = [
  {
    id: 'solo', name: 'Solo', price: 9, blurb: 'One café or shop, one rota.',
    sites: '1 site', staff: 'Up to 8 staff',
    features: ['Drag-and-drop rota', 'Shift swaps and open shifts', 'Holiday requests', 'Labour cost and overtime warnings'],
  },
  {
    id: 'team', name: 'Team', price: 29, blurb: 'For owners running more than one place.',
    sites: '3 sites', staff: 'Up to 40 staff',
    features: ['Everything in Solo', 'Staff shared between sites', 'Payroll export (CSV)'],
  },
  {
    id: 'group', name: 'Group', price: null, blurb: 'Chains and franchises.',
    sites: 'Unlimited sites', staff: 'Unlimited staff',
    features: ['Everything in Team', 'Area manager view', 'Onboarding call', 'Priority support'],
  },
];

export const COMPARE: [string, string, string, string][] = [
  ['Sites', '1', '3', 'Unlimited'],
  ['Staff', '8', '40', 'Unlimited'],
  ['Rota builder and templates', 'Yes', 'Yes', 'Yes'],
  ['Staff app, free for everyone', 'Yes', 'Yes', 'Yes'],
  ['Shift swaps', 'Yes', 'Yes', 'Yes'],
  ['Open shifts', 'Yes', 'Yes', 'Yes'],
  ['Holiday requests', 'Yes', 'Yes', 'Yes'],
  ['Labour cost per day and week', 'Yes', 'Yes', 'Yes'],
  ['Overtime and rest warnings', 'Yes', 'Yes', 'Yes'],
  ['Shifts by text for staff without the app', 'Yes', 'Yes', 'Yes'],
  ['Shift notes and change history', 'Yes', 'Yes', 'Yes'],
  ['Staff shared between sites', '—', 'Yes', 'Yes'],
  ['Area manager view', '—', '—', 'Yes'],
  ['Payroll export', '—', 'CSV', 'CSV + API'],
  ['Support', 'Email', 'Email', 'Phone, same day'],
];

export type Story = {
  slug: string;
  business: string;
  kind: string;
  place: string;
  staff: number;
  headline: string;
  numbers: { label: string; before: string; after: string }[];
  problem: string[];
  setup: string[];
  quote: { text: string; who: string };
};

export const STORIES: Story[] = [
  {
    slug: 'little-ember-cafe',
    business: 'Little Ember Café',
    kind: 'Café',
    place: 'Leeds',
    staff: 7,
    headline: 'Sunday nights back for the owner',
    numbers: [
      { label: 'Time to build the rota', before: '3 hours', after: '12 min' },
      { label: 'Uncovered shifts a month', before: '4', after: '0' },
      { label: 'Texts about swaps a week', before: '30+', after: '2' },
    ],
    problem: [
      'Priya built the rota every Sunday night in a spreadsheet, then sent a photo of it to the staff group chat.',
      'Swaps happened in private messages, so the spreadsheet was wrong by Tuesday and nobody knew who was really opening.',
    ],
    setup: [
      'She copied last month\'s pattern into Rotabee once. Now each week starts from that template and she only moves the shifts that change.',
      'Staff swap shifts in the app. Priya gets one notification to approve, and the rota updates for everyone.',
    ],
    quote: { text: 'I used to dread Sundays. Now the rota is done before my coffee goes cold.', who: 'Priya Shah, owner' },
  },
  {
    slug: 'two-ovens-bakery',
    business: 'Two Ovens Bakery',
    kind: 'Bakery, 2 sites',
    place: 'Bristol',
    staff: 16,
    headline: 'One rota for two shops and a 4am bake',
    numbers: [
      { label: 'Overtime per month', before: '£1,240', after: '£310' },
      { label: 'Rotas to manage', before: '2 spreadsheets', after: '1 view' },
      { label: 'Missed early starts', before: '3 a month', after: 'None since March' },
    ],
    problem: [
      'Two shops shared bakers, but each manager kept their own rota. The same person was sometimes booked in both places.',
      'Overtime crept up because nobody could see a baker\'s total hours across both sites.',
    ],
    setup: [
      'The Team plan puts both sites on one screen. A baker booked at one shop shows as busy at the other.',
      'Weekly labour cost sits next to the rota, so managers catch overtime before they publish the week.',
    ],
    quote: { text: 'We cut overtime by three quarters in the first two months. It paid for itself in week one.', who: 'Tom Reyes, co-owner' },
  },
  {
    slug: 'spoke-and-chain',
    business: 'Spoke & Chain',
    kind: 'Bike shop and workshop',
    place: 'Cambridge',
    staff: 5,
    headline: 'Summer weekends covered, without a group chat',
    numbers: [
      { label: 'Time to fill a sick day', before: '2 hours', after: '15 min' },
      { label: 'Weekend gaps in summer', before: '6', after: '1' },
      { label: 'Holiday clashes', before: 'Every August', after: 'None' },
    ],
    problem: [
      'The shop is quiet in winter and packed every summer weekend. Holidays all landed in August, and nobody noticed until it was too late.',
    ],
    setup: [
      'Holiday requests now go through Rotabee, and a request that leaves a weekend uncovered is flagged before it\'s approved.',
      'When someone calls in sick, the owner posts the open shift and the first free mechanic takes it from their phone.',
    ],
    quote: { text: 'Posting an open shift and having it taken in fifteen minutes still feels like magic.', who: 'Dan Okafor, owner' },
  },
];

export const FAQ: [string, string][] = [
  ['Do my staff need to pay?', 'No. You pay for the plan, and every staff member gets the app for free.'],
  ['Can I import my spreadsheet?', 'Yes. Paste your current rota and Rotabee turns it into a template you can reuse every week.'],
  ['What if a staff member doesn\'t have a smartphone?', 'They get their shifts by text message, and you can make swaps for them.'],
  ['Can I cancel anytime?', 'Yes. Plans are monthly, there\'s no contract, and you can export your rotas before you go.'],
  ['Does it work for more than one site?', 'The Team plan covers 3 sites, with staff shared between them. Group covers any number.'],
];

// Billing answers, kept in line with the Terms page
export const BILLING_FAQ: [string, string][] = [
  ['How does the free trial work?', 'You get 14 days free with no card. If you don\'t subscribe by the end, your rota becomes read-only, and you can still export it.'],
  ['Can I cancel anytime?', 'Yes, from Settings → Billing. Your plan runs to the end of the month you\'ve paid for, then stops. There\'s no cancellation fee.'],
  ['What happens if a payment fails?', 'We retry over 7 days and email you each time. After 14 days the rota becomes read-only until it\'s paid, and nothing is deleted.'],
  ['What if I move up a plan mid-month?', 'It switches on straight away and you pay the difference for the rest of the month. Moving down takes effect next month.'],
  ['What if I go over my staff limit?', 'We let you know and give you 14 days to move up a plan or archive staff. Nothing stops working in the meantime.'],
  ['Do you offer refunds?', 'We don\'t refund part months, but if Rotabee is down for more than 24 hours in a month, ask and we refund the whole month.'],
  ['Is tax included?', 'No. Prices are before VAT, and we add it where the law requires it.'],
];

// Search landing pages. Benefits only, with no customer claims, and each links to its labelled example.
export const SEGMENTS: { slug: string; name: string; title: string; description: string; headline: string; intro: string; fixes: [string, string][]; planNote: string; story: string }[] = [
  {
    slug: 'cafes', name: 'Cafés', story: 'little-ember-cafe',
    title: 'Staff rota app for cafés',
    description: 'Early opens, weekend rushes and students who swap every week. Build your café rota in minutes, and let staff swap from their phones.',
    headline: 'A café rota that survives the week',
    intro: 'Early opens, weekend rushes and students whose timetables change. Rotabee keeps the week in one place, so a swap doesn\'t mean a dozen messages.',
    fixes: [
      ['Someone can\'t open on Saturday, and you find out on Friday night', 'Post an open shift to everyone who\'s free, and the first to tap takes it'],
      ['Swaps are agreed in the group chat, so the rota is wrong by Tuesday', 'Staff swap in the app, you approve, and the rota updates for everyone'],
      ['A close followed by an open leaves someone with barely any sleep', 'Short rest between shifts is flagged before you publish'],
    ],
    planNote: 'Most single cafés with up to 8 staff fit the Solo plan.',
  },
  {
    slug: 'bakeries', name: 'Bakeries', story: 'two-ovens-bakery',
    title: 'Staff rota app for bakeries',
    description: 'Early bakes, shared bakers and more than one shop. See every site on one rota, and stop booking the same baker twice.',
    headline: 'Early starts, shared bakers, one rota',
    intro: 'When the first shift starts before anyone else is awake, there\'s no room for confusion. Rotabee puts bakers and counter staff on one rota, across every shop.',
    fixes: [
      ['The same baker gets booked at two shops', 'With the Team plan, someone booked at one site shows as busy at the others'],
      ['Nobody can see a baker\'s total hours across sites', 'Hours and overtime add up per person as you build the week'],
      ['A 4am start depends on everyone remembering a change', 'Published changes go straight to phones, or by text'],
    ],
    planNote: 'One shop with up to 8 staff fits Solo. Two or three shops need Team, for sharing staff between sites.',
  },
  {
    slug: 'shops', name: 'Shops', story: 'spoke-and-chain',
    title: 'Staff rota app for small shops',
    description: 'Part-timers, seasonal peaks and holidays that all land in August. Plan your shop\'s rota around the people you actually have.',
    headline: 'Enough people on the shop floor, even in August',
    intro: 'Part-timers, seasonal peaks and holidays that all land in the same fortnight. Rotabee shows the clash before you approve it, not when the shift is empty.',
    fixes: [
      ['Three people ask for the same week off', 'Holiday clashes are flagged before you approve a request'],
      ['Part-timers\' availability lives in your head', 'Each person\'s usual availability is saved, so you plan around it'],
      ['Saturdays cost more than you thought', 'See the wage bill per day while you build the week'],
    ],
    planNote: 'Most small shops with up to 8 staff fit the Solo plan.',
  },
];
