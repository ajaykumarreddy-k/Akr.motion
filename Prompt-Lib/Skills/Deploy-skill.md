---
name: cloudflare-deploy-ready
description: Makes any repo deploy-ready on Cloudflare Pages or Workers (static assets). Handles landing page in a subfolder/monorepo, wrangler config, SPA routing, size limits, lockfiles, Node version. Use when the user says deploy, Cloudflare, Pages, wrangler, or "make it deployable".
---

# Cloudflare Deploy-Ready

Reply tersely. Make the edits, run checks, print the dashboard settings. Don't ask questions unless a step below says so.

## 0. Decide target (ask ONLY if unknown)
- **Pages** (Workers & Pages > Create > Pages): no deploy command. Config key: `pages_build_output_dir`.
- **Workers + static assets** (dashboard shows "Deploy command: npx wrangler deploy"): config key: `assets.directory`.
- Never mix both keys in one config. If user's error log says "Pages only supports files up to 25 MiB" or "Found wrangler.json ... Pages", it's Pages. If it says "assets property missing directory", it's Workers.

## 1. Detect (read, don't guess)
1. Find the web app: look for `index.html`, `vite.config.*`, `astro.config.*`, `next.config.*`, or `package.json` with a `build` script. It may live in a subfolder (e.g. `Landing-page/`, `web/`, `apps/site/`).
2. Note framework, package manager (lockfile: `package-lock.json`, `bun.lock(b)`, `pnpm-lock.yaml`, `yarn.lock`), and the build output folder (`dist`, `build`, `out`, `.output/public`).
3. Check the repo root: does it already have `package.json`, `wrangler.*`, `.gitignore`, `.nvmrc`?
4. Next.js with SSR/API routes is out of scope: say so and suggest static export or OpenNext.

## 2. Make the build run from the REPO ROOT
Goal: `npm run build` at root produces one output folder at root (e.g. `./dist`).

**Case A: app already at root.** Skip to step 3.

**Case B: app in a subfolder (preferred, no dashboard Root Directory needed).**
- Root `package.json` (create or merge, keep existing deps/scripts):
  ```json
  {
    "name": "site",
    "private": true,
    "type": "module",
    "scripts": {
      "build": "<optional prebuild step && > vite build",
      "dev": "vite"
    },
    "devDependencies": { "vite": "<match subfolder version>" }
  }
  ```
  Move/merge the subfolder's deps into root so one `npm ci` installs everything.
- Root `vite.config.js` (Vite example):
  ```js
  import { defineConfig } from 'vite'
  import react from '@vitejs/plugin-react'
  export default defineConfig({
    root: 'Landing-page',          // subfolder
    build: { outDir: '../dist', emptyOutDir: true },
    plugins: [react()]
  })
  ```
- Other frameworks: use their equivalent (`srcDir`, `--root`, `cd sub && npm run build && cp -r sub/dist ./dist`).
- **Alternative (Case C):** leave the app alone and tell the user to set dashboard **Root directory** = subfolder. Only use if root config is impractical. With this, the config file and output dir are relative to that subfolder.

## 3. Wrangler config at the root (`wrangler.jsonc`)
**Pages:**
```jsonc
{
  "name": "<project-name>",
  "compatibility_date": "<today YYYY-MM-DD>",
  "pages_build_output_dir": "./dist"
}
```
**Workers + assets:**
```jsonc
{
  "name": "<project-name>",
  "compatibility_date": "<today YYYY-MM-DD>",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
```
- Do NOT add `"build": {"command": ...}` for Pages. For Workers, set the dashboard Build command to `npm run build` and Deploy command to `npx wrangler deploy` (the build must run before deploy).
- Pages ignores/skips a config that has `assets` instead of `pages_build_output_dir` ("does not appear to be valid"): that's the sign of a mix-up.

## 4. SPA routing
- Pages: create `public/_redirects` containing `/* /index.html 200` (Vite copies `public/` into output). Skip if the site is multi-page static HTML.
- Workers: already handled by `not_found_handling`.
- Optional `public/_headers` for caching: `/assets/*` + `  Cache-Control: public, max-age=31536000, immutable`.

