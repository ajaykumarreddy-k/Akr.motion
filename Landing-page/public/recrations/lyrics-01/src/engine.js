import { Lyrics01Renderer } from './renderer.js';
import { buildLyrics01Timeline, DURATION } from './timeline.js';

export const DEFAULT_CONFIG = {
  darkBg: '#4C0600',
  lightBg: '#F2D29B',
  grunge: 0.72,
  fontFamily: 'PlayfairDisplayBlack',
  beats: [
    { start: 1.55, end: 3.45, dark: true, line1: 'secrets', line2: 'i have', line2Start: 2.35, wordStep: 0.36 },
    { start: 3.45, end: 5.30, dark: false, line1: 'held in', line2: 'my heart', line2Start: 4.18, wordStep: 0.34 },
    { start: 5.30, end: 7.65, dark: true, line1: 'are harder', line2: 'to hide', line2Start: 6.30, wordStep: 0.38 },
    { start: 7.65, end: 8.95, dark: false, line1: 'than i', line2: 'thought', line2Start: 8.25, wordStep: 0.32 },
    { start: 8.95, end: 10.75, dark: true, line1: 'maybe i', line2: 'just', line2Start: 9.95, wordStep: 0.38 },
    { start: 10.75, end: 12.00, dark: false, line1: 'wanna be', line2: 'yours', line2Start: 11.35, wordStep: 0.28 },
    { start: 12.00, end: 13.85, dark: true, line1: 'i wanna be', line2: 'yours', line2Start: 13.05, wordStep: 0.30 },
    { start: 13.85, end: 17.70, dark: false, line1: 'i wanna be', line2: 'yours', line2Start: 15.05, wordStep: 0.34 },
  ],
};

export class Lyrics01Engine {
  constructor(canvas, gsap) {
    this.renderer = new Lyrics01Renderer(canvas);
    this.gsap = gsap;
    this.cfg = structuredClone(DEFAULT_CONFIG);
    this.ctrl = null;
    this.currentTime = 0;
  }

  async init() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.load('900 64px PlayfairDisplayBlack');
      await document.fonts.ready;
    }
    await this.compile(this.cfg);
  }

  async compile(partial = {}) {
    this.cfg = { ...DEFAULT_CONFIG, ...partial };
    const fn = this.cfg.fontFamily || 'PlayfairDisplayBlack';
    if (fn !== 'PlayfairDisplayBlack' && fn !== 'Lyrics01Fallback' && !fn.startsWith('Custom_') && typeof document !== 'undefined') {
      const id = 'dyn-gfont-' + fn.replace(/[^a-z0-9]/gi, '-').toLowerCase();
      if (!document.getElementById(id)) {
        const l = document.createElement('link');
        l.id = id;
        l.rel = 'stylesheet';
        l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fn)}:wght@600;700;800&display=swap`;
        document.head.appendChild(l);
      }
      try { await document.fonts.load(`700 64px '${fn}'`); } catch {}
    }
    this.ctrl = buildLyrics01Timeline(this.gsap, { renderer: this.renderer, cfg: this.cfg });
    this.seek(this.currentTime);
  }

  getDuration() {
    return DURATION;
  }

  seek(t) {
    this.currentTime = Math.max(0, Math.min(DURATION, t));
    if (!this.ctrl) return;
    this.ctrl.tl.time(this.currentTime, false);
    this.ctrl.renderAt();
  }
}
