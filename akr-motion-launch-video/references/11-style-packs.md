# 11 — Style Packs (11 Audited Visual Families)

Each Style Pack maps directly to `assets/tokens/packs/<name>.json` and `.css` and traces to its source studio in `recration/`.

---

## 1. `showreel`
- **Source:** `recration/lanch-test-1/render/template.html:L14-L48`
- **Mood:** Warm editorial paper, high-contrast ink, snappy 120 BPM SaaS storytelling.
- **Colors:** BG `#F4F1EA` (`radial #F9F7F2 → #E6E1D6`), Surface `#FFFFFF`, Dark `#141210`, Ink `#111111`, Muted `#55524C`, Accent `#F2381A`.
- **Fonts:** `Google Sans` (`500–800`), `JetBrains Mono` (`400–700`).
- **Motion Numbers:** Springs `(230–320, 18–23)`, `easeOutExpo` (`0.20–0.36s`), camera breath `1.0 → 1.04`, `120 BPM` (`0.5s` beat).
- **Allowed Animations:** `HookOrbZoomOut`, `OdometerYearRollback`, `WizardWaveCard`, `DotMatrixMorph`, `VerticalPriceWheel`, `SplitTerminalErrorBridge`, `ScaleDownPivotOrbCollapse`, `ParticleBurstBrandLockup`, `HubAndSpokeWirePulse`, `LiveExecutionTerminalGrid`, `PricingCounterCards`, `EndCardCursorClick`.
- **Best For:** AI/SaaS product launches, problem→solution narratives, developer tools.
- **Worst For:** Moody dark-mode infra teasers or luxury hardware reels.

## 2. `cinematic-3d`
- **Source:** `recration/3d-view-any-site/render/scene.js:L98-L126`, `index.html:L17-L104`
- **Mood:** Studio-white architectural 3D floor with shallow Vogel-disk DoF and calm camera glide.
- **Colors:** BG `#F5F6F8` (`#F9FBFB → #F2F3F6`), Ink `#111114`, Italic Ink `#8B8B92`, Mark `#0E0E10`.
- **Fonts:** `Geist` (`500`), `Instrument Serif` (`400` italic).
- **Motion Numbers:** `56°` pitch glide, logarithmic Y rise (`Math.exp(lerp(...))`), `uMaxBlur: 6.5 → 0.0 → 1.4`, `easeOutCubic` (`0.34s`).
- **Allowed Animations:** `3DPageFlyThrough`, `HeroTitleOverlay`.
- **Best For:** Landing-page fly-throughs, portfolio/brand reveals, architecture/design tools.
- **Worst For:** Fast `0.4s` beat-cut promos or dense terminal CLI demos.

## 3. `kinetic-type`
- **Source:** `recration/typography-01/export-cli.mjs:L28-L29`, `typography-02/config.js:L13-L28`, `side-in-and-out/config.js:L13-L68`, `zoom-animate-in/engine.js:L5-L15`
- **Mood:** High-energy monochrome/neon-lime stomp, rapid directional wipes, oversized zoom-through cuts.
- **Colors:** Light `#E9E9E9` / `#FFFFFF`, Dark `#111111` / `#000000`, Accent `#CFFD00` or `#00F000`.
- **Fonts:** `BebasNeue`, `SixCaps`, `Google Sans` (`700–900`, `textScale: 1.38`).
- **Motion Numbers:** `stomp` `1.26→1.0` (`0.24s`, `power3.out`), `zoom-through` `1.0→4.8–6.4`, wipes `<= 0.36s` (`easeInOutCubic`), `fold` `rotationX: ±82`.
- **Allowed Animations:** `NLineZoomThrough`, `FastCascadeOversizedZoom`, `DirectionalWipeAndFold`, `StompShaderBg`.
- **Best For:** `15s` teasers, bold manifesto openers, social Reels/Shorts hooks.
- **Worst For:** Calm, text-heavy walkthroughs requiring `> 2s` reading time.

