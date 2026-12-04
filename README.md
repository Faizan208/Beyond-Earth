# Beyond Earth — Assignment 3

**Course:** Web Technologies · BSCS, Semester 5  
**Topic:** Travel Agency — Interactive Booking and Budget Planner  
**Student:** Faizan Mukhtar · FA-24-BCS-415 · Section I (9)

## Explanation

Beyond Earth is a static travel-agency application for guided nighttime experiences. HTML provides the structure, including three linked pages, navigation, catalogue areas, labelled form controls and a confirmation summary. CSS provides a consistent monochrome visual identity, responsive layouts, focus states and visual feedback. JavaScript changes the interface through the DOM instead of requiring a server. The opening homepage uses Canvas, layered images and native animation to connect the visual identity with the travel catalogue. All journeys and prices are sample information. Imagined planetary scenes are artistic introductions, not real bookable space flights.

JavaScript appears in three placements. The Home page contains an inline onclick handler on the Welcome button that calls alert(), and an embedded script that calculates the number of catalogue records and the minimum and maximum prices. The separate data.js file loads before the scripts that read its records. The planner and registration use external planner.js and registration.js files with addEventListener() for their interactions. The shared style.css file is linked on every page. The separate loop-practice.js exercise runs automatically on Home.

The catalogue is an array of nine objects across Astronomy, Adventure and Nature. Each record has a unique ID, name, category, price, capacity and description. Selected items form another array of objects storing the tour ID and quantity. renderCatalogue() filters records and creates interface elements. A while loop in findSelectedIndex() searches the selection before adding a tour, so duplicate IDs update quantities instead of creating additional rows. A for loop in calculateQuotation() totals the selected costs. The separate do...while example guards against an empty array because the loop body executes before its condition is checked. Array methods include filter(), find(), push() and splice().

Functions separate responsibilities. For example, maximumQuantity(tour) accepts one tour and returns the smaller of its available capacity and seven. Its parameter exists only within that function. calculateQuotation(items) returns a numeric quotation object; its temporary subtotal belongs to the function. Inputs are converted with Number() before arithmetic so adding a string such as "2" cannot accidentally concatenate digits. Blank budgets are explicitly rejected before conversion, while numeric zero remains valid. Math handles limits and rounding; Date supports the preferred-date check. The planner catches invalid quantity errors using throw and try...catch, displays messages with textContent and changes CSS classes and a direct style property for feedback.

The additional business rule requires at least two participants for overnight expeditions. This supports paired travel arrangements and is enforced during initial selection, duplicate addition and quantity updates. With roll-number digit five, the discount is ten percent for three distinct items, the service charge is PKR 200 for non-empty plans, and each quantity is capped by capacity or seven. Registration validates required controls, ages, email, dates and preferences; a valid request produces a local summary using textContent. The planner passes a validated itinerary to the booking page through a URL parameter. Both pages generate local PDF slips with random reference tokens. The application does not transmit bookings or process payments; the contact address is illustrative.

## Run

Extract the entire project and open `index.html` in a browser. No dependencies, server, or installation are required. `planner.html` and `registration.html` are linked from the home page. Press F12, select Console, enable Info/Log messages and refresh Home to see the do...while example and catalogue statistics. Add the same tour twice on Planner to see the while lookup. Booking logs validation counts and reset actions without logging customer details.

## Assistance declaration — review and personalize before submission

AI was used to assist with creative direction, generated imagery, implementation, debugging, and preparation of verification documentation. The supplied code and automated browser results were generated or checked with AI assistance. The student should independently inspect and adapt the application, write initial pseudocode and manual quotations, and record their own verification and modifications. Do not claim independent authorship of generated material or claim to have performed tests that are still pending. The student must be able to trace calculations, explain the DOM updates, and perform an unseen change without AI assistance.

See `TESTING.md`, `DESIGN-NOTE.md`, `DEVELOPMENT.md`, `DOM-TREE.md`, `SUBMISSION.md` and the `evidence/` folder. The development history is reconstructed from saved versions; it is not a record of independent student commits. Replace the sample contact only if a genuine organization contact is available.

### Final revision notes

Click **Welcome** in the Home header for the native alert, **Clear plan** for the native confirmation, or **Submit request** with valid booking details for the native success alert. The footer is shared by all three pages; focus rings were removed while non-border keyboard cues and error borders remain.

Both registration fieldsets now have complete borders, visible legends and explicit label associations. The separate console demonstration is automatically loaded by Home. See `REQUIREMENTS-AUDIT.md` for rubric coverage and remaining student responsibilities.
