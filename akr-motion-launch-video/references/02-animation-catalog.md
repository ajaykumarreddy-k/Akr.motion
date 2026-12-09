# 02 — Complete Animation Catalog (35 Audited Animations + 6 Recording Wrappers)

Every animation in this catalog traces directly to a file and line range in `recration/` or `Prompt-Lib/`. Do not invent animations outside this list. Every component in `assets/components/` accepts `render(t, params, theme)` and resolves tokens via `themeHelper.resolveTheme(theme)`.

---

## Index

1. `3DPageFlyThrough` (`3d-view-any-site/render/scene.js:L421-L567`)
2. `HeroTitleOverlay` (`3d-view-any-site/render/scene.js:L570-L595`)
3. `HookOrbZoomOut` (`lanch-test-1/render/template.html:L1061-L1078`)
4. `OdometerYearRollback` (`lanch-test-1/render/template.html:L1080-L1104`)
5. `WizardWaveCard` (`lanch-test-1/render/template.html:L1106-L1123`)
6. `DotMatrixMorph` (`lanch-test-1/render/template.html:L1125-L1141`)
7. `VerticalPriceWheel` (`lanch-test-1/render/template.html:L1143-L1159`)
8. `SplitTerminalErrorBridge` (`lanch-test-1/render/template.html:L1161-L1189`)
9. `ScaleDownPivotOrbCollapse` (`lanch-test-1/render/template.html:L1191-L1203`)
10. `ParticleBurstBrandLockup` (`lanch-test-1/render/template.html:L1205-L1222`)
11. `HubAndSpokeWirePulse` (`lanch-test-1/render/template.html:L1224-L1243`)
12. `LiveExecutionTerminalGrid` (`lanch-test-1/render/template.html:L1245-L1267`)
13. `PricingCounterCards` (`lanch-test-1/render/template.html:L1269-L1287`)
14. `EndCardCursorClick` (`lanch-test-1/render/template.html:L1289-L1299`)
15. `NLineZoomThrough` (`typography-01/src/generator.js:L9-L123`)
16. `CurvedRibbonSweep` (`ribbon-text/src/generator.js:L1-L145`)
17. `FastCascadeOversizedZoom` (`zoom-animate-in/src/timeline.js:L3-L107`)
18. `ModularPanelSystem` (`apple in/src/timeline.js:L18-L286`, `src/panels.js:L1-L27`)
19. `DirectionalWipeAndFold` (`side-in-and-out/src/timeline.js:L36-L189`)
20. `StompShaderBg` (`typography-02/src/timeline.js:L22-L127`, `src/renderer.js:L1-L129`)
21. `CatmullRibbonWeave` (`ribbon-on-num-and-text/src/renderer.js:L30-L282`)
22. `GoogleBoardOrbitAndIris` (`google-board-vision/src/renderer.js:L104-L586`)
23. `Shaders` (`typo-03/src/renderer.js:L13-L670` — Aurora mesh & ribbon GLSL shaders)
24. `LyricEffects` — WaterDroplet (`lyrics-01/src/renderer.js:L13-L278`)
25. `LyricEffects` — SplitToneStarIris (`lyrics-02/src/renderer.js:L13-L272`)
26. `DarkKeynoteStage` (`Prompt-Lib/lemo-opuscar/styles/dark-keynote/demo/engine.js:L6-L90`)
27. `SwissMotionGrid` (`Prompt-Lib/lemo-opuscar/styles/swiss-motion/demo/film.js:L10-L52`)
28. `ScanlineAssembleFlyin` (`Prompt-Lib/video-shotcraft/source/scanline-assemble-flyin.md:L14-L39`)
29. `BeforeAfterSliderScrub` (`Prompt-Lib/video-shotcraft/source/before-after-slider-scrub.md:L18-L35`)
30. `BraceExpand` (`Prompt-Lib/video-shotcraft/source/brace-expand.md`)
31. `BrandFrameSnap` (`Prompt-Lib/video-shotcraft/source/brand-frame-snap.md`)
32. `BottomPushStackWipe` (`Prompt-Lib/video-shotcraft/source/bottom-push-stack-wipe.md`)
33. `CrashZoomPunch` (`Prompt-Lib/video-shotcraft/source/crash-zoom-punch.md`)
34. `CardFlipReveal` (`Prompt-Lib/video-shotcraft/source/card-flip-reveal.md`)
35. `CountdownArcScatter` (`Prompt-Lib/video-shotcraft/source/countdown-arc-scatter.md:L16-L44`)

---

## 1. `3DPageFlyThrough`
- **Source:** `recration/3d-view-any-site/render/scene.js:L421-L567`
- **Purpose:** Cinematic 3D WebGL2 fly-through over a captured website slab with lifted chips/cards, 16-tap Vogel-disk DoF, overhead rise, and floating Hero card dive.
  - **Use when:** Showcasing a full landing page or web app architecture.
  - **Do NOT use when:** Recording is a tight mobile UI flow or terminal-only CLI demo.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `duration` | `number` | `14.5` | `8.0–25.0` | Total timeline seconds (scaled via `s = D / 14.5`) |
  | `pitchDeg` | `number` | `56.0` | `35–65` | Camera pitch angle during forward flight |
  | `uMaxBlur` | `number` | `6.5` | `0.0–10.0` | Vogel-disk DoF bokeh radius in pixels |
  | `pageW` / `pageH` | `number` | `14.4` / `100` | `manifest * 0.01` | World-space page slab dimensions |
- **Timing:** Default `14.5s` (Flight `0–7.75s`, Rise `7.75–9.25s`, Hold `9.25–9.47s`, Dive `9.47–9.97s`, Creep `9.97–14.5s`). Easing: `easeInOutCubic` (camY), `smootherstep` (rise/dive), `smoothstep` (chip/card lift).
- **Visual Description:** Camera glides at `56°` pitch (`y: 6.8→8.0`) over textured page strips while chips tilt `0°→24°` (`y: +0.25`) and cards lift `+0.16`. Camera rises logarithmically (`Math.exp(lerp(log(8), log(overheadY), u))`) to `0°` overhead, then dives to `y: 30.0→29.4` onto a `38px`-rounded floating Hero card (`scale: 1.0→1.02`).
- **Combines / Conflicts:** Combines with `HeroTitleOverlay`. Conflicts with 2D `DirectionalWipeAndFold`.
- **Minimal Usage Snippet:**
  ```js
  window.seek(t); // drives camera, DoF uniforms, chip/card lift, and heroCardGroup
  ```
- **Edge Cases:** Short pages (`pageH < 20`) clamp `startZ = min(5.0, pageH * 0.25)`. Vertical 9:16 requires narrowing `camera.fov` or increasing `overheadY`.

---

