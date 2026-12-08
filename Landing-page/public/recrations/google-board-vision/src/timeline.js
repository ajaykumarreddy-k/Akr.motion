export const DURATION = 20.20;

export function buildGoogleBoardTimeline(gsap, { renderer, cfg }) {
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
