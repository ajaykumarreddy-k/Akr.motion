# 12 — Style Mixing Rules & Bridge Transitions (11 Packs)

Never trap a launch video in a single studio's aesthetic unless requested, and never mash incompatible packs together without a palette lock and a bridge transition.

---

## 1. Core Mixing Rules

1. **60-70 / 20-30 / <10 Split (Max 3 Packs):**
   - **1 Dominant Pack (`60–70%` of duration):** Owns the background system, typography family, and **all screen recording frames** (`DeviceBrowserFrame` / `MobileFrame` always use the dominant pack's border, radius, and surface tokens).
   - **1 Secondary Pack (`20–30%`):** Used for high-impact contrast beats (e.g., `kinetic-type` hook, `apple-panels` feature tour, or `swiss-motion` data beat).
   - **Max 1 Accent Pack (`<10%`, 1 beat):** Optional punctuation (e.g., `ribbon` milestone, `blueprint` scanline assembly, or `glass-lyric` quote).
2. **One Palette Per Video (Token Override):**
   - Lock one palette (from the Dominant pack or the user's brand hex) via `--pack-bg`, `--pack-ink`, and `--pack-accent` CSS custom properties / `theme` object. Secondary/Accent packs inherit the video's palette.
3. **No Hard Light ↔ Dark Cuts:**
   - Switching between light packs (`showreel`, `cinematic-3d`, `apple-panels`, `workspace-ai`, `swiss-motion`, `ribbon`) and dark packs (`aurora-dark`, `glass-lyric`, `dark-keynote`, `blueprint`, dark `kinetic-type`) **must** use one of the audited Bridge Transitions below.

---

## 2. 11×11 Pack × Pack Compatibility Matrix

| Dominant \ Secondary | `showreel` | `cinematic-3d` | `kinetic-type` | `ribbon` | `apple-panels` | `aurora-dark` | `glass-lyric` | `workspace-ai` | `dark-keynote` | `swiss-motion` | `blueprint` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`showreel`** | — | **OK** (zoom) | **GOOD** | **GOOD** | **GOOD** | **OK** (bridge) | **AVOID** | **GOOD** | **OK** (bridge) | **GOOD** | **OK** (bridge) |
| **`cinematic-3d`** | **OK** (dive) | — | **OK** | **AVOID** | **GOOD** | **AVOID** | **AVOID** | **GOOD** | **OK** (bridge) | **GOOD** | **AVOID** |
| **`kinetic-type`** | **GOOD** | **OK** | — | **GOOD** | **OK** | **GOOD** | **OK** | **OK** | **GOOD** | **GOOD** | **GOOD** |
| **`ribbon`** | **GOOD** | **AVOID** | **GOOD** | — | **OK** | **OK** | **AVOID** | **GOOD** | **OK** (bridge) | **OK** | **AVOID** |
| **`apple-panels`** | **GOOD** | **GOOD** | **OK** | **OK** | — | **AVOID** | **AVOID** | **GOOD** | **OK** (bridge) | **GOOD** | **AVOID** |
| **`aurora-dark`** | **OK** (bridge) | **AVOID** | **GOOD** | **OK** | **AVOID** | — | **OK** | **OK** (bridge) | **GOOD** | **AVOID** | **GOOD** |
| **`glass-lyric`** | **AVOID** | **AVOID** | **OK** | **AVOID** | **AVOID** | **OK** | — | **AVOID** | **OK** | **AVOID** | **AVOID** |
| **`workspace-ai`** | **GOOD** | **GOOD** | **OK** | **GOOD** | **GOOD** | **OK** (bridge) | **AVOID** | — | **OK** (bridge) | **GOOD** | **OK** (bridge) |
| **`dark-keynote`** | **OK** (bridge) | **OK** (bridge) | **GOOD** | **OK** (bridge) | **OK** (bridge) | **GOOD** | **OK** | **OK** (bridge) | — | **OK** (bridge) | **GOOD** |
| **`swiss-motion`** | **GOOD** | **GOOD** | **GOOD** | **OK** | **GOOD** | **AVOID** | **AVOID** | **GOOD** | **OK** (bridge) | — | **OK** (bridge) |
| **`blueprint`** | **OK** (bridge) | **AVOID** | **GOOD** | **AVOID** | **AVOID** | **GOOD** | **AVOID** | **OK** (bridge) | **GOOD** | **OK** (bridge) | — |

---

## 3. Audited Bridge Transitions (Required Between Packs)

| Bridge Name | Mechanism | Duration | Source |
| :--- | :--- | :--- | :--- |
| **Orb Scale Collapse** | Through-line accent dot scales `1.0 → 3.2` (`easeInExpo`) to fill/wipe into next pack | `0.50s` | `recration/lanch-test-1/render/template.html:L1198-L1202` |
| **Clip-Path Wordmark / Panel Wipe** | `clipPath: inset(0 (1-p)*100% 0 0)` (`easeOutExpo`) | `0.45–0.55s` | `recration/lanch-test-1/render/template.html:L1070, L1217` |
| **Directional Wipe / 3D Fold** | `rtl` / `ltr` / `top-down` (`easeInOutCubic`) or `rotationX: ±82` (`power3.out`) | `0.36s` | `recration/side-in-and-out/src/timeline.js:L105-L178` |
| **Bottom Push Stack Wipe** | New scene pushes old scene upward out of frame (`translate3d(0, H→0, 0)`) | `0.87s` | `Prompt-Lib/video-shotcraft/source/bottom-push-stack-wipe.md` |
| **Zoom-Through Match Cut** | Outgoing camera zooms `1.0 → 4.8` (`power3.in`); incoming pulls back `3.8 → 1.0` (`power3.out`) | `0.60–0.80s` | `recration/typography-01/src/generator.js:L70-L81` |
| **Dark-Mode / Iris Wipe** | Full-screen dark/light opacity wipe (`0.16s`) or 4-pt/5-pt star iris (`0.25–0.35s`) | `0.16–0.35s` | `recration/google-board-vision:L157, L402`, `lyrics-02:L110` |
