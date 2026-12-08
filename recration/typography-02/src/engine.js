import { DEFAULT_CONFIG, mergeConfig } from './config.js';
import { StompGLRenderer } from './renderer.js';
import { buildCustomizableTimeline } from './timeline.js';

export class Typography02Engine {
  constructor({ rootEl, canvasEl, gsap }) {
    this.rootEl = rootEl;
    this.gl = new StompGLRenderer(canvasEl);
    this.gsap = gsap;
    this.cfg = mergeConfig(DEFAULT_CONFIG);
    this.ctrl = null;
    this.currentTime = 0;
  }

  async init() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.load('700 72px StompDisplay');
      await document.fonts.ready;
    }
    this.compile(this.cfg);
  }

  async compile(partialCfg) {
      this.cfg = mergeConfig(partialCfg);
      const { theme } = this.cfg;
      const root = document.documentElement.style;
      const fname = theme.fontFamily || 'StompDisplay';
      if (fname !== 'StompDisplay' && typeof document !== 'undefined') {
        const id = 'dyn-gfont-' + fname.replace(/[^a-z0-9]/gi, '-').toLowerCase();
        if (!document.getElementById(id)) {
          const link = document.createElement('link');
          link.id = id; link.rel = 'stylesheet';
          link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fname)}:wght@400;600;700;800&display=swap`;
          document.head.appendChild(link);
        }
        try { await document.fonts.load(`700 72px '${fname}'`); } catch { }
      }
      root.setProperty('--st-font', `'${fname}', 'StompDisplay', -apple-system, sans-serif`);
      root.setProperty('--st-light-ink', theme.lightInk);
      root.setProperty('--st-dark-ink', theme.darkInk);
      root.setProperty('--st-grad', `linear-gradient(90deg, ${theme.gradStart} 0%, ${theme.gradMid} 50%, ${theme.gradEnd} 100%)`);

      this.rootEl.innerHTML = '';
      this.ctrl = buildCustomizableTimeline(this.gsap, {
        root: this.rootEl,
        gl: this.gl,
        cfg: this.cfg,
      });
      this.seek(Math.min(this.currentTime, this.getDuration()));
    }

    getDuration() {
      return this.ctrl ? this.ctrl.duration : 36;
    }

    seek(t) {
      this.currentTime = Math.max(0, Math.min(this.getDuration(), t));
      if (!this.ctrl) return;
      this.ctrl.tl.time(this.currentTime, false);
      this.ctrl.renderBackground(this.currentTime);
    }
  }
