---
title: "Holiday, Vacation, and Sick Pay: Excluded From the Regular Rate but Not Hours Worked"
description: "Payments for time not worked do not raise the regular rate, and those hours do not count toward 40. How 207(e)(2) works and the common payroll mistakes."
key_takeaway: "Pay for holidays, vacation, and other idle time is excluded from the regular rate, and the hours paid but not worked do not count toward the 40-hour overtime threshold."
tool: "hour-and-wage-calculator"
status: "draft"
structure: "audit-checklist"
published: "2026-12-30"
author_slug: "eren-simsir"
---

## Statutory Mechanics of 29 U.S.C. § 207(e)(2) for Idle Time

Section 7(e)(2) of the Fair Labor Standards Act (FLSA), codified at 29 U.S.C. § 207(e)(2), excludes from an employee's regular rate of pay "payments made for occasional periods when no work is performed due to vacation, holiday, illness, failure of the employer to provide sufficient work, or other similar cause." This statutory provision dictates two fundamental payroll processing rules: paid non-working hours cannot be included in the regular rate calculation numerator, and paid non-working hours do not count toward the 40-hour weekly threshold that triggers statutory overtime compensation under 29 U.S.C. § 207(a)(1).

The Department of Labor regulations under 29 C.F.R. § 778.218 clarify that payments under Section 207(e)(2) are not compensation for hours worked. They represent disbursements made to protect employees from income loss due to specific, non-productive events. Under 29 C.F.R. § 778.219, the scope of "similar cause" extends to jury duty, voting leave, military leave, and personal emergency leave, provided the payments are not tied to employee production or hours actually spent on duty. 

Because the FLSA does not mandate paid leave, paid holidays, or paid sick time, any such compensation is governed entirely by statutory exclusion rules when provided voluntarily or pursuant to employment agreements. Payroll systems that mistakenly aggregate paid unworked hours into the statutory hours-worked total create erroneous overtime liabilities or improperly inflate the regular rate of pay.

## Dual Impact of Non-Working Paid Hours on Overtime Thresholds

The application of 29 U.S.C. § 207(e)(2) produces a dual impact on payroll calculations: idle time pay is excluded from the regular rate numerator, and the underlying idle hours are excluded from the hours-worked denominator. To establish statutory overtime eligibility under 29 U.S.C. § 207(a)(1), an non-exempt employee must physically perform more than 40 hours of work within a established, regularly recurring workweek defined under 29 C.F.R. § 778.105. For detailed requirements on establishing compliant workweek parameters, see [/guides/workweek-definition-fixed-recurring-778-105/](/guides/workweek-definition-fixed-recurring-778-105/).

Consider an employee with an agreed hourly base rate of $24.00. During a workweek containing a paid holiday, the employee physically works 32 hours and receives 8 hours of holiday pay under corporate policy, resulting in 40 total paid hours. 

$$ \text{Regular Rate} = \frac{\text{Total Non-Excludable Straight-Time Compensation}}{\text{Total Hours Physically Worked}} = \frac{\$768.00}{32 \text{ hours}} = \$24.00 / \text{hour} $$

$$ \text{Gross Compensation} = (32 \text{ worked hours} \times \$24.00) + (8 \text{ holiday hours} \times \$24.00) = \$768.00 + \$192.00 = \$960.00 $$

No overtime premium is owed under federal law because actual hours worked (32) did not exceed 40. The 8 holiday hours do not count toward the 40-hour threshold. If an employee physically works 40 hours in addition to receiving 8 hours of holiday pay, the employee receives 48 total hours of pay, but all 48 hours are paid at straight time ($24.00 per hour), totaling $1,152.00. No FLSA overtime premium applies unless physical labor exceeds 40 hours in that designated workweek.

## Phase 1 Compliance Audit: Classification of Non-Productive Compensation

The first phase of an internal payroll compliance audit requires verifying that all disbursements coded as non-productive time fall squarely within the statutory boundaries of 29 U.S.C. § 207(e)(2). Payroll administrators must evaluate company vacation pay, paid time off (PTO), sick leave, and holiday distributions against 29 C.F.R. § 778.218. For administrative guidance on managing accrued leave plans, consult [/guides/vacation-pay-and-pto-accrual-calculations-flsa/](/guides/vacation-pay-and-pto-accrual-calculations-flsa/).

