# 01 — Akr.motion Style Guide & Design Tokens

Every color, gradient, font, size, radius, shadow, and motion rule below is traced directly to the audited `akr-motion` codebase. Never invent hex values, font stacks, or spacing scales outside these documented systems.

---

## 1. Motion Personality (Quantified)

`akr.motion` is **high-contrast, editorial, and kinetic**:
- **Snappy entrances, zero floaty drift:** Elements enter via critically/slightly-underdamped springs (`stiffness: 230–320`, `damping: 18–23`, settling within `0.22–0.38s`) or `easeOutExpo` / `power3.out` (`0.20–0.36s`), never `0.8s+` slow fades (`recration/lanch-test-1/render/template.html:L846-L855`, `recration/typography-01/src/generator.js:L68-L117`).
- **Continuous camera breath:** Scenes never sit completely static; the stage scales subtly from `1.0` → `1.03–1.04` across a scene (`recration/lanch-test-1/render/template.html:L1061, L1080, L1106`), or zooms aggressively (`scale: 1.0 → 4.8–6.4`) into a focal word to match-cut (`recration/typography-01/src/generator.js:L70, L81`, `recration/zoom-animate-in/src/timeline.js:L63-L76`).
- **Rhythmic beat lock:** Default showreel cadence is `120 BPM` (`0.5s` per beat, `0.25s` half-beat) (`recration/lanch-test-1/src/default-config.mjs:L6`, `render-video.mjs:L43`).

---

## 2. Color Palettes & Usage Ratios

Choose **one** of the 5 audited palette families per launch video and apply its exact tokens:

### Family A: Warm Editorial Showreel (`lanch-test-1`) — **Default for SaaS / AI Launch Videos**
Source: `recration/lanch-test-1/render/template.html:L14-L48`, `L367-L401`, `L536-L560`
- **Usage Ratio:** `75%` Warm Paper Canvas (`#F4F1EA` / radial `#F9F7F2 → #F2EFE7 → #E6E1D6`), `15%` Ink & Cards (`#111111`, `#FFFFFF`, `#141210`), `10%` Accent (`#F2381A` used strictly on the through-line orb, key metric, and CTA).
- **Stage Radial Background:** `radial-gradient(circle at 50% 48%, #F9F7F2 0%, #F2EFE7 62%, #E6E1D6 100%)`
- **Primary Ink:** `#111111` | **Secondary / Caption Ink:** `#55524C` | **Muted Ink:** `#8A867E` / `#7E7A72`
- **Card Surface:** `#FFFFFF` with `1px solid rgba(0, 0, 0, 0.06)` or `1.5px solid #E5E1D8`
- **Dark Terminal Surface:** `#141210` with text `#F4F1EA` and macOS dots `#FF5F56`, `#FFBD2E`, `#27C93F`
- **Legacy Tool Surface:** `#F6F4EF` with border `1.5px solid #DDD8CE`
- **Success Pill:** bg `#E8F8EE`, text `#188B44` (`#22C55E` dot)
- **Accent Palette (default `#F2381A`):**
  - `--accent`: `#F2381A`
  - `--accent-light`: `#FF7252` (`+36R, +56G, +56B`)
  - `--accent-dark`: `#B81D06` (`-48R, -28G, -18B`)
  - `--accent-soft`: `rgba(242, 56, 26, 0.14)`
  - `--accent-glow`: `rgba(242, 56, 26, 0.36)`

### Family B: Studio White 3D (`3d-view-any-site`) — **Default for 3D Website Fly-Throughs**
Source: `recration/3d-view-any-site/render/scene.js:L98-L126`, `render/index.html:L17-L104`
- **Scene Background & Fog:** `#F5F6F8` (`fog near: 42, far: 135`)
- **Floor Shader Gradient:** `#F9FBFB` (center) → `#F2F3F6` (outer)
- **Base Slab:** `#EAE9E4` (`roughness: 0.7`) | **Hero Card Slab:** `#F2F1EC` (`roughness: 0.6`) | **Lifted Tile Edge:** `#18181B`
- **Hemisphere Light:** `#FFFFFF` / `#E5E7EC` (`intensity: 1.35`) | **Directional Light:** `#FFFDF9` (`intensity: 1.15`)
- **Brand Pill:** `rgba(255, 255, 255, 0.96)`, border `1px solid rgba(15, 15, 18, 0.08)`, mark bg `#0E0E10`, mark fg `#FFFFFF`
- **Headline Ink:** `#111114` | **Italic Serif Tagline Ink:** `#8B8B92`