## 2. `HeroTitleOverlay`
- **Source:** `recration/3d-view-any-site/render/scene.js:L570-L595`, `render/index.html:L40-L104`
- **Purpose:** Closing editorial title lockup with brand pill, two uppercase `Geist` statement lines, and an `Instrument Serif` italic tagline.
  - **Use when:** Closing a 3D fly-through or clean studio-white product demo.
  - **Do NOT use when:** Over busy/high-contrast video without a light studio floor.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `brand` | `string` | `'PORTFOLIO'` | `1–24 chars` | Pill uppercase text + auto-initials mark |
  | `line1` | `string` | `'BUILT IN SILENCE.'` | `1–5 words` | First `72px` Geist statement line |
  | `line2` | `string` | `'DESIGNED TO RESONATE.'` | `1–5 words` | Second `72px` Geist statement line |
  | `italic` | `string` | `'Engineering intelligence...'` | `1–8 words` | `80px` Instrument Serif italic line |
- **Timing:** Starts at `tDiveEnd` (`9.97s`), pill `0.35s`, word stagger `min(0.22, 1.4 / words.length)`, word dur `0.34s`, italic `0.65s`. Easing: `easeOutCubic`.
- **Visual Description:** Overlay fades `0→1` over `0.25s`. Pill slides `translateY(12px→0)`. Each `.statement-word` animates `opacity: 0→1`, `translateY(18px→0)`. Italic line follows `translateY(16px→0)`.
- **Combines / Conflicts:** Combines with `3DPageFlyThrough`. Conflicts with dark backgrounds unless ink colors are inverted.
- **Minimal Usage Snippet:**
  ```js
  const p = easeOutCubic((t - (wordStart + idx * step)) / (0.34 * s));
  w.style.opacity = String(p);
  w.style.transform = `translateY(${(1 - p) * 18}px)`;
  ```
- **Edge Cases:** Long lines wrap via `flex-wrap: wrap; max-width: 1320px`. At 9:16, scale `font-size` from `72px` down to `42px`.

---

## 3. `HookOrbZoomOut`
- **Source:** `recration/lanch-test-1/render/template.html:L1061-L1078`
- **Purpose:** Signature `akr.motion` 4-second opener: through-line accent orb pops with expanding ring, wipes in a 2-word hook, then match-cuts to a `440px` hero word and zooms/pans out.
  - **Use when:** Opening any SaaS/AI launch video (`0.00–4.00s` hook).
  - **Do NOT use when:** Opening directly on full-bleed UI without a conceptual hook.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `hookIntro` | `string` | `"Let's talk"` | `1–3 words` | Lead-in `36px` phrase |
  | `hookAccent` | `string` | `'email.'` | `1 word` | Accent-colored hook word |
  | `hookHero` | `string` | `'Email'` | `1 word` | Giant `440px` (`>8 chars: 280px`) hero word |
- **Timing:** `4.00s` total (`0–1.5s` intro, `1.5–4.0s` hero zoom). Springs: `(280, 20)`, `(240, 22)`, `(300, 19)`. Easing: `easeOutExpo` (ring + clip-path), `easeInOutCubic` (pan/zoom).
- **Visual Description:** `24px` `.red-orb` springs `scale(0→1)` as `120px` ring expands `scale(0.2→1.35)` and fades `1→0`. Text wipes via `clipPath: inset(0 (1-p)*100% 0 0)`. At `1.5s`, `440px` hero word snaps in (`scale 1.22→1.0`) and pans `translate(0→-340px, 0→-18px)` while zooming `scale(1.0→1.72)`.
- **Combines / Conflicts:** Combines with `OdometerYearRollback` or a screen-recording zoom-in. Conflicts with slow fade-ins.
- **Minimal Usage Snippet:**
  ```js
  $('s1-talk-text').style.clipPath = `inset(0 ${(1 - easeOutExpo(clamp((t - 0.18) / 0.45))) * 100}% 0 0)`;
  ```
- **Edge Cases:** `hookHero.length > 8` auto-drops font size to `280px` (`L967`). In 9:16, reduce `440px` to `180px` and pan X to `-140px`.

---

## 4. `OdometerYearRollback`
- **Source:** `recration/lanch-test-1/render/template.html:L1080-L1104`
- **Purpose:** Giant `260px` tabular-numeral year odometer rolling backward (e.g. `2026 → 2014`) over a subtle `4.5%` opacity background marquee.
  - **Use when:** Establishing "status quo / legacy problem" in seconds `3–7`.
  - **Do NOT use when:** You have no numerical/year contrast.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `s2Caption` | `string` | `"Email marketing tools..."` | `3–10 words` | Bracketed `[ ... ]` caption + BG marquee |
  | `s2FromYear` | `number` | `2026` | `1900–2100` | Starting year |
  | `s2ToYear` | `number` | `2014` | `1900–2100` | Target year |
- **Timing:** `2.75s` (`4.00–6.75s`). Roll starts at `dt=0.3s` over `1.65s` with `easeOutExpo`. Accent orb pops at `dt=1.75s` (`spring(dt-1.75, 300, 20)`).
- **Visual Description:** Tens and ones digits translate vertically (`translate3d(0, ±260px, 0)`) inside `overflow: hidden` slots while stage scales `1.0→1.04`.
- **Combines / Conflicts:** Combines with `WizardWaveCard`. Conflicts with non-tabular fonts.
- **Minimal Usage Snippet:**
  ```js
  odo3A.style.transform = `translate3d(0, ${-onesFrac * 260}px, 0)`;
  odo3B.style.transform = `translate3d(0, ${(1 - onesFrac) * 260}px, 0)`;
  ```
- **Edge Cases:** Prefix assumes same century (`Math.floor(toY / 100)`). For 9:16, scale `#s2-year-row` to `150px`.

---

## 5. `WizardWaveCard`
- **Source:** `recration/lanch-test-1/render/template.html:L1106-L1123`
- **Purpose:** Clean `1420×580` white card with an 18-dot sine wave, progress bar (`20%→99%`), spinning loader, and step pills (`Pending → Done`).
  - **Use when:** Illustrating multi-step legacy friction or onboarding progress.
  - **Do NOT use when:** Showing actual live screen recording (use `DeviceBrowserFrame` instead).
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `s3Title` | `string` | `'Import contacts'` | `2–4 words` | `58px` card heading |
  | `s3StepLabel` | `string` | `'Step 3 of 7'` | `string` | Progress label |
  | `s3Step1..4` | `string` | `'Upload your CSV'` etc. | `2–4 words` | Checklist rows |
- **Timing:** `3.25s`. Card spring `(240, 23)`, progress `easeOutExpo` over `1.4s`, pills flip at `0.7s` and `1.15s`.
- **Visual Description:** Card scales `0.92→1.0`. 18 SVG dots oscillate (`cy = 60 + sin(i*0.68 - dt*4.2)*32`). Progress bar fills `20%→99%`.
- **Combines / Conflicts:** Combines with `OdometerYearRollback` & `DotMatrixMorph`.
- **Minimal Usage Snippet:**
  ```js
  const y = 60 + Math.sin(i * 0.68 - dt * 4.2) * 32;
  c.setAttribute('cy', y.toFixed(1));
  ```
