import { Typo03Renderer } from './renderer.js';
import { buildTypo03Timeline, DURATION } from './timeline.js';

export const DEFAULT_CONFIG = {
  b1Left: 'Busy',
  b1Mid: "isn't",
  b1Right: 'productive',
  b2Left: 'Chaos',
  b2Right: 'creates',
  b2Extra: 'friction',
  b3Left: 'You',
  b3Right: 'need',
  b4Hero: 'Clarity.',
  b5Line1: 'Bring everything into',
  b5Line2: 'one seamless system',
  b6aHero: 'Faster',
  b6Hero: 'Decisions',
  b7Left: 'Smarter',
  b7Right: 'execution',
  b8Hero: 'Scale',
  b9Left: 'Scale',
  b9Right: 'without limits',
  b10Line: 'Everything aligned',
  b11Left: 'Nothing',
  b11Right: 'missed',
  b12Line: 'Move forward with',
  b13Hero: 'Confidence',
  b14Hero: 'Focus',
  b14Sub: 'on what really',
  b15Hero: 'Matters',
  b16Line: 'Less busywork more',
  b16Hero: 'Progress',
  b17Line: 'All tools',
  b17Hero: 'in sync',
  b18Line: 'Build better workflows',
  b19Line: 'Create real',
  b19Hero: 'Results',
  b20Line: 'Start today',
  brandName: 'Gioraphics',
  darkBase: '#091015',
  emeraldColor: '#0E6B4E',
  limeColor: '#70A832',
  accentColor: '#34D399',
  fontFamily: 'Typo03Font',
};

export class Typo03Engine {
  constructor(canvas, gsap) {
    this.renderer = new Typo03Renderer(canvas);
    this.gsap = gsap;
    this.cfg = { ...DEFAULT_CONFIG };
    this.ctrl = null;
    this.currentTime = 0;
  }

  async init() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.load('600 64px Typo03Font');
      await document.fonts.ready;
    }
    await this.compile(this.cfg);
  }

  async compile(partial = {}) {
    this.cfg = { ...DEFAULT_CONFIG, ...partial };
    const fn = this.cfg.fontFamily || 'Typo03Font';
    if (fn !== 'Typo03Font' && !fn.startsWith('Custom_') && typeof document !== 'undefined') {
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
    this.ctrl = buildTypo03Timeline(this.gsap, { renderer: this.renderer, cfg: this.cfg });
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