### Family C: Modular Hardware (`apple in`) — **Default for Clean Product / Hardware Demos**
Source: `recration/apple in/src/config.js:L20-L34`
- **Panel Surface:** `#F6F6F6` (or `rgba(246, 246, 246, 0.88)` over media)
- **Outer Gutter:** `#CBCBCB`
- **Primary Ink:** `#1D1D1F`
- **Accent Gradient (`*word*`):** `#7AB8FF` (0%) → `#3E72FF` (55%) → `#1145D4` (100%)

### Family D: High-Contrast Stomp & Wipes (`typography-02`, `side-in-and-out`, `zoom-animate-in`)
Source: `recration/typography-02/src/config.js:L13-L28`, `side-in-and-out/src/config.js:L13-L68`, `zoom-animate-in/src/engine.js:L5-L15`
- **Stomp Light:** `#E9E9E9` bg / `#111111` ink | **Stomp Dark:** `#111111` bg / `#FFFFFF` ink
- **Stomp Gradient:** `#9333EA` → `#EC4899` → `#3B82F6`
- **Conceptzilla Wipes:** `#000000` bg with `#CFFD00` neon lime or `#FFFFFF` ink, alternating with `#FFFFFF` bg / `#000000` ink
- **Zoom Animate In:** `#F4F4F4` bg, `#000000` ink, `#00F000` `FAST` cascade layer, `#000000` end card

### Family E: Expressive / Editorial (`typo-03`, `ribbon-text`, `ribbon-on-num-and-text`, `google-board-vision`, `lyrics-01`, `lyrics-02`)
- **Typo-03 Aurora:** Dark base `#091015`, emerald `#0E6B4E`, lime `#85F758`, metallic text `#FFFFFF → #8A9A95` (`recration/typo-03/src/renderer.js:L41-L52, L125`)
- **Ribbon-Text 5-Color:** `#000000`, `#FF0000`, `#FF4FA3`, `#00C853`, `#8000FF` (`README.md:L37`)
- **Ribbon-on-Num:** `#EEECEA` bg, `#FC7CDE` numerals, `#2F13AE` ribbon, `#FFFFFF` text (`recration/ribbon-on-num-and-text/src/renderer.js:L233-L236`)
- **Lyrics-01:** `#4C0600` / `#F2D29B` (`Landing-page/src/App.jsx:L41`)
- **Lyrics-02:** `#0B3538` / `#8EA889` / `#C5D5CE` (`Landing-page/src/App.jsx:L42`)

---

## 3. Typography Scale & Font Stacks

| Role | Font Family | Weights | Size (at 1920×1080) | Letter Spacing | Line Height | Source |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Impact** | `Google Sans`, `Plus Jakarta Sans` | `800` | `260px–440px` | `-0.04em` to `-0.055em` | `0.9–1.0` | `lanch-test-1/render/template.html:L120-L168` |
| **Scene Headline** | `Google Sans`, `Plus Jakarta Sans` | `800` | `72px–88px` | `-0.04em` to `-0.045em` | `1.08` | `lanch-test-1/render/template.html:L450, L523` |
| **3D Statement** | `Geist` + `Instrument Serif` (italic) | `500` / `400i` | `72px` / `80px` (at 1440×1152) | `-0.025em` | `1.06` / `1.04` | `3d-view-any-site/render/index.html:L80-L100` |
| **Body / Caption** | `Google Sans`, `Inter` | `500–600` | `28px–40px` | `-0.015em` to `-0.025em` | `1.45–1.5` | `lanch-test-1/render/template.html:L153, L292, L438` |
| **Terminal / Code** | `JetBrains Mono` | `400, 600, 700` | `20px–24px` | `0` | `1.45–1.65` | `lanch-test-1/render/template.html:L70, L656-L659` |
| **Kinetic Stomp** | `Google Sans`, `Inter` | `700–900` | `base * 1.38` (`47px–163px`) | `-0.03em` | `1.0` | `typography-02/src/config.js:L15, L30-L86` |
| **Condensed Wipe** | `BebasNeue`, `SixCaps` | `700` | `124px` (main), `89px` (sub) | `-0.02em` | `1.0` | `side-in-and-out/src/timeline.js:L16-L17` |
| **Editorial Serif** | `Playfair Display` | `900` | `56px–84px` | `-0.02em` | `1.1` | `lyrics-01/src/renderer.js:L138-L139` |

---

## 4. Radii, Shadows, Borders & Blur

