// One entry per calculator: its own inputs, its own math, its own explanation and sources.
// The same compute() runs at build time (the default result in the HTML) and in the browser.

export const Y2026 = {
  standardDeduction: { single: 16100, married: 32200, head: 24150 }, // IRS IR-2025-103
  brackets: {
    single: [[12400, 0.1], [50400, 0.12], [105700, 0.22], [201775, 0.24], [256225, 0.32], [640600, 0.35], [Infinity, 0.37]],
    married: [[24800, 0.1], [100800, 0.12], [211400, 0.22], [403550, 0.24], [512450, 0.32], [768700, 0.35], [Infinity, 0.37]],
    head: [[17700, 0.1], [67450, 0.12], [105700, 0.22], [201750, 0.24], [256200, 0.32], [640600, 0.35], [Infinity, 0.37]],
  },
  ssWageBase: 184500, // SSA 2026
  ssRate: 0.062,
  medicareRate: 0.0145,
  extraMedicareRate: 0.009,
  extraMedicareAbove: 200000,
  exemptWeekly: 684,
  hceAnnual: 107432,
};

export const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number.isFinite(n) ? n : 0);
const pct = (n) => `${(Number.isFinite(n) ? n : 0).toFixed(1)}%`;

export function federalTax(taxable, status) {
  let tax = 0;
  let low = 0;
  for (const [top, rate] of Y2026.brackets[status] || Y2026.brackets.single) {
    if (taxable <= low) break;
    tax += (Math.min(taxable, top) - low) * rate;
    low = top;
  }
  return tax;
}

export function takeHome({ gross, status = "single", k401 = 0, stateRate = 0 }) {
  const federal = federalTax(Math.max(0, gross - k401 - Y2026.standardDeduction[status]), status);
  const ss = Math.min(gross, Y2026.ssWageBase) * Y2026.ssRate;
  const medicare = gross * Y2026.medicareRate + Math.max(0, gross - Y2026.extraMedicareAbove) * Y2026.extraMedicareRate;
  const state = Math.max(0, gross - k401) * (stateRate / 100);
  return { federal, ss, medicare, state, net: Math.max(0, gross - k401 - federal - ss - medicare - state) };
}

const num = (id, label, value, extra = {}) => ({ id, label, value, step: "any", min: 0, ...extra });
const select = (id, label, value, options) => ({ id, label, value, options });
const STATUS = select("status", "Filing status", "single", [["single", "Single"], ["married", "Married filing jointly"], ["head", "Head of household"]]);
const STATE_RATE = num("stateRate", "Your state income tax, effective % (0 if none)", 0);

const IRS_2026 = ["IRS: 2026 inflation adjustments (brackets and standard deduction)", "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill"];
const SSA_BASE = ["SSA: contribution and benefit base", "https://www.ssa.gov/oact/cola/cbb.html"];
const DOL_OT = ["DOL Fact Sheet #23: overtime pay requirements", "https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay"];
const CFR_778 = ["29 CFR Part 778: overtime compensation", "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-B/part-778"];

