import { RibbonNumRenderer } from './renderer.js';
import { buildRibbonNumTimeline, DURATION } from './timeline.js';

export const DEFAULT_CONFIG = {
  numText: '222',
  numSize: 540,
  ribbonText: 'strano / zvláštní / čuden / udda / witir / garip / rhyfedd / eyinqaba / i çuditshëm / qeribe / vreemd / mayxtasiña / bakoitia / няцотны / estrany / katingad-an / stranu / mærkelig / ',
  bgColor: '#EEECEA',
  numColor: '#FC7CDE',
  ribbonColor: '#2F13AE',
  textColor: '#FFFFFF',
  ribbonWidth: 58,
  speed: 125,
  fontFamily: 'RibbonNumFont',
};

export class RibbonNumEngine {
  constructor(canvas, gsap) {
    this.renderer = new RibbonNumRenderer(canvas);
    this.gsap = gsap;
    this.cfg = { ...DEFAULT_CONFIG };
    this.ctrl = null;
    this.currentTime = 0;
  }

  async init() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.load('900 120px RibbonNumFont');
      await document.fonts.ready;
    }
    await this.compile(this.cfg);
  }

  async compile(partial = {}) {
    this.cfg = { ...DEFAULT_CONFIG, ...partial };
    const fn = this.cfg.fontFamily || 'RibbonNumFont';
    if (fn !== 'RibbonNumFont' && typeof document !== 'undefined') {
      const id = 'dyn-gfont-' + fn.replace(/[^a-z0-9]/gi, '-').toLowerCase();
      if (!document.getElementById(id)) {
        const l = document.createElement('link');
        l.id = id; l.rel = 'stylesheet';
        l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fn)}:wght@600;800;900&display=swap`;
        document.head.appendChild(l);
      }
      try { await document.fonts.load(`900 120px '${fn}'`); } catch {}
    }
    this.ctrl = buildRibbonNumTimeline(this.gsap, { renderer: this.renderer, cfg: this.cfg });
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
