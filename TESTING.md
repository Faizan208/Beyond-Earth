# Testing report — Beyond Earth

Final implementation, Chromium automated browser checks (1366 × 768 and 390 × 844, reduced motion). Direct local/HTTP navigation was blocked by browser policy; the test runner embedded the actual local HTML, CSS, JavaScript and image bytes. This verifies DOM behavior and layout, not real cross-page navigation or a second browser. All results below are actual recorded checks.

**39 / 39 recorded checks passed.**

| Test / Input or action | Expected result | Actual result | Pass/Fail |
|---|---|---|---|
| Homepage statistics | 9 | 9 | PASS |
| Minimum price | PKR 3,000 | PKR 3,000 | PASS |
| Maximum price | PKR 12,000 | PKR 12,000 | PASS |
| Hero click | City selected | city | PASS |
| Chapter selector | Into the infinite | Into the infinite | PASS |
| Atlas category | NATURE | NATURE | PASS |
| 1. Empty plan | PKR 0.00 | PKR 0.00 | PASS |
| Empty monetary values | All 0.00 | ['PKR 0.00', 'PKR 0.00', 'PKR 0.00'] | PASS |
| 2. Duplicate add | One entry, quantity 2 | ['1', '2'] | PASS |
| Reference quote A | PKR 9,200.00 | PKR 9,200.00 | PASS |
| 3. Maximum quantity | PKR 31,700.00 | PKR 31,700.00 | PASS |
| 4. Above maximum | Retain 7 and error | 7 Desert Stargazing: choose 1–7 participants. | PASS |
| 5a. Two distinct items discount | PKR 0.00 | PKR 0.00 | PASS |
| 5b. Three distinct items discount | PKR 1,550.00 | PKR 1,550.00 | PASS |
| Reference quote B | PKR 14,150.00 | PKR 14,150.00 | PASS |
| 9. Exact budget | Exactly on budget | Exactly on budget · PKR 0.00 remaining. | PASS |
| 6. Discount removed | PKR 0.00 | PKR 0.00 | PASS |
| 7. Trim, case, combined filters | One BE101, plan still has 2 | [1, '2'] | PASS |
| 8. No results | No matching | No matching expeditions. Try another search or restore the list. | PASS |
| Restore catalogue | 9 rows | 9 | PASS |
| 10. Budget '' | Enter a valid budget | Enter a valid budget of PKR 0 or more. | PASS |
| 10. Budget '0' | Over budget | Over budget · PKR 12,700.00 exceeded. | PASS |
| 10. Budget '-1' | Enter a valid budget | Enter a valid budget of PKR 0 or more. | PASS |
| 10. Budget '99999' | Within budget | Within budget · PKR 87,299.00 remaining. | PASS |
| Overnight minimum | choose 2 | Alpine Camping: choose 2–6 participants. | PASS |
| Overnight valid | Selected with qty 2 | 2 | PASS |
| Capacity-specific cap | choose 1–5 | Milky Way Photography: choose 1–5 participants. | PASS |
| Cancel clear preserves plan | 3 | 3 | PASS |
| Accept clear | PKR 0.00 | PKR 0.00 | PASS |
| Empty plan zero budget | Exactly on budget | Exactly on budget · PKR 0.00 remaining. | PASS |
| 11. Invalid form and past date | 7 errors and no confirmation | ['Enter your full name.', 'Enter a valid email address.', 'Enter a whole-number age between 16 and 65.', 'Choose today or a future date.', 'Select an expedition.', 'Choose a travel arrangement.', 'Select at least one preference.'] | PASS |
| Live comment count | 21 / 200 | 21 / 200 | PASS |
| 12a. Valid submission | Visible confirmation; literal comment | Full name; Sample Traveler; Email; traveler@example.com; Age; 16; Date; 2099-12-15; Expedition; Desert Stargazing; Arrangement; Group; Preferences; Guided transport; Comments; &lt;b&gt;Sample request&lt;/b&gt; | PASS |
| 12b. Reset | Hidden confirmation, 0 count, cleared errors | [False, '0 / 200'] | PASS |
| Mobile width index.html | No horizontal overflow | {'scroll': 390, 'view': 390} | PASS |
| Mobile width planner.html | No horizontal overflow | {'scroll': 390, 'view': 390} | PASS |
| Mobile width registration.html | No horizontal overflow | {'scroll': 390, 'view': 390} | PASS |
| Browser console | No page errors | [] | PASS |
| Asset loading | No failed requests | [] | PASS |

## Manual comparison references

A: 2 × PKR 4,500 + PKR 200 = PKR 9,200.00 (observed: PKR 9,200.00). No discount.

B: (2 × 4,500) + 3,500 + 3,000 = 15,500; 10% discount = 1,550; 15,500 − 1,550 + 200 = PKR 14,150.00 (observed: PKR 14,150.00).

These are assistant-computed reference comparisons. The student must independently calculate two quotations and record their own comparison.

## Additional evidence and limits

- Browser console: no JavaScript page errors observed during the recorded tests. Narrow-screen widths passed. Screenshots in `evidence/`.
- HTML5 parse and local reference checks: see `evidence/html-local-checks.txt`. Full Nu/W3C validation and screenshots pending student verification.
- Second browser, real local-file navigation, normal-motion quality, direct touch hardware and live GitHub Pages checks are pending. Do not record these as passed until tested.
- Run the standalone loop example in the browser console; syntax and output were checked using Node during development only.
- Final scripts use no Node dependencies, external libraries or server.

## Planner redesign regression

The original 39-check suite was rerun after the Expedition Desk redesign. An intermediate run missed a remove click, causing three dependent assertions to fail. Reserved live-feedback space and disabled quotation-panel scroll anchoring to reduce layout movement; the subsequent full run passed all 39 checks. The budget meter is supplemental; the numeric comparison remains authoritative. Updated screenshots are in `evidence/05-planner.png` and `evidence/mobile-planner.png`.