## 5. Repo hygiene (the usual deploy killers)
- `.gitignore`: add `node_modules/`, `dist/`, `.wrangler/`, `.dev.vars`, `uploads/`, `output/`, `*.mp4`, `*.wav`, `*.mov` if they are large/generated. If big files are ALREADY committed, tell the user to run `git rm -r --cached <path>` and commit.
- **Size limits:** max 25 MiB per file, max 20,000 files per deploy (Pages and Workers assets). Run the check in step 7. Large videos/images: compress, or host on R2 / external URL. Never ship user uploads, test renders, or `*.mp4` in the output.
- Pages validates the OUTPUT folder only. If it complains about a file outside `dist` (e.g. `recration/x/uploads/...`), the output dir is wrong/blank (it's scanning root). Fix the Build output directory.
- **Lockfile:** commit exactly one lockfile and keep it in sync (`npm install` then commit it). `npm ci` fails if package.json and lockfile differ. If both `bun.lock(b)` and `package-lock.json` exist, Cloudflare uses bun; delete the one you don't use.
- **Node:** add `.nvmrc` with `22` (or the version used locally), or tell the user to set env var `NODE_VERSION` in dashboard.
- **Linux is case-sensitive; the build server is Linux.** Check imports and asset paths match exact filename case (`Logo.png` vs `logo.png`). Avoid spaces in file/folder names that are served as URLs.
- Use relative or root-absolute asset URLs (`/icons/x.png`), never `C:\...` or `localhost`. If hosting under a subpath, set `base` in the config.
- Build scripts must use `path.join`/`path.resolve` and no Windows-only commands (`copy`, `xcopy`, `rmdir`). Use Node `fs` or cross-platform tools.
- Pin tools in devDependencies (`"wrangler": "^4"`) if the user runs `wrangler` locally. Don't rely on `npx` downloading a different version each time.
- Frontend-only apps that use WebCodecs/WebGL/`fetch` need no server. If the code calls `/api/*`, flag it: needs Pages Functions (`/functions`) or a shim; don't silently ignore.

## 6. Dashboard settings (print these at the end)
**Pages:** Framework preset: None (or Vite) | Build command: `npm run build` | Build output directory: `dist` | Root directory: `/` (or the subfolder in Case C) | Deploy command: *none* | Env: `NODE_VERSION=22` if no `.nvmrc`.
**Workers:** Build command: `npm run build` | Deploy command: `npx wrangler deploy` | Root directory: `/`.

## 7. Verify locally before finishing (run these, show results)
```bash
npm ci || npm install
npm run build
test -f dist/index.html && echo "index ok"
find dist -type f -size +20M            # must print nothing
find dist -type f | wc -l               # must be < 20000
npx wrangler pages dev dist             # Pages smoke test (or: npx wrangler dev)
```
Fix every failure before reporting done.

## 8. Final output format
```
Changed: <files created/edited>
Target: Pages | Workers
Dashboard: <settings from step 6>
Next: git add -A && git commit -m "cloudflare deploy config" && git push
```
Nothing else. No tutorials.

## Error → fix cheat sheet
| Error | Fix |
|---|---|
| `assets` missing `directory` | Workers config: add `assets.directory`, or you're on Pages: use `pages_build_output_dir` |
| `assets.directory ... does not exist` | Build didn't run before deploy. Set Build command `npm run build` in dashboard |
| Config "does not appear to be valid ... pages_build_output_dir" | Using Workers-style config on Pages. Switch keys (step 3) |
| `Pages only supports files up to 25 MiB` | Large file in output (or output dir wrong). Step 5 + step 7 |
| `npm ci` lockfile mismatch | Run `npm install`, commit lockfile |
| Blank page / 404 on refresh | Add SPA routing (step 4); check `base` and asset paths |
| Works locally, fails on CF | Case-sensitive filenames, Windows-only script, Node version |
| Wrangler "deploy" used in Pages | Remove Deploy command; Pages needs only build + output dir |