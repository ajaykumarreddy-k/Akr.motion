# 03 — Easing, Springs & Timing Conventions

All motion in `akr-motion` is deterministic and computed as a pure function of `t` (seconds). Never use CSS transitions, `requestAnimationFrame` deltas, or wall-clock `Date.now()`.

---

## 1. Mathematical Easing Functions (Pure JS)

### `lanch-test-1` Easing Suite
Source: `recration/lanch-test-1/render/template.html:L840-L845`
```js
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutExpo = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const easeInExpo = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : Math.pow(2, 10 * x - 10));
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const easeInOutCubic = (x) => {
  x = clamp(x);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
```

### `3d-view-any-site` & `google-board-vision` Extensions
Source: `recration/3d-view-any-site/render/scene.js:L8-L15`, `recration/google-board-vision/src/renderer.js:L33-L40`
```js
const invLerp = (a, b, v) => clamp((v - a) / Math.max(1e-5, b - a));
const smoothstep = (a, b, t) => {
  const x = clamp((t - a) / Math.max(1e-6, b - a));
  return x * x * (3 - 2 * x);
};
const smootherstep = (a, b, t) => {
  const x = clamp((t - a) / Math.max(1e-6, b - a));
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const x = clamp(t);
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
```

---

## 2. Analytical Spring Physics (`spring(dt, stiffness, damping)`)

Source: `recration/lanch-test-1/render/template.html:L846-L855`
```js
function spring(dt, stiffness = 260, damping = 22) {
  if (dt <= 0) return 0;
  if (dt > 1.5) return 1;
  const w0 = Math.sqrt(stiffness);
  const zeta = damping / (2 * w0);
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * w0 * dt) * (Math.cos(wd * dt) + (zeta * w0 / wd) * Math.sin(wd * dt));
  }
  return 1 - Math.exp(-w0 * dt) * (1 + w0 * dt);
}
```

### Audited Spring Presets
| Preset Name | Stiffness | Damping | Damping Ratio ($\zeta$) | Use Case & Source |
| :--- | :--- | :--- | :--- | :--- |
| **Card Entrance** | `230–240` | `22–23` | `0.72–0.74` | Wizard card, terminal card, tool card (`lanch-test-1:L1108, L1169, L1247`) |
| **UI Pill / Node** | `250–260` | `21–22` | `0.66–0.68` | Hub & spoke nodes, pricing cards, CTA button (`lanch-test-1:L1227-L1293`) |
| **Icon / Orb Pop** | `280–300` | `19–20` | `0.57–0.58` | Through-line orb, hero dot (`lanch-test-1:L1065, L1076, L1102`) |
| **Badge / Error Snap** | `320` | `18` | `0.50` | Error X badge (`lanch-test-1:L1185`) |

---

## 3. GSAP Easing Conventions

Used in `typography-01`, `ribbon-text`, `zoom-animate-in`, `apple in`, `side-in-and-out`, `typography-02`:
- `power3.out` — Standard fast-decelerating entrance (`0.20–0.38s`) (`typography-01/src/generator.js:L68`, `apple in/src/timeline.js:L110`)
- `power3.inOut` — Panel swaps, horizontal/vertical wipes, camera match-cuts (`apple in/src/timeline.js:L176`, `side-in-and-out/src/timeline.js:L96`)
- `power3.in` — Zoom-through exits and ribbon collapse (`typography-01/src/generator.js:L70`, `ribbon-text/src/generator.js:L109`)
- `power2.out` — Secondary word reveals and subtle camera drift (`typography-01/src/generator.js:L69`, `typography-02/src/timeline.js:L67`)
- `power2.in` — Outgoing 3D fold / drop exit (`side-in-and-out/src/timeline.js:L112`, `zoom-animate-in/src/timeline.js:L46`)
- `back.out(1.2)` / `back.out(1.25)` / `back.out(1.4)` / `back.out(1.6)` — Word pop entrances (`typography-01/src/generator.js:L43, L116`, `ribbon-text/src/generator.js:L119`)
- `none` — Constant-velocity camera creep, marquee pan, and scrubbers (`typography-02/src/timeline.js:L101`, `ribbon-on-num-and-text/src/timeline.js:L10`)

---

## 4. Stagger & Timing Conventions

- **120 BPM Beat Grid:** `1 beat = 0.50s`, `1/2 beat = 0.25s`, `1 bar = 2.00s` (`lanch-test-1/src/default-config.mjs:L6`, `render-video.mjs:L43`).
- **Word-by-Word Reveal Stagger:**
  - `3d-view-any-site`: `step = Math.min(0.22, 1.4 / words.length)`, duration `0.34s` (`scene.js:L584-L586`)
  - `apple in`: `0.16s–0.24s` step, duration `0.18s` (`timeline.js:L42-L47`)
  - `typography-02`: `step = (dur * 0.72) / words.length`, duration `0.12s` (`timeline.js:L64-L67`)
  - `typography-01`: `staggerSpan = segDur * 0.46`, `step = staggerSpan / (wordCount - 1)` (`generator.js:L94-L95`)
- **Character Stagger:** `0.04s–0.062s` per character (`side-in-and-out/src/timeline.js:L84-L87`), or `0.36s / charCount` for typewriter (`zoom-animate-in/src/timeline.js:L56`).
- **Radial / Grid Dot Stagger:** `dt - dist * 0.55` (`lanch-test-1:L1131`) or `dt - ((r + (9 - c)) / 18) * 0.4` (`lanch-test-1:L1259`).
- **Camera Breath:** Continuous `lerp(1.0, 1.04, dt / sceneDur)` across every scene (`lanch-test-1:L1080-L1289`).
