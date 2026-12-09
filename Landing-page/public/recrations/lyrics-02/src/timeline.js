export const DURATION = 15.10;

export function buildLyrics02Timeline(gsap, { renderer, cfg }) {
  const tl = gsap.timeline({ paused: true });
  const state = { t: 0 };

  tl.to(state, {
    t: DURATION,
    duration: DURATION,
    ease: 'none',
  }, 0);

  function renderAt() {
    renderer.renderAtTime(state.t, cfg);
  }

  return { tl, renderAt };
}