- **Edge Cases:** On 9:16, stack `#s3-body` to 1 column and reduce card width to `940px`.

---

## 6. `DotMatrixMorph`
- **Source:** `recration/lanch-test-1/render/template.html:L1125-L1141`
- **Purpose:** 13×28 SVG dot matrix with center text cutout that unfolds radially, hollows out `80%` of dots, then turns them accent-colored.
  - **Use when:** Visualizing scale, waste, or audience segmentation (`80%`, `10,000+ users`).
  - **Do NOT use when:** Text inside center box exceeds 2 lines (`780×140px`).
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `s4Line1` | `string` | `'Thousands of contacts...'` | `4–8 words` | Initial center text (`0–2s`) |
  | `s4Line2Accent` | `string` | `'80%'` | `1–4 chars` | Highlighted stat (`2–3.5s`) |
  | `s4Line3Accent` | `string` | `'every single one.'` | `1–4 words` | Final accent phrase (`3.5–5s`) |
- **Timing:** `5.00s` (unfold `0–0.9s`, hollow sweep `2.0s+`, accent sweep `3.5s+`). Easing: `easeOutExpo`.
- **Visual Description:** Dots unfold radially (`r: 0→14.5`) using deterministic hash `(sin(r*127.1 + c*311.7)*43758.5453) % 1 < 0.20` for openers; non-openers morph to `stroke: #8E8A82` then `fill: var(--accent)`.
- **Combines / Conflicts:** Combines with `VerticalPriceWheel`.
- **Minimal Usage Snippet:**
  ```js
  const unfold = easeOutExpo(clamp((dt - d.dist * 0.55) / 0.35));
  d.el.setAttribute('r', Math.max(0, 14.5 * unfold).toFixed(2));
  ```
- **Edge Cases:** Deterministic hash guarantees identical dot pattern per frame.

---

## 7. `VerticalPriceWheel`
- **Source:** `recration/lanch-test-1/render/template.html:L1143-L1159`
- **Purpose:** `164px` vertical scrolling price/metric wheel (`-$49/mo → -$612/mo`) with distance-based opacity falloff and final ring pulse.
  - **Use when:** Showing escalating cost, time saved, or tier progression.
  - **Do NOT use when:** List has `< 3` or `> 8` items.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `s5Prices` | `string` | `'49, 89, 149, 228, 328, 612'` | CSV ints | Wheel items |
  | `s5Left1` / `s5Left2` | `string` | `'Calculating...'` / `'Your list grew...'` | `3–7 words` | Left-side caption |
- **Timing:** `3.00s`. Scroll over `2.2s` (`easeInOutCubic`), ring pulse at `dt=2.2s` (`easeOutExpo`).
- **Visual Description:** Items offset by `dy = (i - scrollIdx) * 175`, opacity `clamp(1 - dist * 0.42, 0.08, 1)`, final item turns `var(--accent)`.
- **Combines / Conflicts:** Combines with `DotMatrixMorph`.
- **Minimal Usage Snippet:**
  ```js
  el.style.transform = `translateY(${((i - scrollIdx) * 175).toFixed(1)}px)`;
  el.style.opacity = String(clamp(1 - dist * 0.42, 0.08, 1));
  ```
- **Edge Cases:** Stack `#s5-left` above `#s5-wheel` on 9:16 portrait.

---

## 8. `SplitTerminalErrorBridge`
- **Source:** `recration/lanch-test-1/render/template.html:L1161-L1189`
- **Purpose:** Dark terminal (`#141210`) typing a command, sending an accent packet across a dashed SVG wire to a legacy UI card, blocked by a spring-popping Error X badge.
  - **Use when:** Contrasting modern AI/CLI workflow against legacy tool friction.
  - **Do NOT use when:** Both sides are live video recordings.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `s6Cmd` | `string` | `'send the launch email...'` | `20–50 chars` | Typewriter command |
  | `s6OldTool` | `string` | `'Email tool v6.2'` | `string` | Legacy card header |
  | `s6ErrTitle` | `string` | `'Error: no API access.'` | `string` | Accent error line |
- **Timing:** `6.50s` (type `0.3–1.5s`, packet `2.3–3.5s`, error X at `3.8s` via `spring(dt-3.8, 320, 18)`).
- **Visual Description:** Terminal scales `0.92→1.0` and shifts left `-430→-490px` as legacy card enters; packet travels `cx: 20→160`, then X badge + ring pop.
- **Combines / Conflicts:** Combines with `ScaleDownPivotOrbCollapse`.
- **Minimal Usage Snippet:**
  ```js
  $('s6-cmd').textContent = cmd.slice(0, Math.floor(clamp((dt - 0.3) / 1.2) * cmd.length));
  ```
- **Edge Cases:** Stack vertically on 9:16 or 1:1.

---

## 9. `ScaleDownPivotOrbCollapse`
- **Source:** `recration/lanch-test-1/render/template.html:L1191-L1203`
- **Purpose:** Giant `310px` pivot word (`well..`) shrinks to `74px` (`easeInOutCubic`), reveals `now it can.`, then the accent dot scales up (`1→3.2`, `easeInExpo`) to wipe into the brand reveal.
  - **Use when:** Transitioning from Problem to Solution in any launch video.
  - **Do NOT use when:** Followed by a hard cut instead of a brand reveal.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `s7Word1` / `s7Word2` / `s7Word3` | `string` | `'well..'` / `'now'` / `'it can.'` | `1–2 words` | Pivot phrase |
- **Timing:** `3.50s` (pullback `1.3–2.1s`, collapse `3.0–3.5s`).
- **Visual Description:** `fontSize: lerp(310, 74, pullP)`, dot shrinks `52px→16px`, then scales `1→3.2` as text fades `1→0`.
- **Combines / Conflicts:** Combines directly with `ParticleBurstBrandLockup`.
- **Minimal Usage Snippet:**
  ```js
  $('s7-text').style.fontSize = `${lerp(310, 74, pullP)}px`;
  ```
- **Edge Cases:** Clamp starting `fontSize` to `160px` on 9:16.

---

## 10. `ParticleBurstBrandLockup`
- **Source:** `recration/lanch-test-1/render/template.html:L1205-L1222`
- **Purpose:** 24 radial SVG particles + expanding ring burst behind a spring-popping app icon, followed by a `clipPath` wordmark wipe and tagline slide-up.
  - **Use when:** Introducing the product name & logo at the narrative turn.
  - **Do NOT use when:** `Testwebsite01.md` "no particle bursts" rule is strictly enforced (disable `#s8-burst` if desired).
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `logoLetter` | `string` | `'L'` | `1–2 chars` | `154×154` rounded-26% icon |
  | `brandName` | `string` | `'Lumail'` | `1–18 chars` | `152px` wordmark |
  | `s8Tagline` | `string` | `'Email marketing...'` | `4–10 words` | `40px` tagline |
