# Development log — actual AI-assisted project history

The entries below are based on the saved revisions and browser evidence, not a fabricated account of the student's independent work.

| Stage | Change and verification |
|---|---|
| 1 — Phase 1 R3 | Approved hero with independent moon, stars, sphere artwork, hover and seven click states. Reversible scroll transitions and responsive layout tested in Chromium. |
| 2 — Phase 2 R2 | Redesigned second scene into a monochrome world explorer with four interactive selectors. Kept the opening scene and restored the selected opening world on reverse scroll. |
| 3 — Phase 3 Atlas | Replaced the generic desert banner and separate catalogue with an interactive constellation atlas. Tested categories, markers and statistics at desktop and mobile widths. |
| 4 — Final implementation | Added a customer-facing closing section, complete planner, registration, standalone loop exercise, documentation and browser evidence. Re-ran required cases after final changes. |

## Actual defects and corrections

1. **Unwanted halo behind opening orb (Phase 1 screenshot feedback).** The earlier reconstructed background contained a blurred region that looked like an artificial sphere shadow. Rebuilt the background and retained separate orb and sky layers. Later opening screenshots show the corrected composition; user subsequently approved Phase 1 R3.
2. **Flat city and galaxy reveal (Phase 1 R2 screenshot feedback).** Procedural interior elements looked pasted over the sphere. Replaced them with complete integrated photorealistic orb images, aligned their edges and retained smooth transitions. Subsequent user feedback approved the improved assets and Phase 1 R3 interaction.
3. **Quotation panel position in full-page evidence (final browser check).** A sticky panel appeared far below the catalogue heading when capturing the page after adding items. Changed `.plan-panel` to static positioning with start alignment; re-ran functional and mobile tests and captured updated evidence.

## Design decision changed

The initial destination section used an ordinary full-bleed desert banner followed by a list. Feedback identified the design as generic. The atlas instead provides selectable collections, a visual route and live detail panel; the catalogue remains the data source and no arbitrary travel destinations are added.

## Scope decision

Planner and registration helpers were initially top-level declarations in their separate scripts. They are now enclosed in per-page functions so only the shared catalogue is common across scripts, preventing accidental name collisions. Temporary quotation values and loop counters are function-local. This is a real scope correction to the design; an actual runtime scope failure was not observed. The student should document any scope-related mistake they personally encounter and correct, rather than invent one.

## Version history and independent review

Saved revisions are committed into a reconstructed Git history if the included `.git` directory is retained. Commits describe actual saved builds, not independently authored student work. Review and make your own meaningful commit after testing/adapting the code. Record the actual symptom, cause, correction and retest of any additional bugs encountered. The assistant's browser tests are documented in `TESTING.md`.

## Stage 5 — Expedition desk refinement

The prior planner was rejected in design review because it felt like a generic application form. Replaced the masthead and catalogue composition with numbered editorial rows and an accessible silver quotation ticket. Moved the budget near the live total, added a utilization meter and mirrored feedback beside the catalogue. Initial desktop preview placed the first tour too low; compacted the masthead and spacing, then reran the existing regression checks. The other pages and core calculation rules were retained. The actual HTML structure is reflected in the revised DOM tree. Design references: IceTour by Volha (Dribbble), and Pinterest's flight ticket layout guidance; no third-party template or image was copied.

An intermediate test missed the remove action and caused downstream discount and count failures. Reserved live-feedback space and disabled scroll anchoring on the quotation; subsequent regression passed all 39 checks. The underlying arithmetic and constraints were not changed.

## Stage 6 — Minimal release and downloadable receipts

Design review rejected the crowded planner and text-heavy footer. Retained the approved hero and atlas interactions, shortened the public copy, replaced planner rows with two-column cards and the quotation ticket with a compact dark panel, and simplified booking. The Welcome control invokes the existing required inline alert. Booking success displays a native alert and a local PDF reference. Scrolling now progresses through four world selectors and reverses on upward scrolling. The quotation can be passed into the request page using a validated URL parameter. No personal details are sent in that parameter.

Actual visual defect: the initial redesign inherited older planner-specific styling; the first full-page screenshot showed an empty space where the sticky quote had moved and cramped participant inputs. Removed the obsolete planner-specific CSS and returned the quotation to static positioning on laptop viewports; corrected input sizing. Repeated the browser checks and captured the corrected layout. Both downloadable PDFs were rendered and inspected. Real navigation and W3C validation are still pending.

## Final polish

Made the Home welcome action visually prominent, removed decorative focus outlines (retaining non-border keyboard cues and validation errors), clarified the Clear plan label, and unified the footer across all three pages. Confirmed the original 45 regression checks and nine additional targeted checks. Direct local navigation remains unverified in this environment.

## Final audit revision — actual corrections

- **Fieldset borders:** Screenshot showed a horizontal rule rather than a full fieldset. Cause: `.minimal-app .booking-form-panel fieldset` set `border:0` and only `border-top`. Replaced it with a complete 1px border, added padding and explicit IDs/labels. Chromium measured all four borders as 1px on both groups and verified 2 radio buttons, 3 checkboxes and labels. Mobile width remained 390px.
- **Missing console output:** The standalone `loop-practice.js` was not included on Home. Added a deferred script link, automatic two-record do...while exercise and guarded empty-array example. Added meaningful lookup and validation logs, without printing customer details. Browser logs verified in `evidence/console-output.txt`.
- **Scope integration mistake:** Before linking the exercise, reproduced that the old global `printSamples` function overwrote a pre-existing global helper in an isolated JavaScript VM. Wrapped the exercise in an immediately invoked function, keeping its function and loop index local. The same collision test now preserves the helper. This was a reproduced integration risk, not a failure observed on the prior public page; see `evidence/scope-check.txt`.
- All 45 regression checks, 9 polish checks and 8 new audit checks passed in embedded Chromium. Source syntax and local HTML checks also passed.