export const CALCULATORS = {
  "hourly-to-salary-calculator": {
    inputs: [num("rate", "Hourly rate ($)", 22), num("hours", "Regular hours per week", 40), num("ot", "Overtime hours per week", 0), num("weeks", "Paid weeks per year", 52)],
    compute: (v) => {
      const week = v.rate * v.hours + v.rate * 1.5 * v.ot;
      const year = week * v.weeks;
      return [["Annual gross pay", money(year)], ["Per month (annual ÷ 12)", money(year / 12)], ["Every two weeks", money(week * 2)], ["Per week", money(week)]];
    },
    how: [
      "Annual pay is your weekly pay multiplied by the number of weeks you are actually paid. A full-time year of 40 hours over 52 weeks is 2,080 hours, which is why doubling an hourly rate and adding three zeros gives a quick estimate: $22 an hour is about $44,000, and exactly $45,760.",
      "Two inputs change the answer more than people expect. Paid weeks matters if you are not paid for holidays or time off: two unpaid weeks remove 80 hours of pay. Overtime matters because covered non-exempt workers earn at least one and a half times the regular rate after 40 hours in a workweek, so five overtime hours are worth seven and a half straight-time hours.",
      "The monthly figure is the annual total divided by twelve. It will not match any single month of biweekly pay: two months a year contain three paychecks.",
    ],
    faqs: [
      ["Is 2,080 hours always the right number?", "It is the convention for 40 hours × 52 weeks. Some years have 261 or 262 working days, and employers that quote a salary may use 2,087 hours (the federal government's divisor). Use your own paid weeks and hours for a figure that matches your situation."],
      ["Should I include overtime in a salary comparison?", "Only if the overtime is reliable. Compare the base figure first (overtime set to 0), then add the overtime separately so you know how much of the total depends on it."],
    ],
    sources: [DOL_OT],
    guide: "hourly-to-salary-annual-breakdown",
  },

  "salary-to-hourly-calculator": {
    inputs: [num("salary", "Annual salary ($)", 62000), num("hours", "Hours you really work per week", 45), num("weeks", "Weeks you work per year", 49)],
    compute: (v) => {
      const worked = v.hours * v.weeks;
      return [["Real hourly rate", money(v.salary / worked)], ["Paper rate (salary ÷ 2,080)", money(v.salary / 2080)], ["Hours worked per year", worked.toLocaleString("en-US")], ["Weekly gross (salary ÷ 52)", money(v.salary / 52)]];
    },
    how: [
      "The usual conversion divides a salary by 2,080. That is the paper rate. This calculator also divides by the hours you actually put in, which is the number to use when you compare a salaried offer with an hourly one.",
      "Take the default: $62,000 with 45-hour weeks and 49 worked weeks. The paper rate is $29.81, but across 2,205 real hours the job pays $28.12 an hour. Weeks of paid leave raise your real rate, because you are paid without working them; unpaid extra hours lower it.",
      "If you are salaried but non-exempt, extra hours over 40 are not free: the employer still owes overtime. Whether you are exempt depends on both a salary test and a duties test, not on the job title.",
    ],
    faqs: [
      ["Why is my real rate lower than the one my employer quotes?", "Employers divide by scheduled hours. Every unpaid hour beyond the schedule spreads the same salary over more time."],
      ["Does a salary mean no overtime?", "No. Under federal rules the white-collar exemptions need a salary of at least $684 a week and duties that qualify. A salaried employee who fails either test is still owed overtime."],
    ],
    sources: [["DOL Fact Sheet #17A: white-collar exemptions", "https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime"], DOL_OT],
    guide: "salary-to-hourly-rate-converter",
  },

  "hourly-paycheck-tax-calculator": {
    name: "Take-Home Pay Calculator (2026)",
    inputs: [num("rate", "Hourly rate ($)", 24), num("hours", "Hours per week", 40), select("periods", "Paid", "26", [["52", "Weekly"], ["26", "Every two weeks"], ["24", "Twice a month"], ["12", "Monthly"]]), STATUS, num("k401", "401(k) per year ($)", 0), STATE_RATE],
    compute: (v) => {
      const gross = v.rate * v.hours * 52;
      const t = takeHome({ gross, status: v.status, k401: v.k401, stateRate: v.stateRate });
      const p = Number(v.periods);
      return [["Take-home per paycheck", money(t.net / p)], ["Gross per paycheck", money(gross / p)], ["Federal income tax per paycheck", money(t.federal / p)], ["Social Security + Medicare per paycheck", money((t.ss + t.medicare) / p)], ["State tax per paycheck", money(t.state / p)], ["Take-home per year", money(t.net)]];
    },
    how: [
      "The estimate works in three layers. Social Security takes 6.2% of wages up to $184,500 and Medicare takes 1.45% of all wages, with an extra 0.9% on wages above $200,000. These start from your gross pay; a traditional 401(k) contribution does not reduce them.",
      "Federal income tax is figured on gross pay minus your 401(k) contribution and the 2026 standard deduction: $16,100 single, $32,200 married filing jointly, $24,150 head of household. Only the dollars inside each bracket are taxed at that bracket's rate, so a raise never lowers your take-home pay by pushing you into a higher bracket.",
      "State income taxes differ too much to guess, so you enter your own effective rate. Texas, Florida, Washington and a few other states levy no tax on wages; for them leave it at 0.",
      "This is an annual tax estimate split evenly across paychecks. Your employer withholds using your Form W-4 and the IRS withholding tables, so a real pay stub can differ, especially if you have dependents, a second job or pre-tax health premiums.",
    ],
    faqs: [
      ["Why does my pay stub not match to the cent?", "Withholding follows your W-4 entries and per-period tables. Credits, health premiums, HSA contributions and local taxes are not part of this estimate."],
      ["Does this include the federal deductions for tips and overtime premiums?", "No. For 2025 through 2028 some tip income and the premium part of overtime can be deducted on the tax return, subject to limits. They change your refund or balance due, and are not modelled here."],
    ],
    sources: [IRS_2026, SSA_BASE, ["IRS Publication 15-T: federal income tax withholding methods", "https://www.irs.gov/publications/p15t"]],
    guide: "hourly-paycheck-tax-breakdown",
  },

  "overtime-pay-calculator": {
    name: "Time and a Half Overtime Calculator",
    inputs: [num("rate", "Regular hourly rate ($)", 20), num("hours", "Total hours this week", 48), select("mult", "Overtime multiplier", "1.5", [["1.5", "1.5× (federal minimum)"], ["2", "2× (double time, if your state or contract gives it)"]])],
    compute: (v) => {
      const straight = Math.min(v.hours, 40) * v.rate;
      const otHours = Math.max(0, v.hours - 40);
      const ot = otHours * v.rate * Number(v.mult);
      return [["Gross pay this week", money(straight + ot)], ["Overtime hours", String(otHours)], ["Overtime pay", money(ot)], ["Of which premium above straight time", money(otHours * v.rate * (Number(v.mult) - 1))]];
    },
    how: [
      "Federal law requires at least one and a half times the regular rate for hours over 40 in a workweek. A workweek is a fixed block of seven days; hours cannot be averaged between two weeks, even if you are paid every two weeks. Working 48 hours one week and 32 the next still means eight overtime hours.",
      "With the default $20 rate and 48 hours, the first 40 hours pay $800 and the eight overtime hours pay $30 each, $240, for $1,040. The premium part, the extra $10 an hour, is $80.",
      "Some states add rules. California, for example, also requires overtime after 8 hours in a day and double time in some cases. This calculator applies the weekly federal rule only, with the multiplier you choose.",
      "The premium part matters at tax time: for 2025 through 2028, workers may be able to deduct qualified overtime premium on their federal return, within limits and income phase-outs.",
    ],
    faqs: [
      ["Do holiday or sick hours count toward the 40?", "Under the federal rule only hours actually worked count. A contract or company policy can be more generous."],
      ["Can my employer give time off instead of overtime pay?", "Private employers generally cannot replace overtime pay with compensatory time. Public agencies have a separate rule that allows it."],
    ],
    sources: [DOL_OT, CFR_778],
    guide: "flsa-overtime-time-and-a-half-rules",
  },

  "calculating-overtime-with-bonuses": {
    name: "Overtime with a Bonus: Regular Rate Calculator",
    inputs: [num("rate", "Base hourly rate ($)", 18), num("hours", "Hours worked this week", 50), num("bonus", "Non-discretionary bonus for this week ($)", 150)],
    compute: (v) => {
      const otHours = Math.max(0, v.hours - 40);
      const regular = v.hours ? (v.rate * v.hours + v.bonus) / v.hours : 0;
      const premium = regular * 0.5 * otHours;
      return [["Regular rate", money(regular)], ["Total due this week", money(v.rate * v.hours + v.bonus + premium)], ["Overtime premium", money(premium)], ["Underpayment if the bonus is ignored", money((regular - v.rate) * 0.5 * otHours)]];
    },
    how: [
      "When a bonus is promised for output, attendance or performance, it is part of the regular rate. The overtime premium has to be figured on that higher rate, not on the base wage alone.",
      "The method: add straight-time pay for every hour worked to the bonus, then divide by all hours worked. That is the regular rate. Straight time has already been paid for each hour, so the employer owes an extra half of the regular rate for each hour over 40.",
      "With the defaults, 50 hours at $18 is $900, plus a $150 bonus is $1,050, a regular rate of $21.00. Ten overtime hours add $105, for $1,155. Using only the base rate would give $1,140, which is $15 short.",
      "A bonus that covers several weeks has to be spread back over those weeks. Truly discretionary gifts, where the employer decides at the last moment whether and how much to pay, are excluded.",
    ],
    faqs: [
      ["Is a holiday gift part of the regular rate?", "Generally not, if the amount does not depend on hours, output or efficiency and was not promised in advance."],
      ["What about a quarterly bonus?", "It is apportioned over the workweeks of the quarter, and additional overtime premium is owed for the weeks in which overtime was worked."],
    ],
    sources: [["29 CFR 778.208 and 778.209: bonuses in the regular rate", "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-B/part-778/subpart-C"], DOL_OT],
    guide: "flsa-regular-rate-of-pay-bonuses",
  },

  "hour-and-wage-calculator": {
    name: "Time Card Calculator with Quarter-Hour Rounding",
    inputs: [{ id: "start", label: "Clock in", value: "08:53", type: "time" }, { id: "end", label: "Clock out", value: "17:08", type: "time" }, num("lunch", "Unpaid meal break (minutes)", 30), num("rate", "Hourly rate ($)", 17), select("round", "Punch rounding", "15", [["15", "Nearest quarter hour (7-minute rule)"], ["6", "Nearest tenth of an hour"], ["5", "Nearest 5 minutes"], ["0", "No rounding"]])],
    compute: (v) => {
      const mins = (t) => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
      const step = Number(v.round);
      const r = (m) => (step ? Math.floor(m / step + 0.5) * step : m);
      const span = (a, b) => ((b - a + 1440) % 1440) - v.lunch;
      const exact = Math.max(0, span(mins(v.start), mins(v.end)));
      const rounded = Math.max(0, span(r(mins(v.start)), r(mins(v.end))));
      return [["Paid hours after rounding", (rounded / 60).toFixed(2)], ["Pay for the shift", money((rounded / 60) * v.rate)], ["Exact hours from punches", (exact / 60).toFixed(2)], ["Rounding effect on this shift", money(((rounded - exact) / 60) * v.rate)]];
    },
    how: [
      "Federal rules let employers round punch times to the nearest 5 minutes, tenth of an hour or quarter hour, on one condition: over time the rounding must not leave employees unpaid for time they worked. With quarter hours this is the familiar 7-minute rule: 1 to 7 minutes past a quarter rounds down, 8 to 14 rounds up.",
      "The default shift shows it. Clocking in at 08:53 rounds to 09:00, and clocking out at 17:08 rounds to 17:15. After a 30-minute meal break that is 7.75 paid hours.",
      "A practice that only ever rounds in the employer's favour, for example rounding late arrivals up while rounding late departures down, does not meet the rule. Some states are stricter, and courts in California have restricted rounding where the employer can capture exact minutes.",
      "A meal break can be unpaid only if you are completely relieved of duty. Eating at your desk while answering phones is work time.",
    ],
    faqs: [
      ["Can a night shift cross midnight here?", "Yes. If the clock-out time is earlier than the clock-in time it is read as the next day."],
      ["Are short rest breaks deducted?", "Breaks of about 5 to 20 minutes are normally counted as paid work time under federal rules, so do not enter them as unpaid meal time."],
    ],
    sources: [["29 CFR 785.48: use of time clocks and rounding", "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-B/part-785/subpart-D/section-785.48"], ["DOL: breaks and meal periods", "https://www.dol.gov/general/topic/workhours/breaks"]],
    guide: "flsa-7-minute-rounding-rule-timecard",
  },

  "shift-differential-pay-calculator": {
    name: "Shift Differential Calculator",
    inputs: [num("rate", "Base hourly rate ($)", 19), num("dayHours", "Hours at base rate", 24), num("diffHours", "Hours with the differential", 20), num("diff", "Differential per hour ($)", 2.5)],
    compute: (v) => {
      const hours = v.dayHours + v.diffHours;
      const straight = v.rate * hours + v.diff * v.diffHours;
      const regular = hours ? straight / hours : 0;
      const premium = Math.max(0, hours - 40) * regular * 0.5;
      return [["Gross pay this week", money(straight + premium)], ["Regular rate (blended)", money(regular)], ["Differential earned", money(v.diff * v.diffHours)], ["Overtime premium", money(premium)]];
    },
    how: [
      "A shift differential is extra pay for nights, weekends or other less popular hours. Federal law does not require private employers to pay one; it comes from the employer's policy or a union agreement.",
      "Once it is paid, though, it counts in the regular rate. In a week over 40 hours the overtime premium is figured on the blended rate: all straight-time pay including differentials, divided by all hours worked.",
      "The defaults are 24 hours at $19 and 20 hours at $21.50. Straight pay is $886 over 44 hours, a blended rate of $20.14. The four overtime hours add half of that rate each, $40.27, so the week pays $926.27.",
      "Federal civilian employees follow different statutes: General Schedule employees receive a 10% night differential for regularly scheduled work between 6 p.m. and 6 a.m.",
    ],
    faqs: [
      ["My differential is a percentage. What do I enter?", "Multiply the base rate by the percentage. A 10% differential on $19 is $1.90 an hour."],
      ["Which rate applies to overtime hours worked at night?", "The weekly blended method covers it: you do not need to decide which particular hours were the overtime ones."],
    ],
    sources: [["DOL: night work and shift work", "https://www.dol.gov/general/topic/workhours/nightwork"], CFR_778, ["OPM: night pay for General Schedule employees", "https://www.opm.gov/policy-data-oversight/pay-leave/pay-administration/fact-sheets/night-pay-for-general-schedule-employees/"]],
    guide: "night-weekend-shift-differential-pay",
  },

  "pto-payout-calculator": {
    name: "PTO Payout Calculator",
    inputs: [num("hours", "Unused PTO hours", 64), num("rate", "Final hourly rate ($)", 26), STATE_RATE],
    compute: (v) => {
      const gross = v.hours * v.rate;
      const fed = gross * 0.22;
      const fica = gross * (Y2026.ssRate + Y2026.medicareRate);
      const state = gross * (v.stateRate / 100);
      return [["Gross payout", money(gross)], ["Federal withholding at the 22% flat supplemental rate", money(fed)], ["Social Security + Medicare (7.65%)", money(fica)], ["State tax", money(state)], ["Estimated amount on the check", money(gross - fed - fica - state)]];
    },
    how: [
      "A payout is unused hours multiplied by your pay rate, normally the rate in force when you leave. For a salaried job, divide the salary by 2,080 to get the hourly figure unless your policy states another divisor.",
      "Payouts paid separately from regular wages are supplemental wages. Employers may withhold federal income tax at a flat 22% (37% on supplemental wages above $1 million in a year). That is withholding, not your final tax: the payout is ordinary income, and the difference is settled when you file.",
      "Whether you are owed anything at all depends on your state and your employer's written policy. Federal law does not require vacation payout. California treats earned vacation as wages that must be paid when employment ends; many other states enforce whatever the policy promises. Read the handbook before you give notice, including any use-it-or-lose-it date.",
      "The estimate assumes your year-to-date wages are below the Social Security wage base of $184,500.",
    ],
    faqs: [
      ["Is sick leave paid out too?", "Usually not, unless the policy combines sick and vacation time into one PTO bank or promises it."],
      ["Why was so much withheld?", "The flat 22% rate can be higher than your average rate. Any excess comes back with your tax return."],
    ],
    sources: [["IRS Publication 15: supplemental wages", "https://www.irs.gov/publications/p15"], ["DOL: vacation leave", "https://www.dol.gov/general/topic/workhours/vacation_leave"], ["California DIR: vacation FAQ", "https://www.dir.ca.gov/dlse/faq_vacation.htm"]],
    guide: "pto-vacation-payout-laws-by-state",
  },

  "base-hourly-plus-commission-calculator": {
    name: "Hourly Plus Commission Calculator",
    inputs: [num("rate", "Base hourly rate ($)", 13), num("hours", "Hours worked this week", 46), num("sales", "Sales this week ($)", 6000), num("pct", "Commission (% of sales)", 4)],
    compute: (v) => {
      const commission = v.sales * (v.pct / 100);
      const straight = v.rate * v.hours + commission;
      const regular = v.hours ? straight / v.hours : 0;
      const premium = Math.max(0, v.hours - 40) * regular * 0.5;
      return [["Gross pay this week", money(straight + premium)], ["Commission", money(commission)], ["Regular rate including commission", money(regular)], ["Overtime premium", money(premium)]];
    },
    how: [
      "Commission is pay for work, so it belongs in the regular rate along with the hourly wage. In an overtime week the premium is half of that combined rate for every hour over 40.",
      "With the defaults, 46 hours at $13 is $598 and 4% of $6,000 is $240. The $838 total divided by 46 hours is $18.22. Six overtime hours add $54.65, for $892.65.",
      "Draws work differently from a base wage. A recoverable draw is an advance against future commission; the employer takes it back from later earnings. It still cannot leave you below minimum wage and overtime for any workweek.",
      "Some retail and service employees paid mostly by commission can be exempt from overtime under section 7(i), if their regular rate is more than one and a half times the minimum wage and more than half their pay over a representative period is commission. This calculator assumes you are not exempt.",
    ],
    faqs: [
      ["My commission is paid monthly. How is overtime figured?", "The commission is apportioned back over the weeks in which it was earned, and extra overtime premium is paid for the overtime weeks."],
      ["Can pay go below minimum wage in a slow week?", "No. For non-exempt employees each workweek's total pay divided by hours worked must reach at least the applicable minimum wage."],
    ],
    sources: [["29 CFR 778.117 onward: commissions", "https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-B/part-778/subpart-B"], ["DOL Fact Sheet #20: section 7(i) commission exemption", "https://www.dol.gov/agencies/whd/fact-sheets/20-flsa-retail-commission-exemption"]],
    guide: "base-hourly-plus-commission-payroll-draws",
  },

  "tipped-minimum-wage-calculator": {
    name: "Tipped Minimum Wage and Tip Credit Calculator",
    inputs: [num("cash", "Cash wage from the employer ($/hr)", 2.13), num("tips", "Tips received this week ($)", 190), num("hours", "Hours worked this week", 35), num("minimum", "Minimum wage where you work ($/hr)", 7.25)],
    compute: (v) => {
      const tipRate = v.hours ? v.tips / v.hours : 0;
      const total = v.cash + tipRate;
      const short = Math.max(0, v.minimum - total) * v.hours;
      return [["Cash wage plus tips per hour", money(total)], ["Make-up pay the employer owes this week", money(short)], ["Tip credit needed per hour", money(Math.max(0, v.minimum - v.cash))], ["Meets the minimum you entered?", short > 0 ? "No" : "Yes"]];
    },
    how: [
      "Under federal law an employer may pay a tipped employee a direct cash wage of at least $2.13 an hour and count up to $5.12 of tips toward the $7.25 minimum. The credit works only if the tips really close the gap: in every workweek, cash wage plus tips must reach the minimum, or the employer pays the difference.",
      "With the defaults, $190 in tips over 35 hours is $5.43 an hour. Added to $2.13 that is $7.56, so no make-up pay is due.",
      "Many states set a higher cash wage, and several, including California and Washington, allow no tip credit at all. Enter your local minimum and the cash wage you are actually paid, and check your state labor department for the required cash wage.",
      "The employer must tell employees about the tip credit before using it. Managers and supervisors may not keep any part of employees' tips.",
    ],
    faqs: [
      ["Are service charges tips?", "No. A mandatory charge added to the bill belongs to the employer unless it chooses or is required to pass it on, and it is treated as wages when paid out."],
      ["Can tips be shared with cooks?", "A pool may include back-of-house staff only when the employer pays the full minimum wage and takes no tip credit."],
    ],
    sources: [["DOL Fact Sheet #15: tipped employees", "https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa"], ["DOL: minimum wages for tipped employees by state", "https://www.dol.gov/agencies/whd/state/minimum-wage/tipped"]],
    guide: "tipped-minimum-wage-tip-credit-audit",
  },

  "salary-exempt-vs-non-exempt-calculator": {
    name: "Exempt or Non-Exempt Salary Test",
    inputs: [num("salary", "Annual salary ($)", 40000), select("basis", "Paid a fixed salary regardless of hours?", "yes", [["yes", "Yes"], ["no", "No"]]), select("duties", "Main duties", "unsure", [["exec", "Manages a unit and directs at least two people"], ["admin", "Office work with independent judgment on significant matters"], ["prof", "Work needing advanced knowledge or creative talent"], ["none", "Production, sales floor, service or routine clerical work"], ["unsure", "Not sure"]]), num("ot", "Typical overtime hours per week", 6)],
    compute: (v) => {
      const weekly = v.salary / 52;
      const salaryOk = weekly >= Y2026.exemptWeekly && v.basis === "yes";
      const verdict = !salaryOk ? "Likely non-exempt: overtime is owed" : v.duties === "none" ? "Likely non-exempt: duties do not qualify" : v.duties === "unsure" ? "Salary test passed; the duties decide" : "May be exempt if the duties really fit";
      const owed = !salaryOk || v.duties === "none" ? (weekly / 40) * 1.5 * v.ot : 0;
      return [["Result", verdict], ["Weekly salary", money(weekly)], ["Federal salary level", `${money(Y2026.exemptWeekly)} a week`], ["Estimated overtime due per week (salary paid for 40 hours)", money(owed)]];
    },
    how: [
      "An exemption from overtime needs three things at once: payment on a salary basis, a salary of at least $684 a week ($35,568 a year), and job duties that meet the executive, administrative, professional or another listed test. Missing any one of them means overtime is owed.",
      "The $844 and $1,128 figures you may still see online come from a 2024 rule that a federal court vacated. The Department of Labor restored the $684 level in its regulations in 2026. A separate test for highly compensated employees uses total annual pay of at least $107,432.",
      "Job titles decide nothing. A \"manager\" who spends the day serving customers and cannot influence hiring or firing may well be non-exempt. Some states, including California, New York and Washington, require much higher salaries than the federal level.",
      "The overtime estimate assumes the salary pays for a 40-hour week. Other arrangements, such as a salary for a different number of hours, change the arithmetic.",
    ],
    faqs: [
      ["Are doctors, lawyers and teachers subject to the salary level?", "No. Those professions can be exempt without meeting the salary test."],
      ["Is this a legal determination?", "No. It screens the salary level and a short description of duties. The duties test turns on facts that a calculator cannot weigh."],
    ],
    sources: [["DOL Fact Sheet #17A: exemptions for white-collar employees", "https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime"], ["Federal Register, 15 May 2026: restoring the salary levels", "https://www.federalregister.gov/documents/2026/05/15/2026-09839/defining-and-delimiting-the-exemptions-for-executive-administrative-professional-outside-sales-and"]],
    guide: "salary-exempt-vs-non-exempt-flsa-test",
  },

  "1099-contractor-vs-w2-employee-calculator": {
    name: "1099 vs W-2 Hourly Rate Calculator",
    inputs: [num("salary", "W-2 salary you are comparing ($)", 70000), num("benefits", "Yearly value of benefits: health, retirement match ($)", 9000), num("expenses", "Yearly business costs as a contractor ($)", 4000), num("hours", "Billable hours per year", 1600)],
    compute: (v) => {
      const employerFica = Math.min(v.salary, Y2026.ssWageBase) * Y2026.ssRate + v.salary * Y2026.medicareRate;
      const needed = v.salary + employerFica + v.benefits + v.expenses;
      const rate = v.hours ? needed / v.hours : 0;
      return [["Contract rate to aim for", money(rate)], ["Revenue needed per year", money(needed)], ["Employer payroll taxes you now carry", money(employerFica)], ["W-2 salary ÷ 2,080, for contrast", money(v.salary / 2080)]];
    },
    how: [
      "A contractor pays both halves of Social Security and Medicare through self-employment tax, buys their own benefits, covers business costs and is not paid for holidays or idle time. The rate has to recover all four.",
      "With the defaults: a $70,000 salary, $5,355 for the employer's share of payroll taxes, $9,000 of benefits and $4,000 of costs add up to $88,355. Spread over 1,600 billable hours that is $55.22 an hour, against a paper W-2 rate of $33.65.",
      "Billable hours drive the result. Of 2,080 scheduled hours, holidays, sickness, sales, invoicing and gaps between projects are all unpaid, so planning on 1,600 or fewer is more realistic for most people.",
      "Self-employment tax is 15.3% (12.4% Social Security up to the wage base plus 2.9% Medicare) on 92.35% of net earnings, and half of it is deductible. Income tax, quarterly estimated payments and any business deduction are outside this comparison. Choosing a 1099 form does not by itself make someone a contractor: classification depends on how the work is controlled.",
    ],
    faqs: [
      ["Is a higher 1099 rate always better?", "Only if it exceeds the figure above for the hours you can truly bill. Also weigh the loss of unemployment insurance, workers' compensation and overtime rights."],
      ["Can an employer simply reclassify me as 1099?", "No. The economic reality of the relationship decides, and misclassified workers keep their wage and hour rights."],
    ],
    sources: [["IRS: self-employment tax", "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes"], SSA_BASE, ["DOL: employee or independent contractor", "https://www.dol.gov/agencies/whd/flsa/misclassification"]],
    guide: "1099-contractor-vs-w2-hourly-rate-equivalence",
  },

  "hourly-pay-raise-calculator": {
    name: "Pay Raise Calculator: Gross, Net and After Inflation",
    inputs: [num("rate", "Current hourly rate ($)", 20), num("newRate", "New hourly rate ($)", 21), num("hours", "Hours per week", 40), num("inflation", "Inflation since your last raise (%)", 3), STATUS, STATE_RATE],
    compute: (v) => {
      const a = v.rate * v.hours * 52;
      const b = v.newRate * v.hours * 52;
      const diffNet = takeHome({ gross: b, status: v.status, stateRate: v.stateRate }).net - takeHome({ gross: a, status: v.status, stateRate: v.stateRate }).net;
      const real = v.rate ? ((v.newRate / v.rate) / (1 + v.inflation / 100) - 1) * 100 : 0;
      return [["Raise", pct(v.rate ? (v.newRate / v.rate - 1) * 100 : 0)], ["Extra gross pay per year", money(b - a)], ["Extra take-home per year", money(diffNet)], ["Extra take-home every two weeks", money(diffNet / 26)], ["Change in buying power", pct(real)]];
    },
    how: [
      "A raise has three sizes. The headline is the new rate. The usable amount is what remains after tax on the extra dollars. The real amount is what is left once prices are taken into account.",
      "Going from $20 to $21 is a 5% raise, $2,080 a year before tax. The extra dollars are taxed at your top bracket plus 7.65% for Social Security and Medicare, so the take-home gain is smaller than the gross one. With 3% inflation, buying power rises by about 1.9%, not 5%.",
      "A raise below inflation is a pay cut in real terms even though every paycheck grows. For the inflation field, use the 12-month change in the Consumer Price Index published by the Bureau of Labor Statistics.",
    ],
    faqs: [
      ["Can a raise push me into a bracket where I take home less?", "Not through federal income tax: only the dollars above a threshold are taxed at the higher rate. Losing an income-tested benefit or credit is a different matter."],
      ["How do I compare a raise with a one-time bonus?", "A raise repeats every year and raises the base for future raises; a bonus does not."],
    ],
    sources: [IRS_2026, ["BLS Consumer Price Index", "https://www.bls.gov/cpi/"]],
    guide: "hourly-pay-raise-impact-inflation-taxes",
  },

  "biweekly-to-hourly-rate-converter": {
    name: "Biweekly Paycheck to Hourly Rate Calculator",
    inputs: [num("gross", "Gross pay on the stub ($)", 1740), num("hours", "Regular hours in the pay period", 80), num("ot", "Overtime hours in the pay period", 3)],
    compute: (v) => {
      const units = v.hours + v.ot * 1.5;
      const rate = units ? v.gross / units : 0;
      return [["Implied base hourly rate", money(rate)], ["Implied overtime rate", money(rate * 1.5)], ["Annual pay at this rate, no overtime", money(rate * 2080)], ["Straight-time units paid", units.toFixed(1)]];
    },
    how: [
      "Use this to check a pay stub. Each overtime hour is worth one and a half regular hours, so divide gross pay by regular hours plus 1.5 times the overtime hours.",
      "The default stub shows $1,740 for 80 regular and 3 overtime hours. That is 84.5 straight-time units, or $20.59 an hour. If your agreed rate is $21, the stub is short and worth raising with payroll.",
      "Enter gross pay, not the net deposit: taxes and deductions make the take-home figure useless for working backwards. Remove bonuses, reimbursements and holiday premiums first, or the implied rate will come out too high.",
    ],
    faqs: [
      ["What if the two weeks had different hours?", "Count overtime week by week. 48 hours then 32 hours is 72 regular and 8 overtime hours, not 80 regular hours."],
      ["Does this work for semi-monthly pay?", "Yes, if you enter the actual hours in that period. Semi-monthly periods rarely contain exactly 80 hours."],
    ],
    sources: [DOL_OT, ["DOL: handy reference guide to the FLSA", "https://www.dol.gov/agencies/whd/compliance-assistance/handy-reference-guide-flsa"]],
    guide: "reverse-biweekly-to-hourly-rate-audit",
  },

  "state-minimum-wage-to-annual-salary-calculator": {
    name: "State Minimum Wage to Annual Salary (2026)",
    inputs: [num("minimum", "Minimum wage ($/hr)", 15), num("hours", "Hours per week", 40), num("weeks", "Paid weeks per year", 52)],
    compute: (v) => {
      const year = v.minimum * v.hours * v.weeks;
      return [["Annual pay at this minimum", money(year)], ["Per month", money(year / 12)], ["Per week", money(v.minimum * v.hours)], ["Compared with the federal $7.25 over the same hours", money((v.minimum - 7.25) * v.hours * v.weeks)]];
    },
    how: [
      "The table below lists each state's basic minimum wage from the U.S. Department of Labor and converts it to a full-time year of 2,080 hours. Where a state has no minimum wage law, or one below $7.25, the federal rate applies to covered workers.",
      "Several states use more than one rate, by employer size or by region, and many cities and counties set their own higher minimums that are not listed. The note column marks the main exceptions. Pay for tipped workers, young workers and some occupations follows separate rules.",
      "Check the rate again every January and July: many states adjust on those dates, some by an inflation formula.",
    ],
    faqs: [
      ["Which rate applies if federal, state and city rates differ?", "The one most favourable to the worker, which is normally the highest."],
      ["Where do these figures come from?", "The Department of Labor's state minimum wage page, as updated on 5 November 2026."],
    ],
    sources: [["DOL: state minimum wage laws", "https://www.dol.gov/agencies/whd/minimum-wage/state"]],
    guide: "state-minimum-wage-annual-salary-rankings",
  },
};

export function runCalculator(slug, raw) {
  const def = CALCULATORS[slug];
  const values = {};
  for (const f of def.inputs) {
    const v = raw?.[f.id] ?? f.value;
    values[f.id] = f.options || f.type === "time" ? String(v) : Math.max(0, parseFloat(v) || 0);
  }
  return def.compute(values);
}