- **Timing:** `2.80s` (burst `0–0.9s`, icon `spring(dt, 260, 20)`, wordmark `0.55–1.10s`, tagline `1.10–1.55s`).
- **Visual Description:** Wordmark reveals via `clipPath: inset(0 (1-wmP)*100% 0 0)` + `translate3d(-24px→0, 0, 0)`.
- **Combines / Conflicts:** Combines with `ScaleDownPivotOrbCollapse` and `HubAndSpokeWirePulse`.
- **Minimal Usage Snippet:**
  ```js
  $('s8-wordmark').style.clipPath = `inset(0 ${(1 - wmP) * 100}% 0 0)`;
  ```
- **Edge Cases:** Reduce `#s8-wordmark` to `84px` on 9:16.

---

## 11. `HubAndSpokeWirePulse`
- **Source:** `recration/lanch-test-1/render/template.html:L1224-L1243`
- **Purpose:** Center app icon connected via 4 cubic-Bezier SVG wires to ecosystem pills (`Claude Code`, `Codex`, `ChatGPT`, `Cursor`), with `strokeDashoffset` draw-in, traveling accent dots (`getPointAtLength`), and a live integration counter pill.
  - **Use when:** Showing integrations, MCP/API ecosystem, or multi-platform support.
  - **Do NOT use when:** Product has `< 2` integrations.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `s9Nodes` | `string[]` | `['Claude Code','Codex','ChatGPT','Cursor']` | 4 labels | Corner pills |
  | `s9ToolsCount` | `number` | `126` | `1–9999` | Counter target |
- **Timing:** `4.00s` (wires `0.2–0.7s` staggered `0.12s`, nodes `0.25s` staggered `0.14s`, counter `1.7–2.8s`).
- **Visual Description:** Wires draw via `strokeDashoffset: len*(1-wp)`, then `6px` accent dots loop along paths at `0.9` cycles/sec.
- **Combines / Conflicts:** Combines with `ParticleBurstBrandLockup`.
- **Minimal Usage Snippet:**
  ```js
  const pt = wire.getPointAtLength(len * ((dt * 0.9 + i * 0.25) % 1));
  pulse.setAttribute('cx', pt.x); pulse.setAttribute('cy', pt.y);
  ```
- **Edge Cases:** On 9:16, compress `s9-n1..4` X positions toward center (`±220px`).

---

## 12. `LiveExecutionTerminalGrid`
- **Source:** `recration/lanch-test-1/render/template.html:L1245-L1267`
- **Purpose:** Left white terminal card typing a prompt and streaming 3 tool-call logs + completion line, paired with a right-side 10×10 SVG dot grid that highlights matching nodes with rings and pops a workflow badge.
  - **Use when:** Demonstrating real-time execution, filtering, or agentic automation.
  - **Do NOT use when:** A live screen recording already shows the exact UI clearly.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `s10Cmd` | `string` | `'who clicked pricing...'` | `15–55 chars` | Prompt text |
  | `s10Log1..3Cmd` | `string` | `'query_subscribers'` etc. | `string` | Tool call logs |
  | `s10WorkflowPill` | `string` | `'Workflow: Objections'` | `string` | Completion pill |
- **Timing:** `4.00s` (type `0.3–1.15s`, logs at `1.35s, 2.0s, 2.65s, 3.25s`, workflow pill `spring(dt-2.7, 280, 20)`).
- **Visual Description:** 10×10 dots unfold diagonally (`(r + (9-c))/18 * 0.4`), hot dots (`34%`) turn `var(--accent)` at `1.4s`, gain rings at `2.1s`, and resolve at `2.8s`.
- **Combines / Conflicts:** Combines with `PricingCounterCards`.
- **Minimal Usage Snippet:**
  ```js
  const unfold = easeOutExpo(clamp((dt - ((d.r + (9 - d.c)) / 18) * 0.4) / 0.35));
  ```
- **Edge Cases:** Stack terminal above grid on 9:16.

---

## 13. `PricingCounterCards`
- **Source:** `recration/lanch-test-1/render/template.html:L1269-L1287`
- **Purpose:** Two-line headline (`Pay for emails you send. / Never for contacts you store.`) + two side-by-side white metric cards with an `easeOutExpo` `0 → 250,000` counter.
  - **Use when:** Landing a value proposition, ROI metric, or pricing advantage.
  - **Do NOT use when:** Metric is non-numeric and better shown in UI.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `s11Line1` / `s11Line2` | `string` | `'Pay for emails...'` | `3–7 words` | `88px` headline |
  | `s11Card1Value` | `number \| string` | `250000` | int or string | Animated counter or static text |
  | `s11Card2Value` | `string` | `'$0'` | string | Accent metric |
- **Timing:** `3.70s` (cards `spring(dt-0.85, 250, 21)`, counter `easeOutExpo` `1.15–2.85s`).
- **Visual Description:** Line 2 slides `translateY(24px→0)`, cards spring in, counter rolls up with `toLocaleString('en-US')`.
- **Combines / Conflicts:** Combines with `EndCardCursorClick`.
- **Minimal Usage Snippet:**
  ```js
  $('s11-count').textContent = Math.round(lerp(0, numVal, easeOutExpo(clamp((dt - 1.15) / 1.7)))).toLocaleString('en-US');
  ```
- **Edge Cases:** Non-numeric `s11Card1Value` automatically falls back to opacity fade (`L1283-L1284`).

---

## 14. `EndCardCursorClick`
- **Source:** `recration/lanch-test-1/render/template.html:L1289-L1299`
- **Purpose:** Final CTA lockup: spring-popping brand icon + wordmark, gradient CTA pill (`Start free at domain`), subtext, and a vector cursor that glides onto the button and depresses it.
  - **Use when:** Closing every launch video.
  - **Do NOT use when:** You are using `HeroTitleOverlay` (3D style) instead.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `brandName` | `string` | `'Lumail'` | `1–18 chars` | `132px` brand title |
  | `s12Cta` | `string` | `'Start free at lumail.io'` | `2–6 words` | Gradient pill CTA |
  | `s12Sub` | `string` | `'3,000 emails/month free...'` | `3–8 words` | Sub-caption |
- **Timing:** `2.50s` (logo `0s`, CTA `0.35s`, cursor `0.65–1.30s`, click `1.30–1.64s`, sub `1.45s`).
- **Visual Description:** Cursor travels `(1240,890)→(1075,650)` via `easeOutExpo`, scales `1→0.86` while CTA scales `1→0.945`.
- **Combines / Conflicts:** Combines with any preceding scene.
- **Minimal Usage Snippet:**
  ```js
  const clickDown = clamp((dt - 1.3) / 0.12) * (1 - clamp((dt - 1.48) / 0.16));
  $('s12-btn').style.transform = `scale(${(spring(dt - 0.35, 260, 21) * (1 - clickDown * 0.055)).toFixed(4)})`;
  ```
- **Edge Cases:** Adjust cursor target `(1075, 650)` if CTA position changes on 9:16.

---

