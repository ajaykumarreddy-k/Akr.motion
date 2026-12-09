# 14 — Unslop Rules (Anti-AI-Look & Font Discipline)

Every launch video must look **directed by a human studio** (`lemo-opuscar/DIRECTOR.md`, `Prompt-Lib/motion/Testwebsite01.md`), never like generic AI-generated SaaS slop. Scan every composition against this checklist **before** rendering.

---

## 1. Banned AI-Slop Tells → Concrete Replacements

| Banned AI-Slop Tell | Concrete `akr-motion` Replacement |
| :--- | :--- |
| **Generic purple/blue gradients** (`#6366f1 → #a855f7` everywhere) | Pick **1 dominant Style Pack** (`references/11-style-packs.md`) and lock 1 accent color (`#F2381A`, `#B7F34A`, `#E30613`, `#38BDF8`, or `#CFFD00`). |
| **Default Inter-on-white everywhere** | Match typography to the pack (`Geist` + `Instrument Serif` for `cinematic-3d`; `BebasNeue`/`SixCaps` for `kinetic-type`; `PlayfairDisplayBlack` for `glass-lyric`). |
| **Uniform rounded cards with soft shadows** | Vary scale & silhouette: mix full-bleed kinetic typography (`HookOrbZoomOut`, `BraceExpand`) with `DeviceBrowserFrame` (`28px`) or flat `swiss-motion` `0px` grid cells. |
| **Emoji icons** (`🚀`, `✨`, `🔥` as UI icons) | Use crisp vector SVG marks (`lanch-test-1` `red-orb`, `brand-icon`, `google-board-vision/src/icons.js`, `s8-burst`). Never render OS emojis. |
| **Centered-everything layouts** | Use deliberate asymmetry: `SplitTerminalErrorBridge`, `LiveExecutionTerminalGrid` (left `940px` + right `650px`), `swiss-motion` flush-left 12-column grid. |
| **Symmetric 3-column feature grids** | Show **1 hero feature per beat** with `ZoomToRegion` or `CardFlipReveal` staggered `0.35s`. |
| **Stock "glassmorphism"** (`backdrop-filter: blur` on every card) | Reserve `backdrop-filter: blur(14px)` strictly for `SensitiveBlurMask.js` or `lyrics-01` GLSL droplet refraction. |
| **Filler AI copy** (`"Supercharge"`, `"Seamless"`, `"Unlock"`, `"Revolutionize"`, `"Elevate"`) | Pull **real labels, real UI text, and real numbers** directly from the user's screen recording (`312 tagged`, `Sub-12ms`, `Step 3 of 7`). |
| **Default easings (`linear` / CSS `ease`)** | Use `spring(dt, 230..320, 18..23)`, `easeOutExpo`, `easeInOutCubic`, or `swissSnap` (`cubic-bezier(.7,0,.2,1)`). |
| **Uniform timing / identical stagger on every element** | Alternate fast `0.24s` stomp/punch beats with `1.5–4.0s` breathing holds (`DIRECTOR.md:L79`); vary stagger (`0.04s` chars vs `0.14s` nodes). |
| **Everything fading in at once** | Sequence entrances: container/frame -> primary headline -> focal UI -> callout badge (`0.15–0.35s` offsets). |
| **Perfectly even spacing & fake metrics** (`99.9%`, `10x faster` invented) | Use extreme scale contrast (`260px` numeral beside `24px` label) and **only** verified user/recording metrics. |

---

## 2. Positive Direction Rules

1. **One Dominant Pack (`60–70%`) + Purposeful Contrast:** Never mix > 3 packs (`references/12-mixing-rules.md`).
2. **Deliberate Asymmetry & Scale Contrast:** Pair `150–440px` hero numbers/words with `20–28px` mono captions (`swiss-motion/STYLE.md:L11`).
3. **Specific Copy:** Every headline and `CalloutBadge` must reference an actual action or metric visible in the recording.
4. **Motion with Intent:** Every move has anticipation/overshoot/settle (`BeforeAfterSliderScrub`: `8% → 6.5% → 76% → 70%`) or clean mechanical snap (`SwissMotionGrid`).

---

## 3. Allowed Bundled Fonts & Pairing Rules (`assets/fonts/fonts.css`)

**Zero network at render time.** Only use fonts bundled in `assets/fonts/`:
- `Inter` / `Google Sans` / `Geist` (`assets/fonts/Inter-Variable.woff2`, weights `100–900`)
- `BebasNeue` (`assets/fonts/BebasNeue.woff2`, weights `400–700`)
- `SixCaps` (`assets/fonts/SixCaps.woff2`, weights `400–700`)
- `PlayfairDisplayBlack` (`assets/fonts/PlayfairDisplay-Black.woff2`, weight `900`)
- `Fredoka` (`assets/fonts/lemo/f3.woff2`, weights `500–700`)
- `Lilita One` (`assets/fonts/lemo/f5.woff2`, weight `400`)
- `IM Fell English` (`assets/fonts/lemo/f6.woff2`, `f7.woff2`, weight `400` normal/italic)
- `ZCOOL KuaiLe` (`assets/fonts/lemo/f0.woff2`, weight `400`, CJK)

### Pairing & Typographic Constraints
- **Max Families:** Never exceed **2 font families + 1 mono** (`JetBrains Mono` or system monospace fallback) per video.
- **Forbidden Defaults:** Never use `Arial`, `Times New Roman`, `Comic Sans`, or `Segoe UI` as primary display type.
- **Counters & Odometers:** Always set `font-variant-numeric: tabular-nums` (`lanch-test-1/render/template.html:L169, L349, L804`).
- **Pack Pairings:**
  - `showreel` / `apple-panels` / `workspace-ai` / `dark-keynote` / `swiss-motion` / `blueprint`: `Inter` (`500–800`, tracking `-0.025em` to `-0.045em`, line-height `1.0–1.15`) + monospace.
  - `kinetic-type`: `BebasNeue` or `SixCaps` (`700`, `124–210px`, tracking `-0.02em`) + `Inter` (`600–700` for callouts).
  - `cinematic-3d`: `Geist` (`500`) + `IM Fell English` italic (offline equivalent of `Instrument Serif`).
  - `glass-lyric`: `PlayfairDisplayBlack` (`900`) + `Inter`.