### Forensic Verification Steps

1. Extract all pay codes from the payroll software configuration matrix for the current 2026 audit year.
2. Cross-reference pay codes designated for non-working time (e.g., `HOL`, `VAC`, `PTO`, `SICK`, `BEREAVEMENT`) against attendance logs to verify zero physical work occurred during those paid segments.
3. Inspect employment agreements and policy handbooks to confirm that payments under these codes are not disguised production incentives or deferred compensation for worked hours.
4. Verify that payments made for call-in pay or reporting pay satisfy the specific exclusion criteria set forth in 29 C.F.R. § 778.220 through § 778.222.

| Severity Rating | Violation / Failure Mode | Financial Exposure Benchmark |
| :--- | :--- | :--- |
| **High** | Misclassifying production incentives or attendance bonuses under Section 207(e)(2) idle pay codes | 100% back overtime premiums on inflated regular rate + 100% liquidated damages under 29 U.S.C. § 216(b) |
| **Medium** | Combining paid sick leave and productive bonus metrics into a single non-differentiated earning code | Re-calculation of regular rate across all impacted pay periods for all non-exempt workers |
| **Low** | Mislabeling standard PTO disbursements as discretionary gifts under 29 U.S.C. § 207(e)(1) on pay stubs | Technical payroll stub non-compliance fine per state labor code provisions |

## Phase 2 Compliance Audit: Working Time Accounting and Threshold Verification

The second audit phase examines time-card aggregation logic. Computerized payroll engines must maintain distinct buckets for actual hours worked versus paid unworked hours. A primary point of failure occurs when software automatically feeds total paid hours into the 40-hour overtime trigger mechanism.

### Forensic Verification Steps

1. Sample 10% of non-exempt employee time-card records across all workweeks in 2026 containing holiday or vacation disbursements.
2. Confirm that timekeeping system accumulators segregate physical active hours (`HOURS_WORKED`) from paid idle hours (`HOURS_PAID_NOT_WORKED`).
3. Audit weekly overtime calculation outputs to ensure statutory 1.5x premiums are triggered only when `HOURS_WORKED` exceeds 40.00.
4. Verify that paid unworked hours are not credited toward daily overtime thresholds in jurisdictions where daily overtime applies, unless required by local law or collective bargaining agreement.

| Severity Rating | Violation / Failure Mode | Financial Exposure Benchmark |
| :--- | :--- | :--- |
| **Critical** | Counting holiday or PTO hours toward the FLSA 40-hour threshold, resulting in improper overtime payment calculations | Systematic payroll overpayment; potential failure to correctly calculate true regular rate in complex bonus weeks |
| **High** | Underpaying overtime by excluding actual work performed during a designated holiday from statutory hours worked | Full back pay for unpaid overtime + equal amount in liquidated damages + attorney fees |
| **Medium** | Automated timekeeping system failing to cap straight-time allocations at physical work totals | Administrative correction cost and payroll software reconfiguration expenses |

## Phase 3 Compliance Audit: Rate Composition and Mathematical Recalculation

The third audit phase ensures that idle time pay is completely isolated from regular rate calculations. When non-exempt employees receive multiple pay rates or non-discretionary bonuses in the same workweek as holiday or vacation pay, including Section 207(e)(2) funds in the regular rate denominator or numerator distorts the statutory overtime rate.

### Forensic Verification Steps

1. Identify all workweeks in the audit period where non-exempt employees earned non-discretionary bonuses or differential rates alongside holiday or vacation pay.
2. Apply the statutory regular rate formula to verify total exclusion of idle time funds:

$$ \text{Regular Rate} = \frac{\text{Total Straight-Time Earnings} + \text{Non-Discretionary Bonuses} - \text{Section 207(e)(2) Exclusions}}{\text{Total Physical Hours Worked}} $$

3. Confirm that the gross earnings used in the regular rate numerator exclude all payments defined under 29 C.F.R. § 778.218.
4. Verify that the regular rate is applied exclusively to physical hours worked in excess of 40 to determine the statutory 0.5x premium liability.

