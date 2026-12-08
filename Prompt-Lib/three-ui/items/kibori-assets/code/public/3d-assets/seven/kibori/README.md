# Kibori objects

Extracted from `public/landing-pages/kibori.html` at Git revision `5d3afc000b9ac668ffc5f0c1cdb232d56adeddcb`. Original SHA-256: `81d3014c0d164775817d6f77b0641199f3ccc5d7d10f861e1d9192a7a0c7cf8e`. Access: community.

- Asanoha Panel — `asanoha/model.js` and `asanoha/preview.html`
- Seigaiha Board — `seigaiha/model.js` and `seigaiha/preview.html`
- Wedged Through-tenon — `through-tenon/model.js` and `through-tenon/preview.html`
- Yakisugi Board — `yakisugi/model.js` and `yakisugi/preview.html`
- Oire-nomi Chisel — `oire-nomi/model.js` and `oire-nomi/preview.html`
- Dogu-maki Tool Roll — `dogu-maki/model.js` and `dogu-maki/preview.html`
- Urushi Bowl — `urushi/model.js` and `urushi/preview.html`
- Urushi Hake Brush — `hake/model.js` and `hake/preview.html`
- Tansu Chest — `tansu/model.js` and `tansu/preview.html`
- Kanna Plane — `kanna/model.js` and `kanna/preview.html`

Import `createAsset` from the selected model module and call it with a Three.js renderer. Mount its `root` in your own scene, use its returned environment and optional object controls, and call `dispose()` before releasing it. The optional viewer provides orbit, zoom, keyboard rotation and reset.

Use the pinned Three.js version in that object's import map. Binary model, texture and font references are immutable Supabase URLs. No full landing page or sibling factory is loaded.
