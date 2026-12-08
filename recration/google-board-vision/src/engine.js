import { GoogleBoardRenderer } from './renderer.js';
import { buildGoogleBoardTimeline, DURATION } from './timeline.js';

export const DEFAULT_CONFIG = {
  introLine1: 'Google Workspace',
  introLine2: 'just got more helpful',
  darkWord1: 'with',
  darkWord2: 'the',
  darkWord3: 'best',
  darkWord4: 'of',
  darkWord5: 'Google AI',
  collabTop: 'Workspace',
  collabMid: 'March',
  collabBot: 'Drops',
  cursor1: 'Malik',
  cursor2: 'Amanda',
  cursor3: 'Shirley',
  freshLeft: 'Fresh',
  freshMid: 'AI',
  freshRight: 'features',
  bestWorkLine: 'to help you do your best work',
  alwaysLine1: 'Always',
  alwaysLine2: 'innovating',
  bestWorkStacked1: 'to help you do your',
  bestWorkStacked2: 'best work',
  learnMoreText: 'Learn more at: workspace.google.com/blog',
  lightBg: '#FFFFFF',
  darkBg: '#202124',
  darkText: '#202124',
  fontFamily: 'GoogleBoardFont',
};

export class GoogleBoardEngine {
  constructor(canvas, gsap) {
    this.renderer = new GoogleBoardRenderer(canvas);
    this.gsap = gsap;
    this.cfg = { ...DEFAULT_CONFIG };
    this.ctrl = null;
    this.currentTime = 0;
  }

  async init() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.load('600 64px GoogleBoardFont');
      await document.fonts.ready;
    }
    await this.compile(this.cfg);
  }

  async compile(partial = {}) {
    this.cfg = { ...DEFAULT_CONFIG, ...partial };
    const fn = this.cfg.fontFamily || 'GoogleBoardFont';
    if (fn !== 'GoogleBoardFont' && !fn.startsWith('Custom_') && typeof document !== 'undefined') {
      const id = 'dyn-gfont-' + fn.replace(/[^a-z0-9]/gi, '-').toLowerCase();
      if (!document.getElementById(id)) {
        const l = document.createElement('link');
        l.id = id;
        l.rel = 'stylesheet';
        l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fn)}:wght@400;500;600;700&display=swap`;
        document.head.appendChild(l);
      }
      try { await document.fonts.load(`600 64px '${fn}'`); } catch {}
    }
    this.ctrl = buildGoogleBoardTimeline(this.gsap, { renderer: this.renderer, cfg: this.cfg });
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