| Severity Rating | Violation / Failure Mode | Financial Exposure Benchmark |
| :--- | :--- | :--- |
| **High** | Including holiday pay in the regular rate numerator when calculating bonus overtime allocations | Systematic overpayment of overtime premiums, distorting corporate compensation reporting |
| **High** | Dividing total compensation (including holiday pay) by total paid hours (including holiday hours) to establish regular rate | Underpayment of statutory overtime whenever bonus earnings are present in leave weeks |
| **Low** | Rounding errors in statutory regular rate calculations exceeding $0.01 per hour | Minor wage adjustment remedies across affected non-exempt populations |

## Phase 4 Compliance Audit: Record Retention and Audit Trail Verification

The final audit phase verifies compliance with FLSA recordkeeping regulations under 29 C.F.R. § 516.2(a)(7) and § 516.2(a)(8). Employers must maintain explicit itemizations of daily and weekly hours worked, along with separate accounting for total disbursements made under Section 207(e)(2). Employer liability for improper calculations extends across multi-year lookback periods. Review the rules governing civil action timelines in [/guides/statute-of-limitations-flsa-wage-claims-willful-violations/](/guides/statute-of-limitations-flsa-wage-claims-willful-violations/).

### Forensic Verification Steps

1. Inspect payroll master files to verify separate recording of regular hours, overtime hours, and Section 207(e)(2) paid idle hours.
2. Ensure payroll stubs provided to employees clearly delineate actual hours worked from leave pay allocations.
3. Verify that historical time-card data, raw punch files, and payroll registers are preserved for at least three years as mandated by 29 C.F.R. § 516.5.
4. Reconcile quarterly tax filings (Form 941) against internal payroll registers to ensure non-working payments are appropriately reported for tax withholding purposes without altering FLSA regular rate baseline data.

| Severity Rating | Violation / Failure Mode | Financial Exposure Benchmark |
| :--- | :--- | :--- |
| **High** | Failure to record separate line items for worked hours vs. idle paid hours under 29 C.F.R. § 516.2 | Inability to defend against employee class action claims; evidentiary presumption shifts to employee estimates |
| **Medium** | Destruction of raw time-card punch logs prior to the expiration of the 3-year statutory retention period | Regulatory recordkeeping penalties from the U.S. Department of Labor Wage and Hour Division |
| **Low** | Inconsistent labeling of paid leave categories on historic summary registers | Requirement to perform manual audit reconciliation upon Department of Labor demand |

## Contractual Obligations and Premium Pay Offset Rules

While 29 U.S.C. § 207(e)(2) excludes paid idle time from the regular rate and hours worked, employers frequently establish contracts or collective bargaining agreements that provide benefits beyond statutory requirements. Payroll controllers must distinguish between statutory FLSA compliance and contractual liabilities.

When an employee physically performs work on a designated holiday, the compensation paid for those working hours cannot be excluded under Section 207(e)(2). However, under 29 U.S.C. § 207(e)(6), if an employer pays a premium rate for work performed on holidays or weekends that is at least one and one-half times the rate established in good faith for like work performed during normal working hours, that premium pay may be excluded from the regular rate calculation. Furthermore, under 29 U.S.C. § 207(h)(2), such premium compensation may be credited toward statutory overtime pay obligations required under Section 7(a).

If an employer pays straight time for an unworked holiday plus straight time for actual hours worked on that holiday, the payment for the unworked portion remains excluded under Section 207(e)(2), while the payment for active labor is included in the regular rate computation. Mischaracterizing contractual holiday premiums as Section 207(e)(2) idle pay represents a frequent source of payroll liability during federal labor audits. Correct execution requires precise coding of every pay element within the payroll architecture.

## Sources and further reading

- [29 U.S.C. § 207, maximum hours (Cornell LII)](https://www.law.cornell.edu/uscode/text/29/207)
- [29 C.F.R. Part 778, overtime compensation (eCFR)](https://www.ecfr.gov/current/title-29/part-778)
- [DOL Fact Sheet #23, overtime pay requirements](https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay)
