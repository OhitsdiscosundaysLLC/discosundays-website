# Interactions and Animations Specification

Status: specification.

## 1. Model

```ts
type Animation = {
  trigger: 'enter' | 'scroll' | 'hover' | 'click' | 'load' | 'focus';
  effect: 'fade' | 'rise' | 'slide-left' | 'slide-right' | 'zoom-in' | 'zoom-out' | 'blur-in' | 'clip-reveal' | 'rotate' | 'stagger-children'
        | 'parallax' | 'scroll-progress' | 'tilt' | 'magnetic' | 'pulse';
  duration?: number;   // ms, default token duration.long (500), max 2000
  delay?: number;      // ms, max 1500
  easing?: 'standard' | 'enter' | 'exit' | 'linear';
  once?: boolean;      // enter: default true
  range?: [number, number];   // scroll: viewport % start/end
  intensity?: 'subtle' | 'medium' | 'strong';   // maps to distances/angles
};
type Interaction = { on: 'click' | 'hover' | 'submit'; do: 'open-modal' | 'close-modal' | 'toggle' | 'scroll-to' | 'play' | 'pause' | 'copy' | 'go-to-link'; target?: NodeId };
```

Interactions are **declarative actions between nodes** chosen from this list; there is no owner-written JavaScript.

## 2. Implementation rules

- Animate only `opacity` and `transform` (and `clip-path`/`filter` for reveal/blur) — never layout properties — so animations do not cause layout shift.
- Enter animations use one shared `IntersectionObserver` (one small island, ≈2 KB); scroll-linked effects use CSS scroll-driven animations where supported with a requestAnimationFrame fallback; all paused when off-screen.
- Content is visible without JavaScript: initial hidden states are applied by a class the island adds, so if JS fails nothing stays invisible (no CLS, no invisible text).
- Countdown, counters, carousels, marquee: each its own island loaded only on pages using it.

## 3. Reduced motion and accessibility

- `prefers-reduced-motion: reduce` → all non-essential motion off: entrance effects show final state, parallax/particles/cursor/3D auto-rotate disabled, carousels do not autoplay, marquee stops, video backgrounds show the poster.
- Anything that moves for more than 5 s (carousel autoplay, marquee, background video, Lottie loop) has a visible pause control (WCAG 2.2.2).
- No flashing more than 3 times per second (2.3.1); the validator blocks `pulse` faster than 1 Hz.
- Hover-only content must also be reachable on focus and tap.

## 4. Motion budget (validator warnings)

Per page: ≤ 12 entrance-animated nodes visible in the first viewport; total entrance sequence ≤ 2 s; ≤ 1 scroll-linked heavy effect (parallax scene, particles, canvas) per viewport; no animation on the LCP element’s first paint.

## 5. Presets

Owners pick named presets (“Gentle fade up”, “Staggered cards”, “Hero entrance”, “Image reveal”, “Hover lift”, “Hover zoom image”, “Magnetic button”) that fill the model above; *Advanced* exposes the individual fields.

## 6. Element-level behaviours (covered in each catalogue record)

Tabs, accordions, modals, popups, drawers, tooltips, dropdowns, carousels, lightboxes, before/after, hotspots, filters, audio players and forms define their own keyboard and focus behaviour in their records (spec G and L) following WAI-ARIA Authoring Practices patterns.

## 7. Popups and triggered UI

Popup triggers: click, time on page (≥ 5 s), scroll depth, exit intent (desktop only); frequency cap (once per session/day/week via `localStorage`, wrapped in try/catch); never on first load of booking/checkout flows; always closable with Esc, close button and backdrop; focus trapped and returned. Popups count toward the performance budget and are off by default on mobile unless enabled.