## 15. `NLineZoomThrough`
- **Source:** `recration/typography-01/src/generator.js:L9-L123`, `src/timeline.js:L1-L64`
- **Purpose:** WebGL2 3× supersampled kinetic typography that zooms OUT from line N's first word, pops remaining words (`back.out`), and zooms THROUGH the last word (`scale: 4.8`) into line N+1.
  - **Use when:** High-energy 5–10s kinetic statement openers or feature lists.
  - **Do NOT use when:** Lines exceed 6 words (auto-splits, which may break phrasing).
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `text` | `string` | 3 lines | `1–N` lines | Newline-separated phrases (`*word*` focal) |
  | `inkColor` / `bgColor` | `hex` | `#000000` / `#FFFFFF` | hex | Foreground & clear color |
- **Timing:** `7.433s` for ≤3 lines, `n * 2.477s` for `n > 3`. Easing: `power3.out`, `power2.out`, `power3.in`, `back.out(1.2/1.4/1.6)`.
- **Visual Description:** Camera starts at `scale: 3.8` on first word, pulls back to `1.0` (`0.34 * segDur`), reveals words with `back.out`, then dives to `scale: 4.8` on last word.
- **Combines / Conflicts:** Supports `transparent: true` over video/image BGs.
- **Minimal Usage Snippet:**
  ```js
  await engine.compile('Ship faster\nNever miss a beat\nBuild with Akr', 1920, 1080, { inkColor: '#111111', bgColor: '#F4F1EA' });
  ```
- **Edge Cases:** `computeLayout()` (`layout.js:L16-L69`) auto-scales font down (`min 28px`) to fit `86%` safe width and limits portrait 9:16 to `4` words per group.

---

## 16. `CurvedRibbonSweep`
- **Source:** `recration/ribbon-text/src/generator.js:L1-L145`, `src/renderer.js:L40-L75`
- **Purpose:** Parabolic GLSL-curved colored ribbons (`u_ribbonCurve * 4.0 * x^2`) that sweep across screen solo, converge into a multi-color horizontal strip, collapse, and reveal closing hero text.
  - **Use when:** Punchy 5s brand manifesto or multi-pillar feature reveal.
  - **Do NOT use when:** Phrases are `> 2` words per ribbon.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `mainRow.items` | `array` | 4–5 words | `1–8` | Ribbon text + color + auto-contrast ink |
  | `closingHero` | `array` | 1–2 words | `0–2` | Closing reveal words |
- **Timing:** `~5.10s` (`soloEnd: 2.48s` for ≤4, `conv: 0.56s`, `collapse: 0.36s`, `hero: 1.38s`). Easing: `power3.out`, `power3.inOut`, `power3.in`, `back.out(1.25)`.
- **Visual Description:** Solo ribbons sweep diagonally (`scale: 3.5→3.2`, `rot: ±0.18→0.02`, `curve: ±190`), flatten (`curve: 0`, `scale: 1.0`) into a row, collapse (`scale: 0.14`), then pop closing hero.
- **Combines / Conflicts:** Supports `transparent: true` over blurred/dimmed recordings.
- **Minimal Usage Snippet:**
  ```js
  local.y += u_ribbonCurve * (4.0 * a_pos.x * a_pos.x) * u_wordScale;
  ```
- **Edge Cases:** Auto-contrast ink selects `#FFFFFF` or `#000000` per ribbon luminance.

---

## 17. `FastCascadeOversizedZoom`
- **Source:** `recration/zoom-animate-in/src/timeline.js:L3-L107`
- **Purpose:** 6-phase Apple-style kinetic sequence: word pop → 6-layer `#00F000` cascade → typewriter → N oversized zoom-past words (`scale: 6.4`) → drop-in reveal → black end card.
  - **Use when:** Ultra-fast 5s teaser hook or bold 1-sentence pitch.
  - **Do NOT use when:** You need calm, editorial pacing.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `thinkWord` / `fastWord` | `string` | `'Think'` / `'FAST'` | `1 word` | Phase 1 & 2 words |
  | `fastColor` | `hex` | `'#00F000'` | hex | 6-layer cascade fill |
  | `typeWord` | `string` | `"Can't"` | `1 word` | Phase 3 typewriter |
  | `zoomWords` | `string[]` | `['find', 'your']` | `1–6 words` | Phase 4 oversized zoom words |
  | `revealWord` / `endText` | `string` | `'iPhone?'` / `'(it happens)'` | `1–3 words` | Phase 5 & 6 |
- **Timing:** `4.767s + max(0, zoomWords.length - 2) * 0.52s`. Easing: `power3.out`, `power2.in`, `power1.inOut`.
- **Visual Description:** 6 stacked boxes fan out (`stepX: -34, stepY: -26`) and collapse reverse-order (`1.08–1.56s`), then `typeWord` types and zooms to `scale: 5.2`.
- **Combines / Conflicts:** Best standalone as an opener; end card switches `bg` to `#000000`.
- **Minimal Usage Snippet:**
  ```js
  tl.to(zw, { x: -820 * S, y: 185 * S, scale: 6.2, duration: 0.20, ease: 'power3.out' }, cursorT + 0.50);
  ```
- **Edge Cases:** Scales all coordinates by `S = min(width / 1920, height / 1080)`.

---

## 18. `ModularPanelSystem`
- **Source:** `recration/apple in/src/timeline.js:L18-L286`, `src/panels.js:L1-L27`
- **Purpose:** `#F6F6F6` `14px`-rounded inset panels over a `#CBCBCB` gutter, sliding along X/Y (`power3.out` / `power3.inOut`) with `*word*` blue-gradient accents and dual WebGL2 hardware clip layers.
  - **Use when:** Clean Apple-style product showcase alternating copy cards and screen/hardware clips.
  - **Do NOT use when:** Dark-mode-only aesthetic is required.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `panelBg` / `gutterBg` | `hex` | `'#F6F6F6'` / `'#CBCBCB'` | hex | Panel & outer gutter |
  | `accentStart/Mid/End` | `hex` | `'#7AB8FF'` / `'#3E72FF'` / `'#1145D4'` | hex | `*word*` gradient |
  | `texts` | `object` | MacBook Air M3 copy | strings | Supports `*accent*` syntax |
- **Timing:** `53.25s` full preset (panel slides `0.30–0.36s`, word reveals `0.18s` at `0.16–0.24s` step, counter `0.55s` `power2.inOut`).
- **Visual Description:** Inset panels (`728×406` inside `736×414` stage) slide in from `x: 736→4` or `y: 414→4` while outgoing clips slide out `-732px`.
- **Combines / Conflicts:** Combines directly with screen-recording clips via `driveClip(start, end, clipName, layer, rectFn)`.
- **Minimal Usage Snippet:**
  ```js
  const { wrap, spans } = buildPhrase(parseAccentPhrase('Apps run *lightning* *fast*'), { fontSize: 44, weight: 500 });
  ```
- **Edge Cases:** When `bgType !== 'none'`, `cardBg` automatically becomes `rgba(246, 246, 246, 0.88)`.

---

