// The savings calculator's maths, kept apart from the UI so it can be tested

export type SavingsInput = {
  staff: number;          // people on the rota
  sites: number;
  rotaHours: number;      // hours a week spent building and fixing the rota today
  hourValue: number;      // what an hour of the owner's time is worth, $
  overtimeHours: number;  // overtime hours a week across the team today
  overtimeCut: number;    // share of that overtime the visitor expects to cut, %
  percent: number;        // share of rota time the visitor expects to save
  wage: number;           // average hourly wage, $
};

// Stated on the page next to the result, so the numbers are honest about where they come from
export const ASSUMPTIONS = {
  overtimePremium: 1.5,
  weeks: 52,
};

export function planFor(staff: number, sites: number): { name: string; monthly: number | null } {
  if (sites <= 1 && staff <= 8) return { name: 'Solo', monthly: 9 };
  if (sites <= 3 && staff <= 40) return { name: 'Team', monthly: 29 };
  return { name: 'Group', monthly: null };
}

export function savings(i: SavingsInput) {
  const hoursSaved = i.rotaHours * (i.percent / 100) * ASSUMPTIONS.weeks;
  const timeValue = hoursSaved * i.hourValue;
  const overtimeSaved = i.overtimeHours * (i.overtimeCut / 100) * i.wage * ASSUMPTIONS.overtimePremium * ASSUMPTIONS.weeks;
  const plan = planFor(i.staff, i.sites);
  const planCost = plan.monthly === null ? null : plan.monthly * 12;
  const net = planCost === null ? null : timeValue + overtimeSaved - planCost;
  return { hoursSaved: Math.round(hoursSaved), timeValue: Math.round(timeValue), overtimeSaved: Math.round(overtimeSaved), plan, planCost, net: net === null ? null : Math.round(net) };
}
