---
title: "Defining the FLSA Workweek: Fixed 168-Hour Periods and Why Averaging Fails"
description: "Overtime is counted week by week. What counts as a workweek, when an employer may change it, and why averaging hours across two weeks is not allowed."
key_takeaway: "The FLSA workweek is a fixed, recurring period of 168 hours (seven consecutive 24-hour days), and overtime must be computed for each workweek on its own with no averaging across weeks."
tool: "hour-and-wage-calculator"
status: "published"
structure: "troubleshooting-guide"
published: "2026-12-27"
author_slug: "eren-simsir"
---

## The Legal Architecture of the FLSA 168-Hour Workweek

The Fair Labor Standards Act (FLSA) mandates that overtime compensation be calculated based on a fixed, recurring workweek. Pursuant to 29 C.F.R. § 778.105, a workweek is defined as a fixed and regularly recurring period of 168 hours—seven consecutive 24-hour periods. This period need not coincide with the calendar week or the employer’s chosen pay period. Payroll controllers must maintain this definition as the singular unit for determining non-exempt employee overtime obligations. Under 29 C.F.R. § 778.103, no averaging of hours over two or more workweeks is permitted, regardless of whether the employer utilizes a biweekly, semi-monthly, or monthly pay cycle. Failure to isolate each workweek results in systemic wage theft, often necessitating a review of the [statute-of-limitations-flsa-wage-claims-willful-violations/](/guides/statute-of-limitations-flsa-wage-claims-willful-violations/) to determine the scope of liability for back pay and liquidated damages.

## Failure Mode 1: The Biweekly Averaging Fallacy

The most frequent operational failure involves the erroneous belief that a biweekly pay period allows for the netting of hours. Payroll software configurations that aggregate 80 hours over a 14-day period to determine overtime create a direct violation of 29 C.F.R. § 778.104. If an employee works 30 hours in Week 1 and 50 hours in Week 2, the employer owes 10 hours of overtime premium at a rate of 1.5 times the regular rate, despite the total hours for the two-week period equaling 80.

### Mathematical Correction
The calculation must isolate the hours exceeding 40 within each distinct 168-hour window.

$$ \text{Total Overtime Pay} = (\text{OT Hours Week 1} \times 1.5R) + (\text{OT Hours Week 2} \times 1.5R) $$

Where $R$ is the regular rate of pay. In a scenario where an employee earns $18.00 per hour:

| Period | Hours Worked | FLSA Requirement | Compensation |
| :--- | :--- | :--- | :--- |
| Week 1 | 30 | 0 OT | $540.00 |
| Week 2 | 50 | 10 OT | ($900.00 + $270.00) = $1,170.00 |
| **Total** | **80** | **10 OT** | **$1,710.00** |

Employers attempting to pay 80 hours at straight time under the assumption that the "average" is 40 hours per week are non-compliant. The payroll system must be hard-coded to trigger overtime flags based on the defined 168-hour window, independent of the pay period frequency.

## Failure Mode 2: Unilateral Workweek Modification

Employers frequently alter the start day or time of a workweek to manipulate overtime exposure or to align with shifts in production cycles. While 29 C.F.R. § 778.105 permits an employer to change the workweek, the modification must be intended as a permanent adjustment. An employer cannot rotate the workweek start time to avoid paying overtime for specific anticipated spikes in labor. If an employer changes the workweek, they must ensure the transition period does not result in a gap or overlap that leaves hours uncompensated. Any change designed to evade the requirements of 29 U.S.C. § 207 is legally void. When payroll systems undergo such transitions, they must be audited to ensure that hours worked during the "gap" or "overlap" are captured and paid in accordance with [travel-time-pay-portal-to-portal-act/](/guides/travel-time-pay-portal-to-portal-act/) and other compensable time standards.

## Failure Mode 3: Misalignment of Pay Periods and Workweeks