## 4. `ribbon`
- **Source:** `recration/ribbon-text/generator.js:L36-L41`, `ribbon-on-num-and-text/renderer.js:L233-L237`
- **Mood:** Playful sculptural curved ribbons and Catmull-Rom weaving over giant numerals.
- **Colors:** BG `#EEECEA`, Ribbon `#2F13AE` / `#8000FF`, Pink `#FC7CDE`, Ink `#111111` / `#FFFFFF`.
- **Fonts:** `Google Sans` (`600–800`).
- **Motion Numbers:** Solo sweep `0.38s` (`power3.out`), convergence `0.56s` (`power3.inOut`), Catmull scroll `95 px/s` (`none`).
- **Allowed Animations:** `CurvedRibbonSweep`, `CatmullRibbonWeave`.
- **Best For:** Milestone announcements (`222`, `100K`), multi-pillar brand taglines, creative tools.
- **Worst For:** Technical B2B security or enterprise compliance demos.

## 5. `apple-panels`
- **Source:** `recration/apple in/src/config.js:L20-L34`, `panels.js:L1-L27`
- **Mood:** Clean modular rounded cards (`14px` radius) inside `#CBCBCB` gutter with blue-gradient `*word*` accents.
- **Colors:** Gutter `#CBCBCB`, Panel `#F6F6F6`, Ink `#1D1D1F`, Gradient `#7AB8FF → #3E72FF → #1145D4`.
- **Fonts:** `Google Sans` (`500`).
- **Motion Numbers:** Panel slide `0.30–0.36s` (`power3.out` / `power3.inOut`), word reveal `0.18s` (`0.16–0.24s` step).
- **Allowed Animations:** `ModularPanelSystem` + `DeviceBrowserFrame` / `MobileFrame` recording clips.
- **Best For:** Hardware, design tools, clean multi-feature product tours.
- **Worst For:** Grungy, dark, or high-chaos promos.

## 6. `aurora-dark`
- **Source:** `recration/typo-03/src/renderer.js:L25-L57`
- **Mood:** Moody dark emerald aurora mesh shader with metallic `#FFFFFF → #8A9A95` typography.
- **Colors:** Base `#091015`, Emerald `#0E6B4E`, Lime `#85F758`, Ink `#FFFFFF`, Muted `#8A9A95`.
- **Fonts:** `Google Sans` (`500–600`), `JetBrains Mono`.
- **Motion Numbers:** Shader `u_time * 0.42`, Gaussian blobs `exp(-dot(d,d)*2.2)`, `easeOutCubic` / `easeInOutCubic`.
- **Allowed Animations:** `Shaders` (`AURORA_FRAG_SRC`), `NLineZoomThrough` (dark), `StompShaderBg` (`fluid2`/`arch1`).
- **Best For:** Dark-mode AI products, developer infra, security, nighttime/atmospheric launches.
- **Worst For:** Bright daytime consumer apps.

## 7. `glass-lyric`
- **Source:** `recration/lyrics-01/src/renderer.js:L13-L76`, `lyrics-02/src/renderer.js:L13-L156`
- **Mood:** Vintage editorial serif (`PlayfairDisplayBlack`), 2D water-droplet glass refraction, film grain, 5-point star iris.
- **Colors:** Deep Maroon `#4C0600`, Teal `#0B3538`, Cream Ink `#F2D29B`, Sage `#8EA889`.
- **Fonts:** `PlayfairDisplayBlack` (`900`), `Google Sans` (`900` outline).
- **Motion Numbers:** Word reveal `0.26s` (`easeOutCubic`, `dy: 12→0`), `12 fps` grain, droplet `u_grunge: 1.0`.
- **Allowed Animations:** `LyricEffects` (`WATER_DROPLET_FRAG_SRC`, `drawStar5`).
- **Best For:** Music/creative/editorial brands, moody quote intros, poetic reveals.
- **Worst For:** Crisp UI screen recordings (refraction shader blurs fine UI text).

