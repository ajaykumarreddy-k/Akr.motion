# 13 — Shot, Camera & Style Library (`video-shotcraft` + `lemo-opuscar`)

This reference indexes the complete shot, camera, and style vocabulary imported from **A) `Prompt-Lib/video-shotcraft/`** (`124` shot specs across `10` categories) and **B) `Prompt-Lib/lemo-opuscar/`** (`99` code-rendered film styles, with `3` generative-image styles marked non-renderable).

---

## 1. Imported Shot Vocabulary (`video-shotcraft/library.json`)

### Opening & Hook Shots (`opening` — 11 cards)
| Shot Name | Purpose | Duration | Component / Implementation |
| :--- | :--- | :--- | :--- |
| `brand-ink-open` | Crosshair draw + wordmark stamp + typewriter sub + 1s hold | `2.8s` | `HookOrbZoomOut` / `BraceExpand` |
| `crane-rise-reveal` | Close-up single row → Y-axis crane pull-back to full dashboard | `5.5s` | `3DPageFlyThrough` (reverse) |
| `dataviz-landscape-open` | Dark stream lines converging into hero landscape | `4.5s` | `HubAndSpokeWirePulse` |
| `orbit-ring-title-open` | Orbiting ring around central title | `3.5s` | `GoogleBoardOrbitAndIris` |
| `paper-title-card` | Tactile editorial paper title card | `3.0s` | `SwissMotionGrid` |

### Camera Moves (`camera` — 10 cards)
| Shot Name | Purpose | Duration | Component / Implementation |
| :--- | :--- | :--- | :--- |
| `crash-zoom-punch` | 6–11f rapid punch-in to target (`rebound` or `impact` shake) | `0.5s` + holds | `CrashZoomPunch.js` |
| `cursor-flyover` | Overhead -> 4 sequential zoom-in stops -> click ripples -> pull back | `8.0s` | `RecordingWrapper` + `CursorHighlight` |
| `basic-3d-scene` | Impress.js-style 3D spatial stations + overview pull-out | `7.5s` | `3DPageFlyThrough.js` |
| `steep-tilt-glide` | `56°` steep tilt glide over UI slab | `6.0s` | `3DPageFlyThrough.js` |
| `spotlight-hero-card` | Slow push-in isolating hero card | `4.0s` | `RecordingWrapper.js` (`applyZoomToRegion`, `easeInOutCubic`) |

### UI & Interaction Shots (`ui-entrance` 21, `interaction` 11, `data` 5)
| Shot Name | Purpose | Duration | Component / Implementation |
| :--- | :--- | :--- | :--- |
| `scanline-assemble-flyin` | Blueprint slots + electric scanline sweeping down -> overshoot fly-in | `5.2s` | `ScanlineAssembleFlyin.js` |
| `before-after-slider-scrub` | Fast whip `8%→76%` + slow scrub `70%→40%` (`5:1` speed ratio) | `4.5s` | `BeforeAfterSliderScrub.js` |
| `brand-frame-snap` | Thick brand border wraps recording, hard-snaps color on mode switch | `4.7s` | `BrandFrameSnap.js` |
| `card-flip-reveal` | 3D Y-axis `180°` card flip: UI front → big metric back | `5.0s` | `CardFlipReveal.js` |
| `autolayout-gap-dial` | Parameter badge ticks while blocks push apart + spring back | `5.0s` | `PricingCounterCards` + `easings.spring` |

### Typography & Transitions (`typography` 22, `transition` 15, `rhythm` 8, `effects` 15, `outro` 6)
| Shot Name | Purpose | Duration | Component / Implementation |
| :--- | :--- | :--- | :--- |
| `brace-expand` | `{ }` braces spring open to reveal clipped headline | `4.0s` | `BraceExpand.js` |
| `bottom-push-stack-wipe` | Full-screen new chapter pushes old chapter off top edge | `0.87s` | `BottomPushStackWipe.js` |
| `blur-slide` | Word-by-word `y: 0.38em→0` + `blur: 18→0` + `opacity: 0→1` | `4.0s` | `HeroTitleOverlay.js` |
| `beat-step-list-theme-cycle` | 3-channel locked beat step (row + pill + BG color) every `0.6s` | `4.7s` | `StompShaderBg.js` |
| `circle-match-iris` | Circular iris bursts from foreground circle into circular chart | `5.5s` | `GoogleBoardOrbitAndIris.js` |

*(Full 124-card specs live in `Prompt-Lib/video-shotcraft/source/*.md` and `library.json`.)*

---

## 2. `lemo-opuscar` Film Style Categories (96 Renderable + 3 Non-Renderable Reference)

- **Code-Renderable Launch-Friendly Styles (96 styles in `Prompt-Lib/lemo-opuscar/styles/`):**
  - Promoted to first-class Style Packs: `dark-keynote`, `swiss-motion`, `blueprint`.
  - Additional code-renderable technical/screen styles available as reference: `ascii-crt`, `assembly-line-diagram`, `briefing-board`, `caption-news`, `circuit-board`, `countdown`, `dark-documentary`, `data-physical`, `dataviz`, `desktop-flythrough`, `flat-space-explainer`, `glass-product`, `halftone-dossier`, `hardcore-info`, `hologram-hud`, `iso-infographic`, `living-screencast`, `map-explainer`, `neon-tubes`, `news-package`, `oscilloscope-math`, `pip-simulation`, `risograph`, `satellite-briefing`, `security-xray`, `spreadsheet`, `spy-titles`, `teardown`, `telestrator`, `thermal-camera`, `transit-map`, `white-model`, `whiteboard`.
- **Non-Renderable Styles (Reference Only — DO NOT import into Playwright+FFmpeg pipeline):**
  - `manga-panels` ✦, `text-flash-cuts` ✦, `comic-history` ✦ (`Prompt-Lib/lemo-opuscar/README.md:L107`) — require an external generative image model (`core/image/gen_image.py` / Codex CLI) and cannot be rendered deterministically in pure code.
