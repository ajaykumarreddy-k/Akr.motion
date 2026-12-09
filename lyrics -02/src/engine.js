import { Lyrics02Renderer } from './renderer.js';
import { buildLyrics02Timeline, DURATION } from './timeline.js';

export const DEFAULT_CONFIG = {
  v1L1: 'I SLEEP',
  v1L2: 'SO I',
  v1L3: 'CAN SEE',
  v1L4: 'YOU',
  v2W1: 'CAUSE',
  v2W2: 'HATE',
  v3L1: 'TO WAIT',
  v3L2: 'SO LONG',
  v4W1: 'AND',
  v4W2: 'HATE',
  tealBg: '#0B3538',
  sageBg: '#4D6B65',
  lightSageBg: '#8EA889',
  creamInk: '#C5D5CE',
  mutedInk: '#5B7A72',
  fontFamily: 'Lyrics02Font',
};

export class Lyrics02Engine {
  constructor(canvas, gsap) {
    this.renderer = new Lyrics02Renderer(canvas);
    this.gsap = gsap;
    this.cfg = { ...DEFAULT_CONFIG };
    this.ctrl = null;
    this.currentTime = 0;
  }

  async init() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.load('900 64px Lyrics02Font');
      await document.fonts.ready;
    }
    await this.compile(this.cfg);
  }

  async compile(partial = {}) {
    this.cfg = { ...DEFAULT_CONFIG, ...partial };
    const fn = this.cfg.fontFamily || 'Lyrics02Font';
    if (fn !== 'Lyrics02Font' && !fn.startsWith('Custom_') && typeof document !== 'undefined') {
      const id = 'dyn-gfont-' + fn.replace(/[^a-z0-9]/gi, '-').toLowerCase();
      if (!document.getElementById(id)) {
        const l = document.createElement('link');
        l.id = id;
        l.rel = 'stylesheet';
        l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fn)}:wght@700;800;900&display=swap`;
        document.head.appendChild(l);
      }
      try { await document.fonts.load(`900 64px '${fn}'`); } catch {}
    }
    this.ctrl = buildLyrics02Timeline(this.gsap, { renderer: this.renderer, cfg: this.cfg });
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
