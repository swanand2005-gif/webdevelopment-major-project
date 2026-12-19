# Case Study No. 63 – MOTIONKIT – SUBTLE ANIMATIONS FOR AN EVENT-REGISTRATION PAGE

**Course:** Full Stack Development – I (MCA 2026–28)  
**Topic:** CSS Transitions, Transforms, Keyframe Animations, Loading Skeletons, `prefers-reduced-motion`

## Screenshot

Capture each animated state in Chrome or Chromium and place the image files in `screenshots/`:

| State | Expected file path | How to capture |
| --- | --- | --- |
| Loading skeleton | `screenshots/01-skeleton-loading.png` | Click **Skeleton** in the top preview bar to display the pulsing placeholder. |
| Card entrance | `screenshots/02-card-entrance.png` | Click **Replay entrance** and capture mid-transition (~180 ms into the 460 ms keyframe). |
| Button hover / focus | `screenshots/03-button-hover-focus.png` | Hover or Tab onto **Confirm seat** to show the `-2px` lift and opacity sheen layer. |
| Success confirmation | `screenshots/04-success-message.png` | Submit valid form inputs (or click **Success**) to reveal the hidden confirmation card. |
| DevTools Performance capture | `screenshots/05-devtools-performance.png` | Record **Replay entrance** or **Confirm seat** hover in **DevTools > Performance** (with Paint flashing enabled under **Rendering**) and save the screenshot. |

### Performance Panel Note

- **Animation recorded:** `[e.g., Card entrance keyframe (460 ms) / Submit button hover (180 ms)]`
- **Observed frame rate:** `[Record FPS from Chrome DevTools Performance panel]`
- **Paint / Layout behavior:** `[Confirm zero Layout / Recalculate Style spikes on animated frames and no green Paint flashing on transform/opacity layers]`
- **Reduced-motion emulation check:** Open **DevTools > Rendering > Emulate CSS media feature prefers-reduced-motion** and select `reduce` (or toggle **Reduced motion** in the preview bar) to verify durations collapse to `0.01ms` and transforms are disabled.

## Tech Info

- **CSS transitions (`transition`):** Interaction feedback on form fields (`180ms` focus/hover ring overlay via `::after` opacity and scale) and submit button (`180ms` hover lift and opacity sheen via `::before`, `90ms` active press scale), all within the `600ms` cap.
- **Transforms (`transform`):** Uses `translate3d(...)` and `scale(...)` on the GPU compositor without modifying `width`, `height`, `top`, `left`, or margins, preventing Cumulative Layout Shift (CLS).
- **Keyframe animations (`@keyframes`) & `animation-delay`:** Defines `heroEntrance`, `cardEntrance`, staggered `fieldEntrance` (`60ms`, `120ms`, `180ms` delays), and an `opacity`-only `skeletonPulse` loop (`120ms`, `240ms`, `320ms` staggered delays).
- **Reduced motion (`prefers-reduced-motion`):** Media query `@media (prefers-reduced-motion: reduce)` reduces animation/transition durations and delays to `0.01ms`, limits animations to a single iteration, stops skeleton pulsing at a static `0.72` opacity, and removes spatial transforms.
- **JavaScript constraint:** `script.js` only toggles state classes (`is-loading`, `is-ready`, `is-visible`, `is-shown`, and `reduce-motion`) and never drives inline styles or animation frames.
- **DevTools Performance panel:** Used to inspect frame pacing, confirm compositor-only animation frames without layout thrashing, and verify `prefers-reduced-motion: reduce` emulation.

## Outcome

Smooth, purposeful animations that run efficiently and respect reduced-motion settings. Every interactive transition completes in `<= 180ms`, state changes occupy the same CSS Grid cell (`grid-area: stack`) to prevent layout shifts, and reduced-motion preferences immediately turn off spatial motion and pulsing loops.

## Analytical Questions

### Q1. Why are `transform` and `opacity` preferred over animating `width`, `height`, or `top`?

Animating `width`, `height`, `top`, or `left` forces the browser to rerun **Layout** (recomputing element geometry and surrounding sibling positions) and **Paint** (rasterizing updated pixels into bitmaps) on the main thread for every frame. On mobile CPUs or busy pages, missing the `16.67ms` budget for `60fps` produces visible jank and layout shifts. By contrast, `transform` and `opacity` can be handled directly on the **Compositor** thread using already-rasterized GPU layers, skipping Layout and Paint during animation frames.

### Q2. Which animation in your page serves a real purpose, and which would you remove if you had to?

The **submit button hover/active feedback** and **success confirmation reveal** serve the strongest functional purposes: they confirm that the control registered pointer or keyboard interaction and clearly signal that registration succeeded without an abrupt swap. If one animation had to be removed, the staggered **`fieldEntrance` delay** on individual inputs (`60ms`–`180ms`) is the first to cut because the parent card entrance already orients the visitor and delaying inner inputs slightly postpones visual readiness without adding new state information.

### Q3. Who is harmed by unrestricted motion, and how does `prefers-reduced-motion` help?

Unrestricted scaling, parallax, bouncing, or continuous pulsing motion can trigger dizziness, nausea, migraines, and disorientation in people with **vestibular disorders** or motion sensitivity, distract visitors with **attention or cognitive processing differences**, and drain battery or drop frames on **older or low-power devices**. Respecting `@media (prefers-reduced-motion: reduce)` reads the operating system's accessibility preference automatically so users receive instant state updates (opacity/content changes without spatial movement or looping pulses) without having to configure every website manually.
