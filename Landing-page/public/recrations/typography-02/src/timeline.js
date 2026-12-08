function hexToRgb01(hex) {
  const clean = String(hex || '#111111').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  return [
    parseInt(full.slice(0, 2), 16) / 255,
    parseInt(full.slice(2, 4), 16) / 255,
    parseInt(full.slice(4, 6), 16) / 255,
  ];
}

const BG_MODE_MAP = {
  light: 0,
  dark: 0,
  fluid1: 1,
  fluid2: 2,
  fluid3: 3,
  fluid4: 4,
  arch1: 5,
  arch2: 6,
};

export function buildCustomizableTimeline(gsap, { root, gl, cfg }) {
  const tl = gsap.timeline({ paused: true });
  const bgSchedule = [];
  const { theme, beats } = cfg;
  const scale = Number(theme.textScale) || 1.38;
  const lightRgb = hexToRgb01(theme.lightBg);
  const darkRgb = hexToRgb01(theme.darkBg);

  let curT = 0;

  for (const beat of beats) {
    const dur = Math.max(0.2, Number(beat.duration) || 0.5);
    const start = curT;
    const end = curT + dur;
    const fontSize = Math.round((Number(beat.size) || 54) * scale);

    // Determine effective BG mode & text color
    const isMediaBg = theme.bgOverride === 'image' || theme.bgOverride === 'video';
    const effBg = theme.bgOverride === 'auto' ? beat.bg : theme.bgOverride.replace('shader', 'fluid');
    const isDarkTextBg = effBg === 'light' || effBg === 'arch2';
    const textColor = isMediaBg ? theme.darkInk : (isDarkTextBg ? theme.lightInk : theme.darkInk);
    const mode = isMediaBg ? -1 : (BG_MODE_MAP[effBg] ?? 0);
    const solid = effBg === 'dark' ? darkRgb : lightRgb;
    bgSchedule.push({ start, end, mode, solid });

    const words = String(beat.text || '').trim().split(/\s+/).filter(Boolean);

    if (beat.anim === 'words' && words.length > 1) {
      const row = document.createElement('div');
      row.className = `st-line ${beat.grad ? 'st-grad' : ''}`.trim();
      row.style.fontSize = `${fontSize}px`;
      if (!beat.grad) row.style.color = textColor;
      gsap.set(row, { opacity: 0, force3D: true });
      const spans = words.map((w) => {
        const sp = document.createElement('span');
        sp.className = 'st-word';
        sp.textContent = w;
        gsap.set(sp, { opacity: 0, y: 10 });
        row.appendChild(sp);
        return sp;
      });
      root.appendChild(row);
      const step = (dur * 0.72) / words.length;
      tl.set(row, { opacity: 1 }, start);
      spans.forEach((sp, i) => {
        tl.to(sp, { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' }, start + i * step);
      });
      tl.set(row, { opacity: 0 }, end);
    } else if (beat.anim === 'spotlight' && words.length > 1) {
      const row = document.createElement('div');
      row.className = 'st-line';
      row.style.fontSize = `${fontSize}px`;
      gsap.set(row, { opacity: 0, force3D: true });
      const spans = words.map((w) => {
        const sp = document.createElement('span');
        sp.className = `st-word ${beat.grad ? 'st-grad' : ''}`.trim();
        if (!beat.grad) sp.style.color = textColor;
        sp.textContent = w;
        gsap.set(sp, { opacity: 0.14 });
        row.appendChild(sp);
        return sp;
      });
      root.appendChild(row);
      const step = dur / words.length;
      tl.set(row, { opacity: 1 }, start);
      spans.forEach((sp, i) => {
        tl.to(sp, { opacity: 1, duration: 0.08 }, start + i * step);
        if (i < spans.length - 1) tl.to(sp, { opacity: 0.14, duration: 0.08 }, start + (i + 1) * step);
      });
      tl.set(row, { opacity: 0 }, end);
    } else if (beat.anim === 'pan') {
      const el = document.createElement('div');
      el.className = `st-line ${beat.grad ? 'st-grad' : ''}`.trim();
      el.style.fontSize = `${fontSize}px`;
      if (!beat.grad) el.style.color = textColor;
      el.textContent = beat.text;
      gsap.set(el, { opacity: 0, force3D: true });
      root.appendChild(el);
      tl.set(el, { opacity: 1, x: 420 }, start)
        .to(el, { x: -420, duration: dur, ease: 'none' }, start)
        .set(el, { opacity: 0 }, end);
    } else {
      // 'stomp'
      const el = document.createElement('div');
      el.className = `st-line ${beat.grad ? 'st-grad' : ''}`.trim();
      el.style.fontSize = `${fontSize}px`;
      if (!beat.grad) el.style.color = textColor;
      el.textContent = beat.text;
      gsap.set(el, { opacity: 0, force3D: true });
      root.appendChild(el);
      tl.set(el, { opacity: 1, scale: 1.26 }, start)
        .to(el, { scale: 1.0, duration: Math.min(0.24, dur * 0.75), ease: 'power3.out' }, start)
        .set(el, { opacity: 0 }, end);
    }

    curT = end;
  }

  function renderBackground(t) {
    const item = bgSchedule.find((b) => t >= b.start && t < b.end) || bgSchedule[bgSchedule.length - 1];
    if (!item) return;
    gl.render({ mode: item.mode, solid: item.solid, time: t });
  }

  return { tl, renderBackground, duration: curT };
}