## 8. `workspace-ai`
- **Source:** `recration/google-board-vision/src/renderer.js:L104-L586`
- **Mood:** Clean white collaborative canvas with orbiting vector icons, cursor tags, and 4-point sparkle iris.
- **Colors:** BG `#FFFFFF`, Surface `#F8F9FA`, Ink `#202124`, Accent `#4285F4` → `#9C7AF2`.
- **Fonts:** `Google Sans` (`500–700`).
- **Motion Numbers:** Radial icon burst (`r0→r1`, `0.025s` stagger, `easeOutCubic`), sparkle iris `0.25s` (`easeOutBack`).
- **Allowed Animations:** `GoogleBoardOrbitAndIris`.
- **Best For:** Collaborative suites, multi-app AI assistants, productivity workspaces.
- **Worst For:** Single-player CLI tools or dark-only brands.

## 9. `dark-keynote` (Imported from `lemo-opuscar`)
- **Source:** `Prompt-Lib/lemo-opuscar/styles/dark-keynote/demo/engine.js:L7-L13`, `STYLE.md:L16-L34`
- **Mood:** Near-black cool gradient stage, `48px` hairline grid, 2.5D depth, one luminous accent.
- **Colors:** BG `#0A0B0F` (`radial #151822 → #0A0B0F`), Surface `#12151C`, Ink `#E8EAF0`, Muted `#8A90A0`, Accent `#B7F34A`.
- **Fonts:** `Inter` (`500–700`), `JetBrains Mono`.
- **Motion Numbers:** Beat-snapped `0.20–0.30s` entrances (`back.out(1.3)`), `48px` grid, `0px` floaty drift.
- **Allowed Animations:** `DarkKeynoteStage`, `CrashZoomPunch`, `CardFlipReveal`, `BraceExpand`, `BeforeAfterSliderScrub`.
- **Best For:** Developer tools, AI infrastructure, dark-mode SaaS keynotes.
- **Worst For:** Warm editorial or playful consumer brands.

## 10. `swiss-motion` (Imported from `lemo-opuscar`)
- **Source:** `Prompt-Lib/lemo-opuscar/styles/swiss-motion/demo/film.js:L6-L9`, `STYLE.md:L17-L43`
- **Mood:** International Typographic Style: 12-column modular grid (`96px` margin, `24px` gutter), flat paper, knife cuts, 1 signal color.
- **Colors:** BG `#EAE9E5`, Surface `#FFFFFF`, Ink `#111111`, Muted `#77766F`, Accent `#E30613`.
- **Fonts:** `Inter` (`400–800`), `JetBrains Mono`.
- **Motion Numbers:** `cubic-bezier(.7,0,.2,1)` snaps (`0.25s`), zero overshoot/bounce, `122px` columns.
- **Allowed Animations:** `SwissMotionGrid`, `BottomPushStackWipe`, `CountdownArcScatter`, `DirectionalWipeAndFold`.
- **Best For:** Design systems, typography tools, data/analytics products, high-contrast manifestos.
- **Worst For:** Soft rounded consumer apps or organic/glassmorphic aesthetics.

## 11. `blueprint` (Imported from `video-shotcraft` + `lemo-opuscar`)
- **Source:** `Prompt-Lib/video-shotcraft/source/scanline-assemble-flyin.md:L15-L25`, `lemo-opuscar/styles/blueprint`
- **Mood:** Technical engineering blueprint grid (`24px`/`120px`), electric-blue scanlines, corner snap brackets.
- **Colors:** BG `#0A192F`, Surface `#112240`, Ink `#E6F1FF`, Muted `#8892B0`, Accent `#38BDF8`.
- **Fonts:** `Inter` (`500–700`), `JetBrains Mono`.
- **Motion Numbers:** Constant-velocity scanline (`84f`), `14f` overshoot fly-in (`EASE.overshoot`).
- **Allowed Animations:** `ScanlineAssembleFlyin`, `BraceExpand`, `BrandFrameSnap`.
- **Best For:** Page builders, CAD/architecture tools, developer/infra platforms.
- **Worst For:** Lifestyle, food, or music brands.
