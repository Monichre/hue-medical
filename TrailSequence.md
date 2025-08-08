TrailSequence

Purpose

- Introduces a Codrops-inspired intro-to-content flow using GSAP + Motion.
- Keeps existing component implementations intact and animates wrapper elements for safe integration.

Key Modules

- `src/components/home/HomeOrchestrator.tsx`: Owns the GSAP timeline and refs; adds Motion sticky+scroll transforms.
- `src/components/Landing.tsx`: Emits `onComplete` when intro finishes.
- `src/components/home/Hero.tsx`, `RecoveryReImagined.tsx`, `MeetAngelica.tsx`, `ExpertApproach.tsx`: Unchanged content components, revealed by the orchestrator.

Flow

1. Show `Landing`. On completion, set `introDone=true`.
2. GSAP timeline:
   - Fade/scale-in Hero wrapper.
   - Animate Hero H1 words (split into spans) and H2 clip-path reveal.
   - Sequential reveals with overlap: Recovery → Meet → Expert. Overlap achieved with negative top margins.
3. Scroll interactions:
   - Sticky Hero uses Motion's `useScroll` to map progress to `scale`, `opacity`, and `zIndex` (zoom-away effect).
   - Landing overlay subtly fades with scroll start.

Why This Design

- Minimal, contained edits respecting existing composition.
- No vanilla GSAP DOM reparenting or Flip; uses `@gsap/react` with refs.
- Safe defaults (opacity/y transforms) and short durations to avoid layout thrash.

Usage

- `page.tsx` wraps content with `LoadingScreen` and renders `<HomeOrchestrator start={introDone} />`.

Extensibility

- Add additional sections by creating a ref wrapper and extending the timeline.
