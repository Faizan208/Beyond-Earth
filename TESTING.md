# Testing report — Beyond Earth (final audit)

**45/45 regression checks, 9/9 final-polish checks, and 8/8 audit checks passed in Chromium.**

Desktop 1366 × 768 and mobile 390 × 844, reduced motion. The browser policy blocked real local and intercepted HTTP navigation; the test runner embedded the exact source and assets. Actual PDF downloads were captured and opened with Poppler. The generated itinerary query string was supplied to the registration script during the handoff test. No real bookings were made.

| Test / Input or action | Expected | Actual | Result |
|---|---|---|---|
| Homepage statistics | 9 | 9 | PASS |
| Minimum price | PKR 3,000 | PKR 3,000 | PASS |
| Maximum price | PKR 12,000 | PKR 12,000 | PASS |
| Welcome native alert | alert + Welcome | [('alert', 'Welcome to Beyond Earth! Explore our night expeditions and plan your journey.')] | PASS |
| Hero click | City selected | city | PASS |
| Chapter selector | Into the infinite | Into the infinite | PASS |
| Scroll world progression and reversal | life/ocean/planets/cosmos/planets/ocean/life | ['living', 'ocean', 'planets', 'galaxy', 'planets', 'ocean', 'living'] | PASS |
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
| Quote PDF download | BE-Q token and valid PDF header | BE-Q-CGOCG4RICC.pdf | PASS |
| Plan handoff (simulated URL parameter) | BE101 and 14,150 | Desert Stargazing × 2; ; Lunar Observation × 1; ; Night Wildlife Walk × 1; ; PKR 14,150.00 | PASS |
| 11. Invalid form and past date | 7 errors and no confirmation | ['Enter your full name.', 'Enter a valid email address.', 'Enter a whole-number age between 16 and 65.', 'Choose today or a future date.', 'Select an expedition.', 'Choose a travel arrangement.', 'Select at least one preference.'] | PASS |
| Live comment count | 21 / 200 | 21 / 200 | PASS |
| Booking success native alert | alert with BE-R token | [('alert', 'Your booking request is ready. Reference: BE-R-TX9YTSPCJB\nDownload your receipt to keep a copy.')] | PASS |
| 12a. Valid submission | Visible confirmation; literal comment | Full name; Sample Traveler; Email; traveler@example.com; Age; 16; Date; 2099-12-15; Expedition; Desert Stargazing; Arrangement; Group; Preferences; Guided transport; Comments; &lt;b&gt;Sample request&lt;/b&gt; | PASS |
| Request PDF download | BE-R token and valid PDF header | BE-R-TX9YTSPCJB.pdf | PASS |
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
- Second browser, real local-file navigation, normal-motion quality, direct touch hardware and live GitHub Pages checks are pending. The plan handoff was verified by passing the generated URL parameter into the embedded registration page, not by navigating across local files. Do not record these as passed until tested.
- The standalone loop example is now loaded automatically on Home; the real Chromium console output is captured in `evidence/console-output.txt`.
- Final scripts use no Node dependencies, external libraries or server.


## Receipt verification

Both PDF files were downloaded through the browser and successfully opened and rendered with Poppler. The sample files use dummy details. Canvas-based PDFs are rasterized, not searchable text. The reference tokens are local random identifiers and are not server-side reservation numbers.

## Final polish checks

The additional checks verified the visible Welcome button, unchanged input borders and no focus outline on search and booking name fields, and footer navigation plus left-positioned Back to Top across all three pages. All nine passed. See `polish-checks.json`. Direct local file navigation was blocked; the tested page used the embedded source and assets.

## Final audit checks

| Test | Expected | Actual | Result |
|---|---|---|---|
| Home do...while and empty guard | 2 records and guard | ['[do...while] Record 1: Desert Stargazing', '[do...while] Record 2: Lunar Observation', '[do...while] Empty sample array: skipped by guard.', '[Home] Catalogue summary: 9 records; lowest PKR 3000; highest PKR 12000'] | PASS |
| While lookup console evidence | missing then existing index 0 and quantity 2 | ['[Planner] Ready: 9 expeditions, discount 10%, service charge PKR 200', '[while] BE101 not in selected items.', '[Planner] BE101: quantity 1; distinct items 1', '[while] Existing item BE101 found at index 0', '[Planner] BE101: quantity 2; distinct items 1'] | PASS |
| Fieldset travel-style-group | Four visible borders, legend, labels, 2 choices | {'borders': ['1px', '1px', '1px', '1px'], 'legend': 'Travel style', 'inputs': 2, 'labels': True} | PASS |
| Fieldset preferences-group | Four visible borders, legend, labels, 3 choices | {'borders': ['1px', '1px', '1px', '1px'], 'legend': 'Preferences (choose at least one)', 'inputs': 3, 'labels': True} | PASS |
| Booking validation console | 7 errors | ['[Booking] Form ready.', '[Booking] Validation: 7 error(s).'] | PASS |
| Reset console | reset log | ['[Booking] Form ready.', '[Booking] Validation: 7 error(s).', '[Booking] Form reset.'] | PASS |
| Fieldsets on mobile | No horizontal overflow | 390 | PASS |
| No runtime errors | No errors | [] | PASS |

All JavaScript files passed syntax checks. A separate isolated scope collision reproduction is recorded in `evidence/scope-check.txt`.
