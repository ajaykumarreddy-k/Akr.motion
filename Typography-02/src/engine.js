import { StompGLRenderer } from './renderer.js';
import { buildStompTimeline, DURATION } from './timeline.js';

export class Typography02Engine {
  constructor({ rootEl, canvasEl, gsap }) {
    this.rootEl = rootEl;
    this.gl = new StompGLRenderer(canvasEl);
    this.gsap = gsap;
    this.ctrl = null;
    this.currentTime = 0;
  }

  async init() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.load('700 64px StompDisplay');
      await document.fonts.ready;
    }
    this.ctrl = buildStompTimeline(this.gsap, { root: this.rootEl, gl: this.gl });
    this.seek(0);
  }

  getDuration() {
    return DURATION;
  }

  seek(t) {
    this.currentTime = Math.max(0, Math.min(DURATION, t));
    if (!this.ctrl) return;
    this.ctrl.tl.time(this.currentTime, false);
    this.ctrl.renderBackground(this.currentTime);
  }
}
