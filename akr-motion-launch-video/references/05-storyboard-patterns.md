# 05 — Storyboard Patterns (15s / 30s / 60s)

Every launch video follows the `120 BPM` (`0.5s/beat`, `2.0s/bar`) narrative arc from `lanch-test-1` and `Prompt-Lib/motion/Testwebsite01.md`:
1. **Hook (`0.00–3.00s`):** Problem or bold claim in 3–5 words + through-line accent orb.
2. **Agitate / Context (`3.00–7.00s` for 30s/60s):** Legacy friction, wasted time, or status quo.
3. **Pivot + Brand Reveal (`2.5–3.5s`):** `ScaleDownPivotOrbCollapse` → `ParticleBurstBrandLockup` (or `NLineZoomThrough`).
4. **Product Recording Beats:** 2 to 5 focused UI/recording moments wrapped in `DeviceBrowserFrame` with `ZoomToRegion`, `CursorHighlight`, `ClickRipple`, and `CalloutBadge`.
5. **Payoff + CTA (`last 2.5–3.5s`):** Key metric (`PricingCounterCards`) + `EndCardCursorClick` (or `HeroTitleOverlay`).

---

## Storyboard Table Format (Required Before Building)

| Beat | Time | Dur | Recording Segment | On-Screen Text | Catalog Animation | Easing / Spring | Transition |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1` | `0.00–2.50s` | `2.50s` | None | `Let's talk [topic].` | `HookOrbZoomOut` | `spring(280,20)`, `easeOutExpo` | Hard beat cut |
| `2` | `2.50–6.50s` | `4.00s` | `00:02–00:08` (1.5×) | `[Feature headline]` | `DeviceBrowserFrame` + `ZoomToRegion` | `easeInOutCubic` | `rtl` wipe |

---

## 1. 15-Second Teaser Pattern (8 Beats, 120 BPM)
- **0.00–2.50s (Beat 1):** `HookOrbZoomOut` — 3-word problem hook + giant hero word.
- **2.50–4.50s (Beat 2):** `ScaleDownPivotOrbCollapse` — `"Now it's instant."` → orb collapse.
- **4.50–7.00s (Beat 3):** `ParticleBurstBrandLockup` — Product icon + wordmark + 1-line tagline.
- **7.00–10.00s (Beat 4):** `DeviceBrowserFrame` + `RecordingWrapper` (`1.0→1.85×` zoom + click ripple) — Hero recording action #1.
- **10.00–12.50s (Beat 5):** `ModularPanelSystem` + `RecordingWrapper` (zoom + callout badge) — Hero recording action #2.
- **12.50–15.00s (Beat 6):** `EndCardCursorClick` — Brand lockup + CTA pill + cursor click.

## 2. 30-Second Launch Pattern (10 Beats, 120 BPM)
- **0.00–3.00s:** `HookOrbZoomOut`
- **3.00–6.00s:** `OdometerYearRollback` or `StompShaderBg` (3–4 rapid problem beats)
- **6.00–8.50s:** `ScaleDownPivotOrbCollapse`
- **8.50–11.00s:** `ParticleBurstBrandLockup`
- **11.00–15.50s:** `DeviceBrowserFrame` + `RecordingWrapper` (Recording Clip 1: core workflow)
- **15.50–20.00s:** `DeviceBrowserFrame` + `RecordingWrapper` + `CursorHighlight` (Recording Clip 2: AI/automation)
- **20.00–23.50s:** `HubAndSpokeWirePulse` (Ecosystem / Integrations)
- **23.50–27.50s:** `PricingCounterCards` (Key metric / value prop)
- **27.50–30.00s:** `EndCardCursorClick` (CTA)

## 3. 60-Second Full Launch Pattern (12+ Beats, 120 BPM)
Follows the full 12-scene `lanch-test-1` arc (`0.00–45.00s` + `15.00s` of wrapped product recording segments inserted between Scenes 8–11):
- `0.00–4.00s` `HookOrbZoomOut` → `4.00–6.75s` `OdometerYearRollback` → `6.75–10.00s` `WizardWaveCard` → `10.00–15.00s` `DotMatrixMorph` → `15.00–18.00s` `VerticalPriceWheel` → `18.00–24.50s` `SplitTerminalErrorBridge` → `24.50–28.00s` `ScaleDownPivotOrbCollapse` → `28.00–30.80s` `ParticleBurstBrandLockup` → `30.80–34.80s` `HubAndSpokeWirePulse` → `34.80–46.80s` **3× Wrapped Screen Recording Segments** (`4.0s` each with `ZoomToRegion`, `ClickRipple`, `CalloutBadge`) → `46.80–52.80s` `LiveExecutionTerminalGrid` → `52.80–56.50s` `PricingCounterCards` → `56.50–60.00s` `EndCardCursorClick`.
