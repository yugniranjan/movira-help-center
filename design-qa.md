# Design QA — Movira360 Help Center modernization

## Visual truth and implementation

- Source visual truth: `/var/folders/0b/kr5186lj6q72vjs93j4zbv8r0000gn/T/codex-clipboard-bd440fd7-fd88-42ca-aa4d-8cdc45644b4d.png`
- Source state: current Movira360 membership-plan interface and its purple product-system styling.
- Source dimensions: 1964 × 1370 before conversation rendering; 1880 × 1312 rendered reference.
- Implementation: `http://127.0.0.1:3000`
- Implementation capture: Codex in-app browser, tab 4.
- Viewports checked: desktop 1280 × 720 and mobile 390 × 844.
- Pages and states checked: homepage, search results, membership guide, in-guide navigation, and mobile navigation.

## Full-view comparison

- **Color system:** replaced the previous mixed navy/blue treatment with the current Movira purple accent, soft lavender surfaces, neutral text, and restrained green status accents.
- **Typography:** strengthened the distinction between page titles, section headings, descriptions, labels, and supporting metadata while keeping long help content readable.
- **Spacing and density:** introduced a compact four-column category grid on desktop, a clearer task journey, and responsive stacking on smaller screens.
- **Shape and depth:** aligned borders, radii, icon containers, buttons, and shadows with the current Movira application language.
- **Content hierarchy:** moved from generic product documentation to goal-led routes and current operational workflows.
- **Brand assets:** retained the existing Movira Help Center identity and aligned the surrounding interface to the current application UI.

## Focused-region checks

- **Global search:** search includes titles, descriptions, keywords, section titles, body text, steps, bullets, and callouts. Featured/current guides receive priority. Clear, Escape, and Cmd/Ctrl+K behaviors were checked.
- **Guide overview:** workspace, use-case keywords, reading time, section count, update date, and recommended reading order are grouped into a compact overview card.
- **Article navigation:** left category navigation and right table of contents remain readable on desktop; the article becomes a single-column flow on mobile.
- **Mobile navigation:** menu opens and closes correctly at 390 × 844 without clipping or horizontal overflow.

## Content-currentness checks

- Added current guides for booking availability and payment-step holds, promotions, memberships, waivers, and role permissions.
- Membership documentation matches the current four-step flow: Content, Membership Plans, Sales, and Checkout.
- Promotions documentation covers optional eligible activities, booking/redemption windows, supported sales channels, usage limits, and readable active/expired status.
- Booking documentation distinguishes schedule interval from session duration and documents park-timezone cut-off and cart revalidation.
- Role documentation covers protected Super Admin/Owner behavior and permission-driven view, create, edit, and delete actions.
- Removed the unsupported live-system-status claim from the footer.

## Findings and fixes

- P0: none.
- P1: none.
- P2: none.
- P3: Next.js development toolbar is visible only in the local development preview and is not part of the production build.

## Verification

- Browser console errors: none.
- Browser console warnings: none.
- Responsive checks: passed at desktop and mobile viewports.
- Lint: passed.
- Type-check: passed.
- Production build: passed.

## Comparison history

1. Initial implementation used a broader blue/navy visual system, generic discovery blocks, shallow search indexing, and several stale or incomplete workflows.
2. Modernization introduced the current purple product system, task-led discovery, deeper search, responsive guide metadata, and current operational documentation.
3. Focused QA refined search ranking, removed duplicate native search controls, and confirmed the membership article and mobile navigation states.

## Final result

passed

## Staff-reader documentation review — 4 November 2026

Scope: editorial review of all 25 Staff/employee guides, plus structural checks across the 63-article registry. Other categories were link/structure checked, not re-audited against every application workflow.

Reader walkthrough:
1. **Find employee help — improved.** The Employees filter presents nine relevant guides, an employee starting point and task labels such as Your schedule & requests. Manager setup cards are hidden while that filter is selected. Employee-only articles keep their sidebar and related links relevant to employees. Evidence: `C:/AeroSports/audit/help-center-2026-11-04/03-employee-index-after.png`.
2. **Prepare for a first shift — improved.** The portal guide now gives a five-action daily checklist, distinguishes shift acknowledgement from clock-in, explains automatic timesheet visibility and gives nontechnical sign-in recovery steps. The existing number lists and flow diagrams support scanning. Evidence: `C:/AeroSports/audit/help-center-2026-11-04/02-first-shift-guide.png`.
3. **Resolve missing time — improved.** Shared guides label Employees and Managers sections, name the actual action/status to check, explain paid/unpaid missing breaks and direct the reader to the final request result. Searching missing break opened the intended correction guide. Evidence: `C:/AeroSports/audit/help-center-2026-11-04/05-correction-guide.png`.

Content corrections: added Allow admin-app sign-in to the role instructions; explained fallback after manager access removal; corrected availability's Submit changes label and the employee schedule date-range instruction; removed CRM setup terminology from employee password recovery; clarified cancellation and temporary-worker responsibilities.

Checks: final production export generated all 77 pages; TypeScript and ESLint passed. Registry checks verified unique article/section IDs, category/group membership, table column counts and related-task links. All 25 Staff guides appear in exactly one topic group; nine are employee-relevant.

Limits: this was a reviewer walkthrough, not a comprehension study with newly hired staff. Full screen-reader testing and a fresh mobile-device walkthrough remain unverified. Search is usable through its input/results, but this run did not certify complete combobox keyboard/screen-reader behavior. No SaaS application, payroll or booking behavior changed, and the help center was not published.