## 19. `DirectionalWipeAndFold`
- **Source:** `recration/side-in-and-out/src/timeline.js:L36-L189`
- **Purpose:** High-contrast 16:9 beat engine supporting 5 transitions: `rtl` (WebGL2 wipe + `clipPath`), `ltr`, `top-down`, `word-reveal` (skewed char stagger), and `fold` (3D `rotationX: ±82`).
  - **Use when:** Fast-paced `0.4–1.0s` beat-driven promo cuts between B&W/neon-lime statements.
  - **Do NOT use when:** Long sentences (`> 5 words`) are needed.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `transition` | `enum` | `'fold'` | `rtl \| ltr \| top-down \| word-reveal \| fold` | Beat transition mode |
  | `bgColor` / `fontColor` | `hex` | `'#000000'` / `'#CFFD00'` | hex | Per-beat palette |
  | `fontFamily` | `enum` | `'BebasNeue'` | `BebasNeue \| SixCaps \| InterDisplay \| GoogleSans` | Typography |
- **Timing:** `0.62–1.04s` per beat, `transDur = min(0.36, dur * 0.48)`. Easing: `easeInOutCubic` (wipes), `power3.out` / `power3.inOut` / `power2.in`.
- **Visual Description:** `rtl`/`ltr`/`top-down` synchronize a WebGL2 solid wipe rect with CSS `clipPath: inset(...)` on alternating `layerA`/`layerB` divs.
- **Combines / Conflicts:** Conflicts with soft editorial fades.
- **Minimal Usage Snippet:**
  ```js
  seg.targetLayer.style.clipPath = `inset(0px 0px 0px ${wx.toFixed(2)}px)`;
  glBg.render({ bg: seg.prevBg, wipeCol: seg.bg, wipeRect: [wx, 0, W - wx, H] });
  ```
- **Edge Cases:** `GoogleSans` / `InterDisplay` automatically drop `mainSize` from `124px` to `92px` (`L16`).

---

## 20. `StompShaderBg`
- **Source:** `recration/typography-02/src/timeline.js:L22-L127`, `src/renderer.js:L1-L129`
- **Shader Uniforms & Theme Defaults:** `u_mode` (`0=solid`, `1..4=fixed-palette fluid`, `5..6=fixed-palette arch`), `u_solid` (`vec3`, defaults to `theme.bg` -> `[0.91, 0.91, 0.91]`), `u_time` (`float`, seconds). Modes `1..6` are `FIXED_PALETTE_MODES` (`[1,2,3,4,5,6]`).
- **Purpose:** 4 kinetic text modes (`stomp`, `words`, `spotlight`, `pan`) composited over 6 procedural WebGL2 shaders (`fluid1–4`, `arch1`, `arch2`) or solid `#E9E9E9`/`#111111`.
  - **Use when:** High-energy product promos, social teasers, or feature callouts.
  - **Do NOT use when:** Text needs to stay readable for `> 2s` without cuts.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `anim` | `enum` | `'stomp'` | `stomp \| words \| spotlight \| pan` | Text motion |
  | `bg` | `enum` | `'light'` | `light \| dark \| fluid1..4 \| arch1..2` | Background shader |
  | `textScale` | `number` | `1.38` | `0.8–1.8` | Global size multiplier |
- **Timing:** `0.22–1.95s` per beat. `stomp` scales `1.26→1.0` in `min(0.24, dur*0.75)` (`power3.out`). `pan` moves `x: 420→-420` (`none`).
- **Visual Description:** `spotlight` dims all words to `opacity: 0.14` and pulses each word to `1.0` sequentially; `fluid1–4` run trig domain-warped GLSL waves.
- **Combines / Conflicts:** Combines with `HookOrbZoomOut` or screen-recording overlays (`bgOverride: 'video'`).
- **Minimal Usage Snippet:**
  ```js
  tl.set(el, { opacity: 1, scale: 1.26 }, start).to(el, { scale: 1.0, duration: Math.min(0.24, dur * 0.75), ease: 'power3.out' }, start);
  ```
- **Edge Cases:** `isMediaBg` forces `mode = -1` (transparent WebGL2) and switches text to `theme.darkInk` (`#FFFFFF`).

---

## 21. `CatmullRibbonWeave`
- **Source:** `recration/ribbon-on-num-and-text/src/renderer.js:L30-L282`, `src/timeline.js:L1-L29`
- **Purpose:** 3-pass WebGL2 + 2× Canvas renderer where a scrolling-text ribbon (`centripetal Catmull-Rom`, `alpha=0.5`) weaves over and under giant tilted numerals (`222`).
  - **Use when:** Celebrating a milestone metric (`100K`, `222`, `99%`) or countdown.
  - **Do NOT use when:** Numeral string is `> 5` characters (shrinks too small).
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `numText` | `string` | `'222'` | `1–5 chars` | Giant background numerals |
  | `ribbonText` | `string` | multilingual CSV | string | Scrolling tangent-aligned text |
  | `speed` | `number` | `95` | `30–200` | Scroll px/sec |
- **Timing:** `5.89s` constant-velocity (`ease: 'none'`) scroll.
- **Visual Description:** Pass 1 draws full ribbon; Pass 2 draws giant numerals; Pass 3 redraws `over === true` spline segments + text on top.
- **Combines / Conflicts:** Standalone milestone beat.
- **Minimal Usage Snippet:**
  ```js
  this.drawRibbonPass(ctx, { overPass: true, ribbonColor, textColor, ribbonText, ribbonWidth, scrollPx, fontName });
  ```
- **Edge Cases:** Switch-overs occur at spline peaks/troughs outside numeral bounds so zero wedge gaps appear.

---

## 22. `GoogleBoardOrbitAndIris`
- **Source:** `recration/google-board-vision/src/renderer.js:L104-L586`
- **Purpose:** 7-phase `20.20s` showcase: 11 orbiting vector icons, dark wipe, animated iridescent gradient text fill, collaborative selection boxes + cursor tags, and a 4-point sparkle iris portal transition.
  - **Use when:** Showcasing multi-app/AI collaboration or ecosystem breadth.
  - **Do NOT use when:** Minimalist 1-accent-color brand rules forbid rainbow gradients.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `introLine1/2` | `string` | `'Google Workspace'` / `'just got more helpful'` | strings | Phase 1 morph |
  | `lightBg` | `hex` | `'#FFFFFF'` | hex | Light phase background |
- **Timing:** `20.20s` across 7 phases (`0–2.68`, `2.68–6.08`, `6.08–9.45`, `9.45–11.45`, `11.45–13.05`, `13.05–15.80`, `15.80–20.20`). Easing: `easeOutCubic`, `easeInOutCubic`, `easeOutBack`.
- **Visual Description:** 11 icons burst radially (`r0→r1`), Phase 2–3 animate a multi-stop radial/linear gradient inside an offscreen `inkCanvas`, Phase 4 expands a 4-point sparkle iris portal (`11.20–11.45s`).
- **Combines / Conflicts:** Standalone showcase; iris portal technique can be extracted for scene transitions.
- **Minimal Usage Snippet:**
  ```js
  const stagger = easeOutCubic(invLerp(0.15 + i * 0.025, 0.85 + i * 0.025, t));
  ```
