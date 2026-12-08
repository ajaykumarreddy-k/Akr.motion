export const FONT_FAMILY = "'Google Sans', 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
export const LETTER_SPACING = '-0.03em';

let activeFontFamily = FONT_FAMILY;
export function getFontFamily() { return activeFontFamily; }

export async function setFontFamily(fontName) {
  const clean = String(fontName || '').trim();
  if (!clean || clean === 'Google Sans') {
    activeFontFamily = FONT_FAMILY;
  } else {
    activeFontFamily = `'${clean}', 'Google Sans', sans-serif`;
    if (typeof document !== 'undefined') {
      const id = 'dyn-gfont-' + clean.replace(/[^a-z0-9]/gi, '-').toLowerCase();
      if (!document.getElementById(id)) {
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(clean)}:ital,wght@0,600;0,700;1,700;1,800&display=swap`;
        document.head.appendChild(link);
      }
      try { await document.fonts.load(`700 96px '${clean}'`); } catch { }
    }
  }
  await waitForFonts();
}

const measureCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const measureCtx = measureCanvas ? measureCanvas.getContext('2d') : null;

export async function waitForFonts() {
  if (typeof document !== 'undefined' && document.fonts) {
    try {
      await Promise.all([
        document.fonts.load(`700 96px ${activeFontFamily}`),
        document.fonts.load(`italic 800 96px ${activeFontFamily}`),
      ]);
    } catch { }
    await document.fonts.ready;
  }
}

export function measureText(text, fontSize, fontStyle = '700') {
  if (!measureCtx) return { width: text.length * fontSize * 0.54, height: fontSize * 1.15 };
  measureCtx.font = `${fontStyle} ${fontSize}px ${activeFontFamily}`;
  if ('letterSpacing' in measureCtx) measureCtx.letterSpacing = LETTER_SPACING;
  const m = measureCtx.measureText(text);
  const ascent = m.actualBoundingBoxAscent || fontSize * 0.78;
  const descent = m.actualBoundingBoxDescent || fontSize * 0.22;
  return { width: Math.max(4, m.width), height: ascent + descent };
}
