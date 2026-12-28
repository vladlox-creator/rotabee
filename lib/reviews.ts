// Sample reviews for the demo: fictional owners, managers and staff (the page says so)

export const KINDS = ['Café', 'Bakery', 'Restaurant', 'Shop', 'Multi-site'] as const;
export type Kind = (typeof KINDS)[number];

export type Review = {
  name: string;
  role: string;
  business: string;
  kind: Kind;
  stars: 1 | 2 | 3 | 4 | 5;
  date: string; // ISO
  text: string;
  feature?: boolean; // shown larger
};

export const REVIEWS: Review[] = [
  { name: 'Priya Shah', role: 'Owner', business: 'Little Ember Café', kind: 'Café', stars: 5, date: '2026-10-21', feature: true,
    text: 'I used to spend Sunday nights on the rota. Now it takes the time it takes my coffee to cool. My staff stopped messaging me at midnight about swaps, which might be the best part.' },
  { name: 'Tom Reyes', role: 'Co-owner', business: 'Two Ovens Bakery', kind: 'Multi-site', stars: 5, date: '2026-10-14',
    text: 'Overtime down by three quarters in two months. Seeing the cost while I build the week changed how I plan.' },
  { name: 'Dan Okafor', role: 'Owner', business: 'Spoke & Chain', kind: 'Shop', stars: 5, date: '2026-10-09',
    text: 'Posting an open shift and having it taken in fifteen minutes still feels like magic.' },
  { name: 'Ellie Marsh', role: 'Barista', business: 'The Daily Grind', kind: 'Café', stars: 5, date: '2026-10-05',
    text: 'As staff I love it. I see my shifts on my phone, I swap with Jo in two taps, and I know my hours for the month.' },
  { name: 'Marco Bellini', role: 'Head chef', business: 'Osteria Nove', kind: 'Restaurant', stars: 4, date: '2026-09-29',
    text: 'Kitchen and front of house on one rota at last. I\'d love split shifts to be easier to set up, but the support team showed me a workaround the same day.' },
  { name: 'Hannah Lee', role: 'Manager', business: 'Mint & Mortar', kind: 'Shop', stars: 5, date: '2026-09-24', feature: true,
    text: 'We tried two bigger tools first. Both needed a training day. Rotabee needed ten minutes, and the Saturday staff figured out the app without asking me anything.' },
  { name: 'Sean Byrne', role: 'Owner', business: 'Crumb & Co', kind: 'Bakery', stars: 5, date: '2026-09-18',
    text: 'The 4am bake used to be a guessing game. Now nobody turns up to a locked door.' },
  { name: 'Aisha Rahman', role: 'Operations lead', business: 'Brew Bros (4 sites)', kind: 'Multi-site', stars: 5, date: '2026-09-12',
    text: 'Moving staff between sites used to take three phone calls. Now I drag them across and everyone gets notified.' },
  { name: 'Josh Turner', role: 'Owner', business: 'Turner\'s Fish Bar', kind: 'Restaurant', stars: 4, date: '2026-09-07',
    text: 'Does exactly what it says. The payroll export saves my accountant an hour a week, and he\'s stopped grumbling at me.' },
  { name: 'Grace Okoye', role: 'Shift lead', business: 'Little Ember Café', kind: 'Café', stars: 5, date: '2026-09-02',
    text: 'Holiday requests used to live on a sticky note behind the till. Now I can see who\'s off before I even ask.' },
  { name: 'Lukas Weber', role: 'Owner', business: 'Pretzel Haus', kind: 'Bakery', stars: 5, date: '2026-08-27',
    text: 'Cheap, simple, and it just works. I pay less for it than for the bin collection.' },
  { name: 'Nadia Kovač', role: 'Manager', business: 'Page Turner Books', kind: 'Shop', stars: 5, date: '2026-08-20',
    text: 'Our part-timers are students with changing timetables. Availability in the app means I stop building rotas nobody can work.' },
  { name: 'Ollie Grant', role: 'Owner', business: 'Grant & Daughters Deli', kind: 'Shop', stars: 3, date: '2026-08-15',
    text: 'Good for the rota, but I wanted it to do clocking in too. They told me honestly it doesn\'t, and pointed me to a tool that does.' },
  { name: 'Sofia Martins', role: 'Owner', business: 'Pastel', kind: 'Café', stars: 5, date: '2026-08-11', feature: true,
    text: 'The little warning when someone goes over their contracted hours has saved me from at least three awkward conversations. It\'s the feature I didn\'t know I needed.' },
  { name: 'Ben Carter', role: 'Floor manager', business: 'The Copper Pot', kind: 'Restaurant', stars: 5, date: '2026-08-04',
    text: 'Friday night cover sorted by Tuesday, every week. That never happened before.' },
  { name: 'Mei Lin', role: 'Owner', business: 'Steam Bun House', kind: 'Restaurant', stars: 5, date: '2026-07-30',
    text: 'My mum runs the second shop and she isn\'t techy. She uses it every day without calling me. That\'s my review.' },
  { name: 'Ravi Patel', role: 'Area manager', business: 'Daily Bread (6 sites)', kind: 'Multi-site', stars: 4, date: '2026-07-22',
    text: 'The area view gives me every shop\'s week on one screen. I\'d like more reports, but the basics are rock solid.' },
  { name: 'Chloe Adams', role: 'Barista', business: 'Pastel', kind: 'Café', stars: 5, date: '2026-07-16',
    text: 'I picked up three extra shifts last month from the open shifts list. Easiest money I\'ve made.' },
  { name: 'Femi Adeyemi', role: 'Owner', business: 'Rise Bakehouse', kind: 'Bakery', stars: 5, date: '2026-07-09',
    text: 'Setup took one evening. I pasted my spreadsheet and it was all there, colours and all.' },
  { name: 'Isla Fraser', role: 'Owner', business: 'Wool & Wild', kind: 'Shop', stars: 5, date: '2026-07-02',
    text: 'Two staff and me. I thought I was too small for software. I wasn\'t: it saves me an hour every week.' },
  { name: 'Diego Romero', role: 'Owner', business: 'Taco Libre', kind: 'Restaurant', stars: 5, date: '2026-06-25',
    text: 'Summer festival season used to break us. This year we covered every shift, and nobody worked twelve days in a row.' },
  { name: 'Kate Morgan', role: 'Co-owner', business: 'Two Ovens Bakery', kind: 'Multi-site', stars: 5, date: '2026-06-18',
    text: 'Tom made me write this. Fine: it\'s brilliant, and I\'ve stopped double-booking bakers.' },
  { name: 'Yusuf Demir', role: 'Owner', business: 'Kahve', kind: 'Café', stars: 4, date: '2026-06-10',
    text: 'Great app. The only thing I miss is a Turkish version for two of my older staff, and they say it\'s coming.' },
  { name: 'Amelia Price', role: 'Manager', business: 'Bloom Florist', kind: 'Shop', stars: 5, date: '2026-06-03',
    text: 'Valentine\'s and Mother\'s Day planned weeks ahead, with the extra cost right there. My boss finally trusts my rotas.' },
];

export const average = (list: Review[]) => list.reduce((s, r) => s + r.stars, 0) / list.length;