- **Edge Cases:** 2× supersampled (`2560×1440` offscreen canvas) for crisp vector icons.

---

## 23. `Shaders` (Aurora Mesh & Ribbon GLSL)
- **Source:** `recration/typo-03/src/renderer.js:L13-L670`
- **Shader Uniforms & Theme Defaults:** `u_darkBase` (`theme.bg`, default `#091015`), `u_emerald` (`theme.accentDark`, default `#0E6B4E`), `u_lime` (`theme.accent`, default `#85F758`), `u_lightMix` (`0.0` dark -> `1.0` mint-white), `u_time` (`seconds`).
- **Purpose:** 3-blob GLSL aurora mesh-gradient shader (`u_lightMix` dark↔mint flash) behind `22` beats of metallic vertical-gradient typography with per-token blur and alpha.
  - **Use when:** Atmospheric, moody AI/infra launch films (`30.23s`).
  - **Do NOT use when:** Brand requires flat `#F4F1EA` warm paper aesthetic.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `u_darkBase` | `vec3` | `#091015` | hex | Deep aurora base |
  | `u_emerald` / `u_lime` | `vec3` | `#0E6B4E` / `#85F758` | hex | Animated blob colors |
  | `u_lightMix` | `float` | `0.0` | `0.0–1.0` | Flash to mint-white |
- **Timing:** `30.23s` continuous (`u_time * 0.42`).
- **Visual Description:** Three rotated Gaussian blobs (`exp(-dot(d,d)*2.2)`) orbit smoothly; foreground text uses `createLinearGradient` (`#FFFFFF → #8A9A95`) with optional `ctx.filter = blur(...)`.
- **Combines / Conflicts:** Combines with `NLineZoomThrough` if dark aurora BG is desired.
- **Minimal Usage Snippet:**
  ```glsl
  float b1 = blob(uv, vec2(0.22 + 0.18 * sin(t), 0.25 + 0.16 * cos(t * 0.8)), vec2(0.55, 0.42), t * 0.3);
  ```
- **Edge Cases:** Keep `blur` ≤ `8px` for legibility.

---

## 24. `LyricEffects` (WaterDroplet)
- **Source:** `recration/lyrics-01/src/renderer.js:L13-L278` (`FIXED_PALETTE_SHADER = true`; uniforms `u_tex`, `u_time`, `u_grunge = 1.0`, plus `theme.ink` / `theme.accent` forwarded to renderer)
- **Purpose:** WebGL2 2-scale organic water-droplet glass refraction + 5-tap frosted blur + film grain shader over `Playfair Display` Black (`900`) word-by-word lyric reveals and an 8-ray rotating starburst.
  - **Use when:** Atmospheric, editorial, or music-driven brand teasers (`17.70s`).
  - **Do NOT use when:** Crisp UI legibility is required (refraction distorts fine UI text).
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `u_grunge` | `float` | `1.0` | `0.0–1.5` | Droplet refraction + frosted blur + grain strength |
  | `fontFamily` | `string` | `'PlayfairDisplayBlack'` | font | `900` weight serif |
- **Timing:** `17.70s`, 8 beats.
- **Visual Description:** Two `dropLayer` grids (`18.0` and `34.0` scale) displace UVs and modulate a 5-tap cross blur (`0.0010 + 0.0045 * wetMask`).
- **Combines / Conflicts:** Conflicts with crisp SaaS UI frames; use for title/mood beats only.
- **Minimal Usage Snippet:**
  ```glsl
  vec2 disp = (d1.xy * 0.016 + d2.xy * 0.009) * u_grunge;
  ```
- **Edge Cases:** Uses deterministic `hash21`/`hash22` (no `Math.random()`).

---

## 25. `LyricEffects` (SplitToneStarIris)
- **Source:** `recration/lyrics-02/src/renderer.js:L13-L272` (`FIXED_PALETTE_SHADER = true`; uniforms `u_tex`, `u_time`, `u_grunge = 1.0`, plus `theme.ink` / `theme.accent` forwarded to renderer)
- **Purpose:** Split-tone color blocks, 5-point star iris mask (`drawStar5`), vector butterfly motifs, hollow `strokeText` (`lineWidth: 2.6`) vs. solid `fillText` word reveals (`dy: 12→0`), and GLSL film grain (`0.032`).
  - **Use when:** Editorial contrast beats or stylized lyric/quote overlays (`15.10s`).
  - **Do NOT use when:** Minimalist corporate SaaS style is requested.
- **Props Table:**
  | Name | Type | Default | Range | Effect |
  | :--- | :--- | :--- | :--- | :--- |
  | `outline` | `boolean` | `false` | `true \| false` | Hollow `strokeText` vs. solid `fillText` |
  | `step` | `number` | `0.18` | `0.08–0.35` | Word reveal stagger (s) |
- **Timing:** `15.10s`, `0.26s` per word (`easeOutCubic`).
- **Visual Description:** Words fade `0→1` and rise `dy = (1-p)*12` with `-0.02em` tracking; GLSL post-pass adds `12fps`-quantized film grain.
- **Combines / Conflicts:** Star iris (`drawStar5`) can be reused as a scene wipe.
- **Minimal Usage Snippet:**
  ```js
  const p = easeOutCubic(invLerp(wt, wt + 0.26, t));
  ```
- **Edge Cases:** Keep `strokeText` font size ≥ `48px` so `2.6px` stroke stays crisp.


---

## 26. `DarkKeynoteStage`
- **Source:** `Prompt-Lib/lemo-opuscar/styles/dark-keynote/demo/engine.js:L6-L90`
- **Purpose:** Near-black cool gradient stage (`#0A0B0F` / `#151822`) with `48px` hairline grid (`3.2%` / `6%` major every 4th line).
  - **Use when:** `dark-keynote` dominant or secondary scenes.
  - **Do NOT use when:** Light-mode `showreel` or `swiss-motion` scenes.
- **Props:** `W` (`1920`), `H` (`1080`), `module` (`48`), `major` (`4`), `lift` (`1`), `cool` (`1`).
- **Timing:** Continuous `ox: -t * 12` subtle drift.
- **Minimal Usage Snippet:**
  ```js
  import { render } from './assets/components/DarkKeynoteStage.js';
  render(t, { ctx }, theme);
  ```

## 27. `SwissMotionGrid`
- **Source:** `Prompt-Lib/lemo-opuscar/styles/swiss-motion/demo/film.js:L10-L52`
- **Purpose:** 12-column modular grid (`96px` margin, `24px` gutter, `122px` col) + baseline `clip` reveal (`revealTextClip`).
  - **Use when:** `swiss-motion` scenes, data comparisons, or editorial statements.
  - **Do NOT use when:** Soft rounded consumer cards are active.
