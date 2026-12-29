// Site copy that changes most often lives here, so it can be edited without touching layouts

export const SITE = {
  name: 'Rotabee',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  email: 'hello@rotabee.example',
  code: 'https://github.com/vladlox-creator/rotabee',
};

// The plans differ only in size. Prices are pounds per month.
export type Plan = { id: 'solo' | 'team'; name: string; price: number; sites: string; staff: string };
export const PLANS: Plan[] = [
  { id: 'solo', name: 'Solo', price: 9, sites: 'One café or shop', staff: 'Up to 8 people' },
  { id: 'team', name: 'Team', price: 29, sites: 'Up to three places', staff: 'Up to 40 people' },
];

// Only what the builder at /try really does
export const INCLUDED: [string, string][] = [
  ['The week', 'Add shifts, drag them between people and days, and copy last week.'],
  ['The checks', 'Overtime, short rest, double bookings, days off, and hours with nobody on.'],
  ['The money', 'What each day and the whole week costs in wages, as you build it.'],
  ['The phones', 'Each person sees their own shifts, and can take an open one.'],
  ['In and out', 'Paste a rota from Excel or Google Sheets. Print it, or download it as a CSV.'],
];

export const FAQ: [string, string][] = [
  ['Is Rotabee a real company?', 'No, it\'s a demo project. The rota works, but there are no accounts, no app in the app stores, and nobody will charge you.'],
  ['Can I put my own café in?', 'Yes. Edit team changes names, pay, contract hours and days off. Or paste your spreadsheet, and it brings in the people and their shifts together.'],
  ['Will my staff get it on their phones?', 'Not from the demo. The phone next to the rota shows what each of them would see.'],
  ['Where is my rota saved?', 'In this browser, on this device, and nowhere else. If you clear your browser data it\'s gone, so download a copy if you want to keep it.'],
  ['Does it do night shifts?', 'Not past midnight. A shift has to end on the day it starts.'],
];

export const PRICE_FAQ: [string, string][] = [
  ['Do my staff pay?', 'No. The price is for the business, however many of them open it.'],
  ['Why isn\'t it a price per person?', 'So that a student who works one Saturday doesn\'t cost you the same as a manager.'],
  ['What if we\'re bigger than that?', 'More than three places or 40 people would need its own price. Write to us and say how many.'],
];
