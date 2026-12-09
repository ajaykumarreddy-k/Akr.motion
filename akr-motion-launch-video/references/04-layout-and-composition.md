# 04 — Layout, Composition & Scene Transitions

Every layout primitive, safe area, grid geometry, and transition in `akr-motion` is defined with exact pixel coordinates and normalized scale factors. Never guess margins or improvise unverified layouts.

---

## 1. Audited Canvas Resolutions & Safe Areas

| Aspect | Resolution | Safe Width (`86%`) | Vertical Safe Margin | Primary Platform | Source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **16:9 Landscape** | `1920×1080` | `1651px` (`134.5px` L/R) | `80px` top / `80px` bottom | YouTube, X, LinkedIn, Product Hunt | `lanch-test-1/render/template.html:L32-L33`, `typography-01/src/layout.js:L17` |
| **16:9 Studio** | `1280×720` | `1100px` (`90px` L/R) | `54px` top / `54px` bottom | Fast WebGL2 studios (`typo-03`, `lyrics-01/02`, `google-board`) | `typo-03/src/renderer.js:L2-L3` |
| **5:4 3D Film** | `1440×1152` | `1320px` max-width | `64px` bottom title pad | 3D Website Fly-Through | `3d-view-any-site/render/scene.js:L3-L4`, `index.html:L37, L77` |
| **9:16 Vertical** | `1080×1920` | `928px` (`76px` L/R) | `180px` top / `220px` bottom (Reels/Shorts UI) | Instagram Reels, YouTube Shorts, TikTok | `typography-02/README.md`, `typography-01/src/layout.js:L18-L23` |
| **1:1 Square** | `1080×1080` | `928px` (`76px` L/R) | `80px` top / `80px` bottom | LinkedIn / Instagram feed | `typography-01/README.md`, `typography-02/README.md` |

### Safe-Area Enforcement Rules
1. **Text Wrapping (`computeLayout`)** (`recration/typography-01/src/layout.js:L3-L43`):
   - Landscape (`w >= h`): max `6` words per group; if `totalChars > 24`, scale `baseFontSize * 0.82`; if `totalWidth > safeW`, scale down proportionally (`min 28px`).
   - Portrait (`h > w`): max `4` words per group; `baseFontSize = Math.round(min(w, h) * 0.112)`.
2. **Portrait 9:16 Adaptation for 16:9 Components:**
   - Stack 2-column layouts (`SplitTerminalErrorBridge`, `LiveExecutionTerminalGrid`, `PricingCounterCards`) vertically with `gap: 32px` centered inside `928px` safe width.
   - Clamp hero display text (`HookOrbZoomOut` `440px`, `OdometerYearRollback` `260px`) to `160–180px` so single words never clip horizontally.
   - Keep `EndCardCursorClick` CTA inside `y: 420–1500px` to clear TikTok/Reels bottom captions (`220px`).

---

## 2. Reusable Layout Primitives

### A. Full-Stage Absolute Scene (`.scene`)
Source: `recration/lanch-test-1/render/template.html:L42-L59, L1051-L1057`
- Container `#stage` (`1920×1080`, `overflow: hidden`) with radial warm paper gradient (`#F9F7F2 0% → #F2EFE7 62% → #E6E1D6 100%`).
- Each `.scene` is `position: absolute; inset: 0; display: none; align-items: center; justify-content: center; transform-origin: center center;`.
- `showScene(id, active, scale)` toggles `display: flex` and applies continuous camera breath `scale(1.0 → 1.04)`.
- **Critical Rule:** Never apply `will-change: transform` to `.scene` or `#stage`, or scaled typography blurs (`Prompt-Lib/motion/Testwebsite01.md:L30`).

### B. Modular Inset Panel (`ModularPanelSystem`)
Source: `recration/apple in/src/panels.js:L1-L27`
- Logical `736×414` (scales cleanly `2.6087×` to `1920×1080` or `1.739×` to `1280×720`).
- Outer `#CBCBCB` gutter (`4px` inset → `728×406` panel, `border-radius: 14px`, `#F6F6F6` surface).
- Supports sliding in from `x: 736 → 4`, `y: 414 → 4`, or sliding out `x: 4 → -736`.