- **Card Radii:** `22px` (`term-dark`, `s6-tool-card`), `26px` (`s11-card`), `28px` (`s10-term`), `36px` (`s3-card`), `14px` (Apple-In inset panel), `999px` (pills/CTAs) (`lanch-test-1/render/template.html:L195-L558`, `apple in/src/timeline.js:L24`).
- **Elevation Shadows:**
  - Soft Card: `0 18px 46px rgba(0, 0, 0, 0.05)` (`lanch-test-1/render/template.html:L542`)
  - Hero Card: `0 28px 80px rgba(0, 0, 0, 0.07), 0 2px 10px rgba(0, 0, 0, 0.04)` (`lanch-test-1/render/template.html:L196`)
  - Dark Terminal: `0 28px 65px rgba(0, 0, 0, 0.25)` (`lanch-test-1/render/template.html:L373`)
  - Accent CTA / Orb: `0 18px 42px var(--accent-glow)` (`lanch-test-1/render/template.html:L559`)
- **Borders:** `1px solid rgba(0, 0, 0, 0.06)` or `1.5px solid #E5E1D8` (warm), `1px solid #ededed` (hub).
- **Blur & DoF:**
  - `3d-view-any-site`: 16-tap Vogel-disk DoF shader (`uMaxBlur: 6.5 → 0.0 → 1.4`) (`scene.js:L178, L442-L502`).
  - `lyrics-01`: 5-tap frosted glass blur (`blurR = (0.0010 + 0.0045 * wetMask) * u_grunge`) (`lyrics-01/src/renderer.js:L64-L70`).
  - Motion Blur: `3×` subframe temporal average via FFmpeg `tmix=frames=3:weights='1 1 1'` (`lanch-test-1/src/render-video.mjs:L162`).

---

## 5. On-Brand vs. Off-Brand Rules (12 Explicit Rules)

1. **ON-BRAND:** Warm paper radial canvas (`#F9F7F2 → #E6E1D6`) with `#111111` ink and a single `#F2381A` accent. **OFF-BRAND:** Generic dark-purple SaaS gradients (`#1e1b4b → #7c3aed`) with neon cyan/pink everywhere.
2. **ON-BRAND:** One primary typeface (`Google Sans` or `Geist`) paired with `JetBrains Mono` for code/terminal or `Instrument Serif` italic for a single closing tagline. **OFF-BRAND:** Mixing 3+ decorative display fonts in one video.
3. **ON-BRAND:** `70%+` negative space around focal headlines and UI cards. **OFF-BRAND:** Cramming sidebars, badges, and floating widgets into every corner.
4. **ON-BRAND:** Rebuilt vector UI cards (`border-radius: 22–36px`, `1.5px solid #E5E1D8`) or clean rounded screen-recording frames with soft drop shadows. **OFF-BRAND:** Raw, unframed, jagged-edge browser screenshots with OS taskbars visible.
5. **ON-BRAND:** Through-line accent object (e.g., `red-orb` or brand icon) that transforms across beats. **OFF-BRAND:** Unrelated decorative icons or random confetti/sparkles on every scene.
6. **ON-BRAND:** Snappy spring (`stiffness: 240–300, damping: 19–23`) and `easeOutExpo` (`0.20–0.36s`) entrances. **OFF-BRAND:** Linear fades, sluggish `1.2s` eases, or rubbery `bounce.out` overshoots.
7. **ON-BRAND:** Continuous subtle camera push (`scale 1.0 → 1.04`) during every scene. **OFF-BRAND:** Dead-static frames held for `> 0.5s` with zero motion.
8. **ON-BRAND:** Word-by-word or line-by-line staggered reveals (`0.04–0.22s` step) where outgoing text exits before incoming text enters. **OFF-BRAND:** Crossfading two overlapping paragraphs on top of each other.
9. **ON-BRAND:** Deterministic `window.seek(t)` math + `tmix` subframe motion blur. **OFF-BRAND:** CSS `@keyframes`, `setTimeout`, or `Math.random()` without a seed.
10. **ON-BRAND:** Tabular numerals (`font-variant-numeric: tabular-nums`) on all counters and odometers. **OFF-BRAND:** Proportional-width numbers jittering horizontally during count-ups.
11. **ON-BRAND:** Cursor interactions with `easeOutExpo` travel and physical click press (`scale: 0.86–0.945`) + ripple. **OFF-BRAND:** Teleporting cursor or instant state changes without user-action cues.
12. **ON-BRAND:** `120 BPM` (`0.5s` beat) rhythmic cuts synced to synthesized kick/hit audio. **OFF-BRAND:** Arbitrary cut timestamps that drift off the music beat.
