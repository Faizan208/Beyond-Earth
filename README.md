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
