# Typo - 03

16:9 (`1280×720` default, `1920×1080` FHD) @ `60 FPS` (`30.23s`, `1814` frames) WebGL2 Aurora Mesh-Gradient Shader + GSAP kinetic typography studio.

## Features

- **100% Editable 22-Beat Timeline:** Customize every single word, phrase, hero headline, and closing brand across all 22 beats (with a one-click Reset button).
- **WebGL2 Aurora Mesh-Gradient Shader:** Real-time GLSL emerald/obsidian/chartreuse aurora with customizable colors and luminous mint-flash beats.
- **Font Selector & Custom Font Upload:** Choose built-in Google Fonts or upload any `.ttf`, `.otf`, `.woff`, or `.woff2` font file directly in the Studio.
- **60 FPS MP4 Export:** Export deterministic `1280×720` or `1920×1080` H.264 MP4s muxed with `assets/audio.m4a` (or render client-side on the Landing Page).

## Quick Start

```powershell
cd recration/typo-03
bun run dev
# or in PowerShell:
npm.cmd run dev
```

Open `http://127.0.0.1:3481` or export directly:

```powershell
node src/export-cli.mjs --out output/typo_03_60fps.mp4
```

> **Reference & Inspiration Disclaimer:** Built as a motion-design study inspired by the reference video. Users are solely responsible for supplying their own licensed media, fonts, and audio if publishing or reusing any output.
