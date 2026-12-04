# Beyond Earth — Phase 1, Revision 3 (hero review)

Extract the entire ZIP, then open `index.html` in Chrome, Edge or Brave. No server, build step, package installation, framework or internet connection is required by the application.

## Review sequence

- The opening orb contains a seedling. Hover to preview the next world through a soft cursor-following mask. Move away to restore the current world.
- Click or tap the orb to commit the next world: seedling → city → forest → ocean → Mars → Jupiter → solar system → seedling. Keyboard users can focus the orb and press Enter or Space. A hidden live status announces the current scene to assistive technology.
- Scroll down to Chapter 02: the sphere travels right (up on mobile), grows larger and reveals a spiral galaxy. Reverse scrolling restores the last selected opening world. Normal scrolling resumes beneath the cinematic timeline.
- The moon stays fixed while the sky responds to the cursor. The logo, header and animated-border CTA retain their earlier design.
- Begin invokes the required inline welcome alert. The embedded homepage script computes statistics from the shared data.js catalogue.

## Source structure

`index.html`: semantic HTML, inline welcome handler, embedded summary calculation. `style.css`: shared styles, CSS animations, masks and responsive layout. `hero.js`: native pointer, click, Canvas and scroll controller. `data.js`: shared sample catalogue. `assets/images/`: local optimized WebP images. `planner.html` and `registration.html`: placeholders awaiting later development.

## Limitations and decisions

Seven opening worlds plus a separate galaxy chapter use complete AI-generated orb renders. The seven new renders were cropped, registered and alpha-masked to fit the original orb. The glass rims and metallic bases are similar but not pixel-identical; transitions are visual crossfades, not true 3D morphs. The initial plant asset is retained from the previous version. Mars habitat and planetary imagery are imaginative illustrations, not actual travel destinations or scientific diagrams. System typography remains unchanged. See PHASE1-CHECKS.md for the actual browser checks and test limitation.

This is not the final assignment submission. AI assistance was used for creative direction, assets and code. Independently prepare the required pseudocode and manual calculations; review and adapt the code, keep a truthful development log, and write the required final explanation and assistance declaration before submission.

## Phase 2 — Look Beyond
The approved Revision 3 hero is retained. A new destination chapter blends into the existing dark stage, using an original generated desert landscape, reversible native scroll parallax, restrained pointer parallax, and one-time entry reveals. The expedition index renders the existing Astronomy, Adventure, and Nature records from `data.js` using DOM creation and `textContent`. The original embedded summary remains in `index.html`; `destinations.js` only handles the new chapter. No framework, server, or dependency is required. The generated desert is a concept illustration, not a photograph of a verified tour location. Planner and registration remain placeholders for subsequent phases.

## Phase 2 revision — Journey Beyond
The approved opening hero is preserved. Scroll into the redesigned monochrome second scene, then select Life, Ocean, Planets or Cosmos using the four circular buttons. Each control updates the orb artwork and narrative with a crossfade. The orb's opening selection is independent and restored on reverse scrolling. The new composite sphere is isolated from the approved design mockup; controls, orbit path, headline and CTA are live HTML, SVG, CSS and JavaScript. The planet imagery is conceptual, not a literal bookable trip. The CTA opens the existing expedition index. This package is based on the earlier Phase 2 archive; planner and registration remain placeholders. Do not overwrite a separately completed planner or registration with this preview.

Verification: Chromium at 1366×650 and 390×844, using in-memory HTML with the local scripts, styles and assets embedded for testing because file/HTTP navigation is blocked in the environment. Tested opening selection, forward scroll, all four chapter choices by DOM click, reverse scroll, and calculated record count of 9. No page errors were observed. Visual screenshots supplied. These are phase checks, not complete assignment rubric verification. AI assistance should be disclosed in the final submission.

## Chapter 03 — Look Beyond redesign
The old destination introduction and separate catalogue are replaced by one interactive Night Atlas. Three category controls redraw an illustrative SVG constellation; its numbered nodes and the tour list select the same catalogue record. Tour prices, capacity, descriptions and summary are read from the existing shared data.js. Native requestAnimationFrame coordinates the independent landscape and chart parallax and moving route light, with reduced-motion support. The existing desert image is a common concept backdrop, not a verified destination photograph. See PHASE3-CHECKS.md for the tested scope. This is a design-review build, not a completed assignment; planner and registration are still placeholders.