- **Props:** `FM` (`96`), `FG` (`24`), `FC` (`122`).
- **Timing:** `swissSnap(t, tArrive, 0.25)` (`cubic-bezier(.7,0,.2,1)`).
- **Minimal Usage Snippet:**
  ```js
  import { render, revealTextClip, swissSnap } from './assets/components/SwissMotionGrid.js';
  render(t, { ctx }, theme);
  ```

## 28. `ScanlineAssembleFlyin`
- **Source:** `Prompt-Lib/video-shotcraft/source/scanline-assemble-flyin.md:L14-L39`
- **Purpose:** Electric scanline sweeps down blueprint slots (`-20 → boardH+20`), triggering `14f` overshoot fly-ins (`easeOutBack`) as it crosses each slot's bottom edge.
  - **Use when:** Showing "UI/page builds itself" in `blueprint` or `dark-keynote`.
  - **Do NOT use when:** Screen recording already shows live generation.
- **Props:** `scanStart` (`0.27`), `scanEnd` (`3.07`), `boardH` (`860`), `flightDur` (`0.46`).
- **Minimal Usage Snippet:**
  ```js
  import { render } from './assets/components/ScanlineAssembleFlyin.js';
  render(t, { els: { scanline, blocks } }, theme);
  ```

## 29. `BeforeAfterSliderScrub`
- **Source:** `Prompt-Lib/video-shotcraft/source/before-after-slider-scrub.md:L18-L35`
- **Purpose:** Fast whip (`6.5% → 76%` in `0.40s`, `easeOutCubic`) + rebound (`70%`) + `5:1` slow scrub (`70% → 40%` in `1.60s`) revealing `afterLayer` via `clipPath`.
  - **Use when:** Before/after AI enhancement or performance comparison.
  - **Do NOT use when:** Before and after have different camera framing.
- **Props:** `hold1End` (`0.47`), `whipEnd` (`0.87`), `reboundEnd` (`1.27`), `pauseEnd` (`1.87`), `slowEnd` (`3.47`).
- **Minimal Usage Snippet:**
  ```js
  import { render } from './assets/components/BeforeAfterSliderScrub.js';
  render(t, { els: { afterLayer, handle } }, theme);
  ```

## 30. `BraceExpand`
- **Source:** `Prompt-Lib/video-shotcraft/source/brace-expand.md`
- **Purpose:** `{ }` braces spring open (`easeOutBack`) revealing clipped headline from center outward.
  - **Use when:** Developer/code product title cards.
  - **Do NOT use when:** Non-technical consumer lifestyle brands.
- **Props:** `expandStart` (`0.2`), `expandDur` (`0.47`), `maxHalfW` (`420`).
- **Minimal Usage Snippet:**
  ```js
  import { render } from './assets/components/BraceExpand.js';
  render(t, { els: { leftBrace, rightBrace, textClip } }, theme);
  ```

## 31. `BrandFrameSnap`
- **Source:** `Prompt-Lib/video-shotcraft/source/brand-frame-snap.md`
- **Purpose:** Thick solid brand border (`22px`) wraps screen recording and hard-snaps color + mode badge on a single frame.
  - **Use when:** Dual-mode product demos (e.g., Design vs. Dev Mode).
  - **Do NOT use when:** Already using `DeviceBrowserFrame` with subtle `1.5px` border.
- **Props:** `snapTime` (`2.2`), `modeAColor`, `modeBColor`, `borderPx` (`22`).
- **Minimal Usage Snippet:**
  ```js
  import { render } from './assets/components/BrandFrameSnap.js';
  render(t, { els: { frame, badge }, labelA: 'Design', labelB: 'Code' }, theme);
  ```

## 32. `BottomPushStackWipe`
- **Source:** `Prompt-Lib/video-shotcraft/source/bottom-push-stack-wipe.md`
- **Purpose:** Full-screen new chapter pushes old chapter off the top edge (`translate3d(0, H→0, 0)`, `easeOutCubic`).
  - **Use when:** Multi-chapter bridge transitions.
  - **Do NOT use when:** Subtle cross-beat continuity is needed.
- **Props:** `duration` (`0.87`), `H` (`1080`).
- **Minimal Usage Snippet:**
  ```js
  import { render } from './assets/components/BottomPushStackWipe.js';
  render(t, { els: { oldScene, newScene } });
  ```

## 33. `CrashZoomPunch`
- **Source:** `Prompt-Lib/video-shotcraft/source/crash-zoom-punch.md`
- **Purpose:** Rapid `0.25s` punch-in (`1.0 → 2.1×`) with `rebound` (`easeOutBack`) or `impact` (`easeOutExpo` + damped `8px` Y shake).
  - **Use when:** Spotlighting a key UI button or metric.
  - **Do NOT use when:** Overused > 2 times in 30s.
- **Props:** `punchStart` (`0.5`), `punchDur` (`0.25`), `targetScale` (`2.1`), `variant` (`'rebound' | 'impact'`).
- **Minimal Usage Snippet:**
  ```js
  import { render } from './assets/components/CrashZoomPunch.js';
  render(t, { el: targetEl, variant: 'impact' });
  ```

## 34. `CardFlipReveal`
- **Source:** `Prompt-Lib/video-shotcraft/source/card-flip-reveal.md`
- **Purpose:** 3D `rotateY(0° → 180°)` (`perspective(1200px)`) staggered across cards: UI front flips to big metric back.
  - **Use when:** Feature → outcome pairs.
  - **Do NOT use when:** Cards contain tiny unreadably dense text.
- **Props:** `flipStart` (`0.2`), `flipDur` (`0.55`), `stagger` (`0.35`).
- **Minimal Usage Snippet:**
  ```js
  import { render } from './assets/components/CardFlipReveal.js';
  render(t, { cards: [{ inner, front, back }] }, theme);
  ```

## 35. `CountdownArcScatter`
- **Source:** `Prompt-Lib/video-shotcraft/source/countdown-arc-scatter.md:L16-L44`
- **Purpose:** Numerals arranged along a circular arc (`cx=960, cy=1150, R=700, stepDeg=24`) rotate through `heroIndex: 6` (`45→35→28→22→17→10→5→4→3`), pause on `5`, then hero drops down while non-hero numerals scatter radially outward (`spring(60, 12)`).
  - **Use when:** Swiss-motion countdowns, step reductions, or launch T-minus hooks.
  - **Do NOT use when:** More than 9 numbers or non-numeric labels are needed.
- **Props:** `cx` (`960`), `cy` (`1150`), `R` (`700`), `stepDeg` (`24`), `numbers` (`[45,35,28,22,17,10,5,4,3]`), `heroIndex` (`6`), `rotateEnd` (`1.75`), `holdEnd` (`2.10`), `scatterDur` (`0.65`).
- **Minimal Usage Snippet:**
  ```js
  import { render } from './assets/components/CountdownArcScatter.js';
  render(t, { els: arcNumberEls, heroLabelEl }, theme);
  ```
