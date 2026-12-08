# Ribbon on Number & Text

16:9 (`1280×720` default, `1920×1080` FHD) @ `60 FPS` (`5.89s`, `353` frames) WebGL2 + GSAP centripetal Catmull-Rom weaving ribbon over giant auto-fitting numerals/text (`222` default) with customizable marquee text, size slider, colors, font selector, and speed.

## Features

- **16:9 Smooth Centripetal Spline:** Spread-out `1280×720` ribbon with 3-pass over/under numeral masking (`#EEECEA`, `#FC7CDE`, `#2F13AE`, `#FFFFFF`).
- **Auto-Fit Giant Numerals / Text:** Enter any number or text—automatically scales down to fit within the 16:9 frame while keeping the `Max Numeral / Text Size` slider (`160`–`660 px`, default `540 px`).
- **Font Selector & Live Controls:** Switch between `Inter Black (Default)`, `Google Sans`, `Space Grotesk`, `Montserrat`, and `Bebas Neue`, plus full color & speed controls.
- **Deterministic 60 FPS MP4 Export:** Export `1280×720` or `1920×1080` H.264 MP4s muxed with `assets/audio.m4a`.

## Quick Start

```powershell
cd recration/ribbon-on-num-and-text
bun run dev
# or in PowerShell:
npm.cmd run dev
```

Open `http://127.0.0.1:3477` or export directly:

```powershell
node src/export-cli.mjs --out output/ribbon_num_60fps.mp4
```

> **Reference & Inspiration Disclaimer:** Built as a motion-design study inspired by the reference video. Users are solely responsible for supplying their own licensed media, fonts, and audio if publishing or reusing any output.
