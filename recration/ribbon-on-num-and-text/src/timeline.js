export const DURATION = 5.89;

export function buildRibbonNumTimeline(gsap, { renderer, cfg }) {
  const tl = gsap.timeline({ paused: true });
  const state = { scrollPx: 0 };

  tl.to(state, {
    scrollPx: (cfg.speed || 95) * DURATION,
    duration: DURATION,
    ease: 'none',
  }, 0);

  function renderAt() {
    renderer.render({
      scrollPx: state.scrollPx,
      numText: cfg.numText,
      numSize: cfg.numSize,
      ribbonText: cfg.ribbonText,
      bgColor: cfg.bgColor,
      numColor: cfg.numColor,
      ribbonColor: cfg.ribbonColor,
      textColor: cfg.textColor,
      ribbonWidth: cfg.ribbonWidth,
      fontName: cfg.fontFamily || 'RibbonNumFont',
    });
  }

  return { tl, renderAt };
}
