# 12 — Style Mixing Rules & Bridge Transitions

Never trap a launch video in a single studio's aesthetic unless requested, and never mash incompatible packs together without a palette lock and a bridge transition.

---

## 1. Core Mixing Rules

1. **60-70 / 20-30 / <10 Split (Max 3 Packs):**
   - **1 Dominant Pack (`60–70%` of duration):** Owns the background system, typography family, and **all screen recording frames** (`DeviceBrowserFrame` / `MobileFrame` always use the dominant pack's border, radius, and surface tokens).
   - **1 Secondary Pack (`20–30%`):** Used for high-impact contrast beats (e.g., `kinetic-type` hook or `apple-panels` feature tour).
   - **Max 1 Accent Pack (`<10%`, 1 beat):** Optional punctuation (e.g., `ribbon` milestone or `glass-lyric` quote).
2. **One Palette Per Video (Token Override):**
   - When mixing packs, **lock one palette** (from the Dominant pack or the user's brand hex) via `--pack-bg`, `--pack-ink`, and `--pack-accent` CSS custom properties / `theme` object. Secondary/Accent packs inherit the video's palette so colors never clash.
3. **No Hard Light ↔ Dark Cuts:**
   - Switching between a light pack (`showreel`, `cinematic-3d`, `apple-panels`, `workspace-ai`) and a dark pack (`aurora-dark`, `glass-lyric`, dark `kinetic-type`) **must** use one of the 5 audited Bridge Transitions below.

---

## 2. Pack × Pack Compatibility Matrix

| Dominant \ Secondary | `showreel` | `cinematic-3d` | `kinetic-type` | `ribbon` | `apple-panels` | `aurora-dark` | `glass-lyric` | `workspace-ai` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`showreel`** | — | **OK** (bridge via zoom) | **GOOD** (fast hook/agitate) | **GOOD** (metric beat) | **GOOD** (recording tour) | **OK** (needs dark bridge) | **AVOID** (serif/paper clash) | **GOOD** (ecosystem beat) |
| **`cinematic-3d`** | **OK** (bridge via dive) | — | **OK** (sharp opener) | **AVOID** (mood clash) | **GOOD** (clean hardware) | **AVOID** (light/dark clash) | **AVOID** (grain vs studio) | **GOOD** (shared white floor) |
| **`kinetic-type`** | **GOOD** (story body) | **OK** (3D payoff) | — | **GOOD** (kinetic sweep) | **OK** (needs panel bridge) | **GOOD** (via `rtl`/orb bridge) | **OK** (via star iris) | **OK** (via wipe) |
| **`ribbon`** | **GOOD** (clean cards) | **AVOID** (tone clash) | **GOOD** (shared energy) | — | **OK** (clean contrast) | **OK** (dark ribbon BG) | **AVOID** (clutter) | **GOOD** (colorful vector) |
| **`apple-panels`** | **GOOD** (CTA/metrics) | **GOOD** (3D dive) | **OK** (bold opener) | **OK** (accent beat) | — | **AVOID** (gutter clash) | **AVOID** (tone clash) | **GOOD** (clean white/gray) |
| **`aurora-dark`** | **OK** (via orb/wipe) | **AVOID** (light/dark clash) | **GOOD** (dark stomp) | **OK** (dark ribbon) | **AVOID** (light/dark clash) | — | **OK** (via star iris) | **OK** (via dark-mode wipe) |
| **`glass-lyric`** | **AVOID** (font clash) | **AVOID** (grain clash) | **OK** (via star iris) | **AVOID** (tone clash) | **AVOID** (tone clash) | **OK** (moody dark) | — | **AVOID** (serif vs Google UI) |
| **`workspace-ai`** | **GOOD** (shared sans) | **GOOD** (white studio) | **OK** (kinetic hook) | **GOOD** (vector play) | **GOOD** (clean cards) | **OK** (via dark-mode wipe) | **AVOID** (tone clash) | — |

---

## 3. Audited Bridge Transitions (Required Between Packs)

| Bridge Name | Mechanism | Duration | Source |
| :--- | :--- | :--- | :--- |
| **Orb Scale Collapse** | Through-line accent dot scales `1.0 → 3.2` (`easeInExpo`) to fill/wipe into next pack | `0.50s` | `lanch-test-1/render/template.html:L1198-L1202` |
| **Clip-Path Wordmark / Panel Wipe** | `clipPath: inset(0 (1-p)*100% 0 0)` (`easeOutExpo`) | `0.45–0.55s` | `lanch-test-1/render/template.html:L1070, L1217` |
| **Directional Wipe / 3D Fold** | `rtl` / `ltr` / `top-down` (`easeInOutCubic`) or `rotationX: ±82` (`power3.out`) | `0.36s` | `side-in-and-out/src/timeline.js:L105-L178` |
| **Zoom-Through Match Cut** | Outgoing camera zooms `1.0 → 4.8` (`power3.in`); incoming pulls back `3.8 → 1.0` (`power3.out`) | `0.60–0.80s` | `typography-01/src/generator.js:L70-L81` |
| **Dark-Mode / Iris Wipe** | Full-screen dark/light opacity wipe (`0.16s`) or 4-pt/5-pt star iris (`0.25–0.35s`) | `0.16–0.35s` | `google-board-vision:L157, L402`, `lyrics-02:L110` |