Controllers often confuse the "pay period" with the "workweek." The pay period is an administrative convenience for payroll distribution; the workweek is a statutory requirement for calculating overtime. A company may issue paychecks on a biweekly basis while maintaining a workweek that begins on Sunday at 12:01 AM. 

The violation occurs when the software calculates overtime based on the pay period dates rather than the 168-hour workweek boundaries. If a pay period ends on a Wednesday, the system must split the week to calculate overtime for the hours worked in the first 168-hour block and the second. Failure to reconcile these periods leads to underpayment, particularly in high-turnover environments where [state-minimum-wage-annual-salary-rankings/](/guides/state-minimum-wage-annual-salary-rankings/) might also influence the base rate used for overtime calculations.

## Failure Mode 4: Failure to Include Non-Exempt Differentials

Overtime must be calculated on the "regular rate," which includes all remuneration for employment, except for specific statutory exclusions. When employees receive shift differentials, bonuses, or commissions, these must be integrated into the regular rate before the 1.5x multiplier is applied. 

### Calculation Protocol
If an employee earns $20.00 per hour plus a $2.00 shift differential for night work, the regular rate is $22.00. If that employee works 45 hours in a workweek, the overtime premium is calculated as follows:

1. Calculate total straight-time earnings: $45 \text{ hours} \times \$22.00 = \$990.00$.
2. Calculate the additional half-time for the 5 overtime hours: $5 \text{ hours} \times \$11.00 = \$55.00$.
3. Total gross compensation: $990.00 + 55.00 = \$1,045.00$.

Software that calculates overtime only on the base hourly rate—ignoring the differential—fails to satisfy the FLSA. The payroll controller must verify that the "regular rate" is recalculated each workweek to account for fluctuations in total compensation.

## Failure Mode 5: The "Fixed Period" Software Default

Many off-the-shelf payroll systems default to a Monday-through-Sunday workweek. If a business operates on a Wednesday-to-Tuesday cycle, the software will miscalculate overtime by counting hours in the wrong 168-hour window. This is not merely a clerical error; it is a failure of internal controls under 29 C.F.R. § 516.2. 

To correct this, the payroll controller must perform a forensic audit of the system’s "Workweek Definition" settings. If the business has multiple locations or disparate operational needs, the system must be capable of assigning unique workweek definitions to specific employee groups. Relying on a system-wide default that contradicts the actual operational workweek is a primary cause of class-action wage litigation.

## Enforcement and Statutory Compliance

The FLSA does not recognize "averaging" as a legitimate payroll practice. The 168-hour workweek is an absolute, immutable standard. Whether an employer is operating in a jurisdiction with specific wage laws or adhering strictly to the federal baseline, the calculation of the regular rate must remain compliant with 29 C.F.R. § 778.103. 

Payroll controllers must ensure that all timekeeping software is configured to recognize the 168-hour boundary as the trigger for overtime, regardless of the pay schedule. When system limitations prevent this, manual reconciliation—or "true-up" payments—must occur in every pay cycle to ensure total compensation meets the statutory requirements of 29 U.S.C. § 207. The burden of maintaining accurate records rests solely with the employer; any inability to reconcile hours worked with the defined workweek will be viewed by enforcement agencies as a failure to meet the fundamental obligations of the Fair Labor Standards Act. 

Compliance requires that the payroll controller treat each 168-hour period as a self-contained accounting event. The practice of carrying over hours or smoothing earnings across pay periods is fundamentally incompatible with federal wage law and exposes the organization to significant financial risk. Accurate payroll execution is defined by the strict adherence to these temporal boundaries, leaving no room for the flexibility that characterizes non-statutory accounting practices.

## Sources and further reading

- [29 U.S.C. § 207, maximum hours (Cornell LII)](https://www.law.cornell.edu/uscode/text/29/207)
- [29 C.F.R. Part 778, overtime compensation (eCFR)](https://www.ecfr.gov/current/title-29/part-778)
- [DOL Fact Sheet #23, overtime pay requirements](https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay)
