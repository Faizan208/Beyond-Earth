# Assignment 3 — full requirements audit

Basis: supplied Assignment #3 instructions and 100-mark rubric (latest pasted brief). Source inspected and tested in this revision. Marks below are **rubric coverage targets, not awarded marks**; only the teacher can assign a score.

## Marking rubric

| Criterion | Max | Evidence / breakdown | Coverage target |
|---|---:|---|---|
| Structure and usability | 5 | Three linked pages (2); responsive, readable shared CSS (3), Chromium 1366/390 tests | 5/5 |
| JavaScript placement and fundamentals | 6 | Inline Welcome alert + embedded Home statistics + external scripts (3); let/const, strings, numbers, Booleans, conversion, concatenation and output (3) | 6/6 |
| Data modelling | 6 | Nine records in three categories (3); original unique IDs, all fields and selected-item objects (3) | 6/6 |
| Catalogue and selection | 10 | Dynamic rendering (3); trimmed case-insensitive combined search/category filter, empty state and restore (3); add/update/remove/duplicate handling (4) | 10/10 |
| Business logic | 12 | Subtotal, discount, charge, final and empty quotation (6); min(capacity,7) (2); budget incl. zero (2); overnight minimum 2 (2) | 12/12 |
| Functions, loops and built-in objects | 10 | Six+ purposeful functions, parameters/returns and local scope (4); for, while and guarded do...while (3); push/find/filter/splice, Math and Date (3). Scope collision reproduced and corrected; student must explain. | 10/10 target |
| DOM and events | 10 | getElementById/querySelector (2); dynamic elements, value and textContent (3); classList and style.color (2); click/input/change/submit/reset (3) | 10/10 |
| Form validation and error handling | 9 | Required controls, checks and inline errors (5); valid summary and reset (2); meaningful throw/try...catch in planner (2) | 9/9 |
| Testing | 6 | Required cases and assistant reference calculations (4-mark group); Chromium narrow-screen and console, local HTML checks (2-mark group). Independent manual calculations, second browser and official validation evidence outstanding. | Partial; teacher determines marks |
| Design and development evidence | 6 | Design sketch, data structure and rule supplied; independent initial pseudocode/design evidence outstanding (3). Actual AI-assisted stages, defects, corrections and design decisions documented; reconstructed Git history (3). | 3/6 potential for documented development; independent 3 pending |
| Explanation and submission | 5 | README 400–500-word explanation and separate draft assistance declaration (2); project files/evidence included but official validation and live/repository URLs pending (3) | 2/5 potential after declaration review; remaining 3 pending |
| Individual demonstration | 15 | Explain/trace code (7) and unseen change (8) | 0 verified / 15 pending student demonstration |
| Total | 100 | First eight implementation categories total 68 marks. Remaining categories total 32 marks. | 68/68 implementation target; no guaranteed grade |

## Detailed requirement checklist

- Topic: Travel Agency; realistic fictional local night trips, static browser app, no server or database. Three required page names and shared `style.css`, `data.js`, `planner.js`, `registration.js`; optional `loop-practice.js` included. Inline handler and external listeners used for different actions. Deferred script order loads data before consumers.
- Data: `data.js` contains nine records across Astronomy, Adventure and Nature with id/name/category/price/capacity/description; selected array stores id and quantity. R=5, 10% after three distinct records, PKR 200 once per non-empty plan, cap min(capacity,7), overnight minimum two.
- Home: all three navigation links, description, dynamic count 9 / min PKR 3,000 / max PKR 12,000, inline Welcome alert, embedded summary loop, visible JS notice and sample contact, semantic landmarks and responsive styles.
- Planner catalogue: generated cards, combined search/filter, trim/lowercase, no-match message, reset. Plan persists during filtering. Add updates duplicate through while lookup; update/remove; individual costs displayed. Quotation numeric and two-decimal display; empty plan all zero. Budget invalid blank/negative/non-numeric, zero accepted, within/equal/over with difference and CSS state. Clear uses native confirm; cancel preserves plan.
- Request form: full name, email, age, preferred trip date, experience dropdown, two radio options, three independent checkboxes, comments, Submit/Reset; labels, names, unique IDs, two actual fieldsets with legends. JS trims name, checks email, requires integer age 16–65 inclusive, rejects prior dates, requires valid dropdown, radio and at least one preference; max 200 comments with live count; inline errors; preventDefault; valid-only summary; reset clears errors, summary and count. No password or real account.
- JS concepts: `let`/`const`; conversion with `Number`; concatenation in messages/logs; `if/else if/else` in budget; explicit blank/zero check; `for` in quotation; `while` in `findSelectedIndex`; guarded `do...while` in separate automatically loaded exercise; parameters and returns in `maximumQuantity`, `validateQuantity`, `matchingTours`, `calculateQuotation`, `checkBudget`; local scope; four array methods; `Math` and `Date`; DOM, console and alert; invalid quantity throws and is caught with helpful message.
- DOM: getElementById/querySelector, input.value, textContent, createElement and replaceChildren, classList, direct style.color/width, click/input/change/submit/reset. User text never passed into innerHTML in the booking summary. DOM tree included.
- Evidence: 45 regression + 9 polish + 8 audit browser checks passed; screenshots of planner/errors/success and actual console output; local HTML parser/IDs/labels/file references checked. Official conformance validation and second browser not claimed. Two reference quotations are assistant-computed, not independent student work.
- Development: draft design note with sketch/data/rule and prompts for student's independent pseudocode; log includes actual defects and corrected scope reproduction; meaningful reconstructed commits. Student's original pre-coding work cannot be supplied retroactively.
- Explanation/submission: README explanation within 400–500 words, assistance declaration separate, sources and assets included. Student must review declaration, validate HTML, check second browser, publish repository and live site, enter URLs in shared sheet and complete demonstration.

Native dialogs are triggered by Welcome on Home, Clear plan on Planner and valid Submit request on Booking. `prompt()` and `document.write()` are not specified; no need to add them. PDF downloads and plan handoff are extras, not a substitute for marks. No real booking is sent, and contact address is a clearly labeled sample.
