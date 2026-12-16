# The Wage Report (`thewagereport.com`) — Project Memory & Change Log

## Editorial & AdSense Rules
- **No repeated boilerplate intro sentences:** Keep `## Sources and further reading` and `## Related Statutory & Payroll Guides` direct and clean without stamping identical filler sentences into every article.
- **Avoid programmatic `$X-a-year` scaled derivatives:** Do not add more near-identical salary conversion pages (`50000-a-year`, `75000-a-year`, etc.); focus new content on distinct FLSA, IRS, and state labor compliance rules.
- **No quality-gate weakening:** Keep `scripts/audit-guides.mjs` and `scripts/check-links.mjs` untouched.

---

## Change Log

### 2026-12-16 — Boilerplate Removal
1. **Removed repeated template sentences across 58 / 61 guides:**
   - Removed the 53x repeated `The figures and rules in this article come from the primary sources below. Thresholds, rates, and limits change from year to year...` boilerplate paragraph under `## Sources and further reading`.
   - Removed the 40x repeated `For additional context on FLSA regulations and (take-home calculations|compensation compliance), review our related guides:` boilerplate intro line.
   - All primary DOL/FLSA/IRS/state source links and internal related guide links remain intact.
2. **Verification:** `npm run audit` (0 errors) and `npm test` (`check-links.mjs`: OK).