### C. Split Terminal + Visual Grid (`lanch-test-1` Scene 10)
Source: `recration/lanch-test-1/render/template.html:L484-L509`
- Left column: `940×700px` (`left: 110px, top: 185px`), `border-radius: 28px`, `#FFFFFF` or `#141210` card.
- Right column: `650×680px` (`right: 115px, top: 195px`), holds `10×10` SVG dot grid, mobile recording frame, or zoomed UI callout.
- Horizontal gutter between columns: `110 + 940 = 1050px` to `1920 - 115 - 650 = 1155px` → `105px` clean breathing gap.

### D. Centered Hero Card (`s3-card` / `DeviceBrowserFrame`)
Source: `recration/lanch-test-1/render/template.html:L191-L202`
- `1420×580px` (or `1520×860px` for `16:9` `DeviceBrowserFrame`), `border-radius: 28–36px`, `1.5px solid #E3DFD6`, centered with `200px` L/R and `110px` T/B margin.

---

## 3. Audited Scene Transitions (Exact Mechanics & Timings)

| Transition | Exact Mechanism | Duration | Easing | Source |
| :--- | :--- | :--- | :--- | :--- |
| **Hard Beat Cut** | `showScene(id, t >= start && t < end)` aligned to `120 BPM` (`0.5s` grid) | `0.00s` | Instant | `lanch-test-1:L1051-L1057` |
| **Orb Scale Collapse** | Accent dot scales `1.0 → 3.2` while surrounding words fade `1 → 0` | `0.50s` | `easeInExpo` | `lanch-test-1:L1198-L1202` |
| **Zoom-Through Match Cut** | Camera zooms `scale: 1.0 → 4.8` into last word; next scene starts at `3.8 → 1.0` | `0.60–0.80s` | `power3.in` → `power3.out` | `typography-01/generator.js:L70-L81` |
| **RTL Wipe** | `prevLayer` clips `inset(0 (W-wx) 0 0)`, `targetLayer` clips `inset(0 0 0 wx)`, `wx = W*(1-p)` | `min(0.36, dur*0.48)` | `easeInOutCubic` | `side-in-and-out/timeline.js:L155-L162` |
| **LTR Wipe** | `prevLayer` clips `inset(0 0 0 wx)`, `targetLayer` clips `inset(0 (W-wx) 0 0)`, `wx = W*p` | `min(0.36, dur*0.48)` | `easeInOutCubic` | `side-in-and-out/timeline.js:L163-L170` |
| **Top-Down Wipe** | `prevLayer` clips `inset(wy 0 0 0)`, `targetLayer` clips `inset(0 0 (H-wy) 0)`, `wy = H*p` | `min(0.36, dur*0.48)` | `easeInOutCubic` | `side-in-and-out/timeline.js:L171-L178` |
| **3D RotationX Fold** | Outgoing `y: 0→-38, rotationX: 0→82, skewX: 0→-12`; incoming `y: 38→0, rotationX: -82→0` (`perspective: 700`) | `0.36s` | `power2.in` → `power3.out` | `side-in-and-out/timeline.js:L105-L129` |
| **Panel Slide (`X` / `Y`)** | Inset panel translates `736→4` or `414→4` | `0.32–0.36s` | `power3.out` / `power3.inOut` | `apple in/timeline.js:L109-L110, L178` |
| **4-Point Sparkle Iris** | Expanding 4-point star mask (`drawGeminiSparkle`) revealing next scene | `0.25s` | `easeOutBack` | `google-board-vision/renderer.js:L402-L416` |
| **5-Point Star Iris** | Expanding 5-point star clip (`drawStar5`) | `0.35s` | `easeOutCubic` | `lyrics-02/renderer.js:L110-L121` |
