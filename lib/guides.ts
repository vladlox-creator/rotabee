// Guides: practical articles for small-business owners. Plain data, rendered by app/guides.

export type Block = string | string[]; // a paragraph, or a bullet list
export type Guide = {
  slug: string;
  title: string;
  description: string;
  tag: 'Rotas' | 'Staff' | 'Rules';
  date: string; // ISO
  author: string;
  takeaways: string[];
  sections: { heading: string; body: Block[] }[];
};

export const GUIDES: Guide[] = [
  {
    slug: 'fair-rota-small-cafe',
    title: 'How to build a fair rota for a small café',
    description: 'Five rules that stop the same people always getting Saturdays, and a weekly routine that takes ten minutes.',
    tag: 'Rotas',
    date: '2026-10-12',
    author: 'Maya Chen',
    takeaways: ['Start from a template, not a blank week', 'Rotate the unpopular shifts on purpose', 'Publish at the same time every week'],
    sections: [
      { heading: 'Why fairness matters more than you think', body: [
        'In a team of six, one unfair rota is all it takes for someone to start job hunting. Staff rarely complain about hours. They complain about always closing on Fridays while someone else always gets Sunday off.',
        'A fair rota isn\'t one where everyone gets what they want. It\'s one where everyone can see the pattern and trust that bad shifts move around.',
      ] },
      { heading: 'Five rules that keep it fair', body: [
        ['Rotate closing and weekend shifts in a visible cycle, for example every third weekend', 'Give each person at least one fixed day off they can plan around', 'Cap back-to-back close-then-open shifts at one a week', 'Ask for availability once a month, not every week', 'When you break a rule, say why in the shift note'],
      ] },
      { heading: 'A ten-minute weekly routine', body: [
        'Pick one time to build next week, for example Thursday after the lunch rush. Copy this week, apply holidays and availability, move the shifts that changed, and check the hours against contracts.',
        'Then publish at the same time every week. Staff stop asking "is the rota out yet?" when they know it always arrives on Thursday at four.',
      ] },
      { heading: 'Common mistakes', body: [
        ['Building the rota around whoever complains loudest', 'Leaving gaps to "sort out later" (they become sick-day panics)', 'Changing a published rota without telling the person affected'],
      ] },
    ],
  },
  {
    slug: 'covering-sick-days',
    title: 'Covering sick days without a group-chat scramble',
    description: 'A simple plan for the 6am "I can\'t come in" message: who to ask, in what order, and how to keep it fair.',
    tag: 'Staff',
    date: '2026-09-28',
    author: 'Maya Chen',
    takeaways: ['Decide the order of who to ask before anyone is sick', 'Offer the shift to everyone qualified at once', 'Track who covers, and thank them on the rota'],
    sections: [
      { heading: 'Plan before the message arrives', body: [
        'The worst time to decide how cover works is 6am with a queue at the door. Agree the process with the team once, write it down, and stick it in the staff app.',
      ] },
      { heading: 'Who to ask, in order', body: [
        ['Part-timers who are under their contracted hours this week', 'Anyone who listed the day as available', 'People who\'d earn overtime, only if the first two can\'t'],
        'Asking in this order keeps wage costs down and spreads extra hours to the people who want them.',
      ] },
      { heading: 'Ask everyone at once', body: [
        'Messaging people one by one takes an hour. Posting an open shift to everyone who qualifies, first to accept takes it, takes minutes. In Rotabee that\'s the Open shift button; on paper it\'s one message to the whole team with a clear "first to reply gets it".',
      ] },
      { heading: 'Keep it fair over time', body: [
        'Keep a simple count of who covers. If the same person always steps in, thank them, and make sure they get first pick of the next popular shift.',
      ] },
    ],
  },
  {
    slug: 'rest-breaks-small-business',
    title: 'Breaks and rest between shifts: a plain-English guide',
    description: 'The rest rules that trip up small rotas most often, explained simply, with examples of rotas that break them.',
    tag: 'Rules',
    date: '2026-09-09',
    author: 'Maya Chen',
    takeaways: ['Check the gap between a close and the next open', 'Longer shifts need a break built in', 'Under-18s have stricter rules'],
    sections: [
      { heading: 'Before you start', body: [
        'Rules differ by country and change over time, so treat this as a starting point and check your local government guidance. The patterns below are the ones that most often catch small rotas out.',
      ] },
      { heading: 'Rest between shifts', body: [
        'Many places require a minimum daily rest, often around 11 hours, between finishing one shift and starting the next. The classic mistake is a close at 23:00 followed by an open at 07:00: only 8 hours.',
        ['Close 23:00, open 07:00: too short in many places', 'Close 21:00, open 08:30: usually fine', 'Close 22:00, start 10:00: fine, and kinder'],
      ] },
      { heading: 'Breaks during a shift', body: [
        'Shifts over about six hours usually need a break, commonly 20 minutes or more. Build it into the shift so it actually happens, rather than hoping it does.',
      ] },
      { heading: 'Weekly rest', body: [
        'Most rules also expect regular full days off, for example one day a week or two days a fortnight. Long runs of days in a row are the easiest thing to spot on a weekly view and the easiest to miss on a spreadsheet.',
      ] },
      { heading: 'Young workers', body: [
        'Staff under 18 usually have stricter limits on hours, breaks and late finishes. Mark them on the rota so you see it when you build the week.',
      ] },
    ],
  },
];

export const readingMinutes = (g: Guide) => {
  const words = g.sections.flatMap((s) => s.body.flat()).join(' ').split(/\s+/).length + g.takeaways.join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};
