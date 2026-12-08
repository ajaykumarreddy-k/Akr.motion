export const DURATION = 74.87;

const LIGHT = [0.914, 0.914, 0.914];
const DARK = [0.067, 0.067, 0.067];
const WHITE = [1, 1, 1];

export function buildStompTimeline(gsap, { root, gl }) {
  const tl = gsap.timeline({ paused: true });
  const bgSchedule = [];

  function setBg(start, end, mode, solid = LIGHT) {
    bgSchedule.push({ start, end, mode, solid });
  }

  function makeLine(text, { size = 48, color = '#111111', grad = '' } = {}) {
    const el = document.createElement('div');
    el.className = `st-line ${grad}`.trim();
    el.style.fontSize = `${size}px`;
    if (!grad) el.style.color = color;
    el.textContent = text;
    gsap.set(el, { opacity: 0, force3D: true });
    root.appendChild(el);
    return el;
  }

  function stomp(start, end, text, opts = {}) {
    const mode = opts.mode ?? 0;
    const solid = opts.dark ? DARK : LIGHT;
    setBg(start, end, mode, solid);
    const color = opts.color ?? (opts.dark || mode > 0 ? '#FFFFFF' : '#111111');
    const el = makeLine(text, { size: opts.size ?? 54, color, grad: opts.grad ?? '' });
    const dur = end - start;
    tl.set(el, { opacity: 1, scale: opts.scaleFrom ?? 1.28, x: opts.xFrom ?? 0 }, start)
      .to(el, { scale: opts.scaleTo ?? 1.0, x: opts.xTo ?? 0, duration: Math.min(0.24, dur * 0.75), ease: 'power3.out' }, start)
      .set(el, { opacity: 0 }, end);
  }

  function wordSeq(start, end, words, opts = {}) {
    const solid = opts.dark ? DARK : LIGHT;
    setBg(start, end, opts.mode ?? 0, solid);
    const color = opts.color ?? (opts.dark || (opts.mode ?? 0) > 0 ? '#FFFFFF' : '#111111');
    const row = document.createElement('div');
    row.className = `st-line ${opts.grad ?? ''}`.trim();
    row.style.fontSize = `${opts.size ?? 46}px`;
    if (!opts.grad) row.style.color = color;
    gsap.set(row, { opacity: 0, force3D: true });
    const spans = words.map((w) => {
      const sp = document.createElement('span');
      sp.className = 'st-word';
      sp.textContent = w;
      gsap.set(sp, { opacity: 0, y: 8 });
      row.appendChild(sp);
      return sp;
    });
    root.appendChild(row);
    const step = (end - start) * 0.72 / Math.max(1, words.length);
    tl.set(row, { opacity: 1 }, start);
    spans.forEach((sp, i) => {
      tl.to(sp, { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' }, start + i * step);
    });
    tl.set(row, { opacity: 0 }, end);
  }

  function spotlight(start, end, words, opts = {}) {
    setBg(start, end, 0, DARK);
    const row = document.createElement('div');
    row.className = 'st-line';
    row.style.fontSize = `${opts.size ?? 32}px`;
    gsap.set(row, { opacity: 0, force3D: true });
    const spans = words.map((w) => {
      const sp = document.createElement('span');
      sp.className = `st-word ${opts.grad ?? ''}`.trim();
      if (!opts.grad) sp.style.color = opts.color ?? '#FFFFFF';
      sp.textContent = w;
      gsap.set(sp, { opacity: 0.12 });
      row.appendChild(sp);
      return sp;
    });
    root.appendChild(row);
    const step = (end - start) / Math.max(1, words.length);
    tl.set(row, { opacity: 1 }, start);
    spans.forEach((sp, i) => {
      tl.to(sp, { opacity: 1, duration: 0.08 }, start + i * step);
      if (i < spans.length - 1) {
        tl.to(sp, { opacity: 0.12, duration: 0.08 }, start + (i + 1) * step);
      }
    });
    tl.set(row, { opacity: 0 }, end);
  }

  function pan(start, end, text, opts = {}) {
    setBg(start, end, opts.mode ?? 0, opts.dark ? DARK : LIGHT);
    const el = makeLine(text, { size: opts.size ?? 150, color: opts.color ?? '#111111', grad: opts.grad ?? '' });
    tl.set(el, { opacity: 1, x: opts.fromX ?? 420 }, start)
      .to(el, { x: opts.toX ?? -420, duration: end - start, ease: 'none' }, start)
      .set(el, { opacity: 0 }, end);
  }

  // ==================== PART 1: MAIN STOMP (0.00s - 32.30s) ====================
  stomp(0.00, 0.38, 'Hello!', { size: 50, scaleFrom: 1.35 });
  wordSeq(0.38, 1.15, ['This', 'is', 'Stomp.'], { size: 32 });
  stomp(1.15, 1.38, 'Are', { size: 40, scaleFrom: 1.25 });
  wordSeq(1.38, 1.95, ['you', 'ready'], { size: 68 });
  spotlight(1.95, 2.55, ['for', 'a', 'new'], { size: 28 });
  stomp(2.55, 2.95, 'part?', { size: 36, dark: true, scaleFrom: 1.2 });
  wordSeq(2.95, 3.75, ['Even', 'better,', 'faster,', 'smarter.'], { size: 36 });
  stomp(3.75, 4.15, 'Now', { size: 64, dark: true, scaleFrom: 1.25 });
  wordSeq(4.15, 4.95, ['Now', 'just', 'look', 'how'], { size: 30, dark: true });
  stomp(4.95, 5.18, 'cool', { size: 36 });
  stomp(5.18, 5.55, 'these', { size: 36 });
  stomp(5.55, 5.75, 'words', { size: 36 });
  stomp(5.75, 6.12, 'fall', { size: 64, dark: true, scaleFrom: 1.4 });
  stomp(6.12, 6.75, 'into the rhythm', { size: 32, dark: true, scaleFrom: 1.08 });
  stomp(6.75, 7.15, 'Nice, huh?', { size: 62, scaleFrom: 1.15 });
  stomp(7.15, 7.55, "There's more.", { size: 32, scaleFrom: 1.1 });
  stomp(7.55, 7.95, "Don't", { size: 78, dark: true, scaleFrom: 1.2 });
  stomp(7.95, 8.15, 'lose', { size: 30, dark: true });
  stomp(8.15, 8.35, 'your', { size: 30, dark: true });
  stomp(8.35, 8.55, 'time!', { size: 30, dark: true });
  wordSeq(8.55, 8.95, ['Just', 'feel', 'it.'], { size: 30, dark: true });
  stomp(8.95, 9.35, "That's", { size: 52, dark: true });
  stomp(9.35, 9.55, 'the', { size: 72, dark: true });
  pan(9.55, 9.95, 'speed.', { size: 96, fromX: 90, toX: -120 });
  stomp(9.95, 10.15, 'Fast', { size: 32, dark: true });
  stomp(10.15, 10.55, 'kinetic', { size: 32, dark: true });
  stomp(10.55, 10.95, 'typography', { size: 46 });
  stomp(10.95, 11.15, 'for', { size: 30 });
  stomp(11.15, 11.35, 'your', { size: 30 });
  stomp(11.35, 11.75, 'product.', { size: 52, dark: true });
  stomp(11.75, 12.15, 'Simple and', { size: 28, dark: true });
  stomp(12.15, 12.35, 'stylish', { size: 28, dark: true });
  stomp(12.35, 12.75, 'animation...', { size: 28, dark: true, scaleFrom: 1.05 });
  stomp(12.75, 12.95, 'Oh,', { size: 52, dark: true });
  stomp(12.95, 13.35, 'wait.', { size: 76, dark: true, scaleFrom: 1.15 });
  wordSeq(13.35, 14.35, ['Not', 'too', 'fast?'], { size: 46 });
  wordSeq(14.35, 15.15, ['Ok,', "let's", 'speed', 'up!'], { size: 38, dark: true });
  stomp(15.15, 15.55, 'Just', { size: 84, scaleFrom: 1.25 });
  stomp(15.55, 15.95, 'paste', { size: 28 });
  stomp(15.95, 16.15, 'all', { size: 28 });
  stomp(16.15, 16.35, 'text', { size: 28 });
  stomp(16.35, 16.75, 'into', { size: 28 });
  stomp(16.75, 16.95, 'one', { size: 28 });
  stomp(16.95, 17.15, 'layer', { size: 28 });
  stomp(17.15, 17.55, 'and', { size: 28 });
  stomp(17.55, 17.75, 'Boom!', { size: 58, scaleFrom: 1.2 });
  stomp(17.75, 18.15, 'Your', { size: 56 });
  stomp(18.15, 18.35, 'intro', { size: 28 });
  stomp(18.35, 18.55, 'is', { size: 28 });
  stomp(18.55, 18.75, 'done!', { size: 28 });
  stomp(18.75, 18.95, 'Yes!', { size: 56, scaleFrom: 1.25 });
  stomp(18.95, 19.35, 'That simple!', { size: 84, dark: true, scaleFrom: 1.1 });
  stomp(19.35, 19.75, 'And', { size: 42 });
  stomp(19.75, 19.95, 'there', { size: 28 });
  stomp(19.95, 20.55, 'are also', { size: 28 });
  stomp(20.55, 20.95, 'versions', { size: 28 });
  stomp(20.95, 21.35, 'for', { size: 28 });
  stomp(21.35, 21.55, 'social', { size: 28 });
  stomp(21.55, 21.95, 'networks', { size: 28 });
  wordSeq(21.95, 22.35, ['What', 'else', 'is', 'needed?'], { size: 42 });
  stomp(22.35, 22.75, 'What else is needed?', { size: 40, dark: true });
  stomp(22.75, 23.15, 'Gradients?', { size: 56, grad: 'grad-purple', scaleFrom: 1.2 });
  stomp(23.15, 23.55, 'Sure.', { size: 28, grad: 'grad-purple' });
  stomp(23.55, 23.75, 'They', { size: 28, grad: 'grad-purple' });
  stomp(23.75, 23.95, 'are', { size: 28, grad: 'grad-purple' });
  stomp(23.95, 24.35, 'here', { size: 28, grad: 'grad-cyan' });
  wordSeq(24.35, 24.75, ['No', 'plugins.'], { size: 54 });
  stomp(24.75, 25.15, 'Eleven', { size: 30, dark: true });
  stomp(25.15, 25.35, 'placeholders', { size: 30, dark: true });
  stomp(25.35, 25.75, 'and', { size: 30, dark: true });
  stomp(25.75, 25.95, 'three', { size: 30, dark: true });
  stomp(25.95, 26.15, 'timing', { size: 30, dark: true });
  stomp(26.15, 26.35, 'versions', { size: 30, dark: true });
  stomp(26.35, 26.55, 'Cool,', { size: 132, scaleFrom: 1.15 });
  stomp(26.55, 27.15, 'Cool, yeah?', { size: 46 });
  spotlight(27.15, 28.55, ['There', 'is', 'no', 'time', 'to', 'explain!'], { size: 28 });
  wordSeq(28.55, 29.55, ['Just', 'go', 'buy', 'it'], { size: 28 });
  pan(29.55, 30.35, 'buy it now on', { size: 120, fromX: 360, toX: -480 });
  stomp(30.35, 32.30, 'videohive.net', { size: 28 });

  // ==================== PART 2: 18-SECOND VERSION (32.30s - 51.10s) ====================
  stomp(32.30, 34.15, '18-second version.', { size: 28, dark: true, scaleFrom: 1.05 });
  stomp(34.15, 34.55, 'Hello!', { size: 46, grad: 'grad-purple', scaleFrom: 1.25 });
  stomp(34.55, 34.95, "It's a", { size: 28, grad: 'grad-coral' });
  stomp(34.95, 35.15, 'Stomp', { size: 28, grad: 'grad-purple' });
  stomp(35.15, 35.35, 'and', { size: 28, grad: 'grad-coral' });
  stomp(35.35, 35.55, 'this', { size: 28, grad: 'grad-coral' });
  stomp(35.55, 35.95, 'is', { size: 28, grad: 'grad-coral' });
  stomp(35.95, 36.15, 'the', { size: 28, grad: 'grad-coral' });
  stomp(36.15, 36.35, 'second', { size: 28, grad: 'grad-purple' });
  stomp(36.35, 36.75, 'version', { size: 48, grad: 'grad-purple' });
  stomp(36.75, 36.95, 'of', { size: 52, grad: 'grad-coral' });
  stomp(36.95, 37.35, 'the', { size: 28, grad: 'grad-coral' });
  stomp(37.35, 37.55, 'timing.', { size: 28, grad: 'grad-coral' });
  stomp(37.55, 37.75, 'It', { size: 28, grad: 'grad-coral' });
  stomp(37.75, 37.95, 'lasts', { size: 54, grad: 'grad-cyan' });
  stomp(37.95, 38.35, '18 seconds', { size: 92, mode: 1, color: '#FFFFFF', scaleFrom: 1.15 });
  stomp(38.35, 38.75, 'and', { size: 40, grad: 'grad-purple' });
  stomp(38.75, 38.95, 'has', { size: 28, grad: 'grad-purple' });
  stomp(38.95, 39.35, '56 words.', { size: 28, grad: 'grad-purple' });
  stomp(39.35, 39.95, 'Furthermore,', { size: 28, grad: 'grad-purple' });
  stomp(39.95, 40.15, 'check', { size: 28, grad: 'grad-purple' });
  stomp(40.15, 40.55, 'out', { size: 28, grad: 'grad-purple' });
  stomp(40.55, 40.75, 'how', { size: 28, grad: 'grad-purple' });
  wordSeq(40.75, 41.35, ['cool', 'the', 'colors', 'look!'], { size: 38 });
  stomp(41.35, 41.75, 'cool the colors look!', { size: 38, mode: 2, color: '#FDBA74' });
  stomp(41.75, 42.15, 'Awesome.', { size: 54, grad: 'grad-purple', scaleFrom: 1.15 });
  stomp(42.15, 42.55, 'Gradients', { size: 28, grad: 'grad-purple' });
  stomp(42.55, 42.75, 'can', { size: 28, grad: 'grad-coral' });
  stomp(42.75, 42.95, 'be', { size: 28, grad: 'grad-purple' });
  stomp(42.95, 43.15, 'changed', { size: 28, grad: 'grad-cyan' });
  stomp(43.15, 43.75, "It's simple", { size: 56, mode: 3, color: '#FFFFFF', scaleFrom: 1.12 });
  stomp(43.75, 44.15, 'Use', { size: 28, dark: true, grad: 'grad-cyan' });
  stomp(44.15, 44.35, 'color', { size: 28, dark: true, grad: 'grad-cyan' });
  stomp(44.35, 44.75, 'presets,', { size: 28, dark: true, grad: 'grad-cyan' });
  stomp(44.75, 44.95, 'or', { size: 28, dark: true, grad: 'grad-cyan' });
  stomp(44.95, 45.15, 'your', { size: 28, dark: true, grad: 'grad-cyan' });
  stomp(45.15, 45.35, 'own!', { size: 28, dark: true, grad: 'grad-cyan' });
  stomp(45.35, 46.15, 'Nice, yeah?', { size: 68, mode: 4, color: '#FFFFFF', scaleFrom: 1.25 });
  spotlight(46.15, 47.55, ['Now', "you're", 'all', 'set', 'to', 'create'], { size: 28, grad: 'grad-coral' });
  wordSeq(47.55, 48.55, ['the', 'coolest', 'text', 'intro'], { size: 28, grad: 'grad-purple' });
  pan(48.55, 49.35, 'text intro for your', { size: 118, grad: 'grad-coral', fromX: 380, toX: -480 });
  stomp(49.35, 51.15, 'product.', { size: 28, grad: 'grad-purple' });

  // ==================== PART 3: 10-SECOND VERSION (51.15s - 62.75s) ====================
  stomp(51.15, 52.95, '10-second version.', { size: 28, dark: true });
  stomp(52.95, 53.75, 'Hello!', { size: 64, scaleFrom: 1.25 });
  stomp(53.75, 53.95, 'Long', { size: 28 });
  stomp(53.95, 54.15, 'time', { size: 28 });
  stomp(54.15, 54.35, 'no', { size: 28 });
  stomp(54.35, 54.75, 'see', { size: 28 });
  wordSeq(54.75, 55.15, ['This', 'is'], { size: 54, mode: 5, color: '#FFFFFF' });
  stomp(55.15, 55.55, 'the', { size: 28, dark: true });
  stomp(55.55, 55.95, 'third', { size: 28, dark: true });
  stomp(55.95, 56.15, 'version', { size: 28, dark: true });
  stomp(56.15, 56.35, 'of', { size: 28, dark: true });
  stomp(56.35, 56.55, 'timing,', { size: 28, dark: true });
  stomp(56.55, 56.75, 'the', { size: 28, dark: true });
  stomp(56.75, 57.55, 'Shortest one.', { size: 54, mode: 6, color: '#111111', scaleFrom: 1.9 });
  spotlight(57.55, 58.95, ['If', 'you', 'have', 'something', 'to', 'say'], { size: 28 });
  wordSeq(58.95, 59.95, ['quickly,', 'this', 'is', 'what'], { size: 28 });
  pan(59.95, 60.95, 'is what you need', { size: 118, fromX: 380, toX: -480 });
  stomp(60.95, 62.75, 'videohive.net', { size: 28 });

  // ==================== PART 4: SOCIAL MEDIA VERSIONS (62.75s - 74.87s) ====================
  stomp(62.75, 64.55, 'Social media versions.', { size: 28, dark: true });

  // 3-Up Social Media Trio (64.55s - 74.87s)
  setBg(64.55, DURATION, 0, WHITE);
  const trio = document.createElement('div');
  trio.className = 'trio-wrap';
  gsap.set(trio, { opacity: 0 });
  root.appendChild(trio);

  const specs = [
    { label: '1080x1920', w: 230, h: 410 },
    { label: '1080x1350', w: 230, h: 288 },
    { label: '1080x1080', w: 230, h: 230 },
  ];
  const boxes = specs.map((sp) => {
    const col = document.createElement('div');
    col.className = 'trio-col';
    const box = document.createElement('div');
    box.className = 'trio-box';
    box.style.width = `${sp.w}px`;
    box.style.height = `${sp.h}px`;
    const txt = document.createElement('div');
    txt.style.fontWeight = '700';
    txt.style.letterSpacing = '-0.03em';
    txt.style.fontSize = '22px';
    box.appendChild(txt);
    const lbl = document.createElement('div');
    lbl.className = 'trio-label';
    lbl.textContent = sp.label;
    col.appendChild(box);
    col.appendChild(lbl);
    trio.appendChild(col);
    return { box, txt };
  });

  const trioBeats = [
    [64.55, 65.15, 'Hello!', false, 24],
    [65.15, 65.35, 'Long', false, 15],
    [65.35, 65.75, 'time', false, 15],
    [65.75, 65.95, 'no', false, 15],
    [65.95, 66.15, 'see', false, 15],
    [66.15, 66.55, 'This is', true, 24],
    [66.55, 66.95, 'the', true, 15],
    [66.95, 67.35, 'third', true, 15],
    [67.35, 67.55, 'version', true, 15],
    [67.55, 67.75, 'of', true, 15],
    [67.75, 67.95, 'timing,', true, 15],
    [67.95, 68.35, 'the', true, 15],
    [68.35, 68.95, 'Shortest one.', false, 26],
    [68.95, 69.15, 'if', true, 15],
    [69.15, 69.55, 'you', true, 15],
    [69.55, 69.75, 'have', true, 15],
    [69.75, 69.95, 'something', true, 15],
    [69.95, 70.15, 'to', true, 15],
    [70.15, 70.35, 'say', true, 15],
    [70.35, 71.35, 'quickly, this is what', false, 15],
    [71.35, 71.75, 'is what', false, 36],
    [71.75, 72.15, 'you', false, 36],
    [72.15, 72.35, 'need', false, 36],
    [72.35, DURATION, 'videohive.net', false, 15],
  ];

  tl.set(trio, { opacity: 1 }, 64.55);

  function renderBackground(t) {
    if (t >= 64.55) {
      const beat = trioBeats.find(([s, e]) => t >= s && t < e) || trioBeats[trioBeats.length - 1];
      const [, , label, isDark, fz] = beat;
      boxes.forEach(({ box, txt }) => {
        box.style.background = isDark ? '#111111' : '#E9E9E9';
        txt.style.color = isDark ? '#FFFFFF' : '#111111';
        txt.style.fontSize = `${fz}px`;
        txt.textContent = label;
      });
    }
    const item = bgSchedule.find((b) => t >= b.start && t < b.end) || bgSchedule[bgSchedule.length - 1];
    if (!item) return;
    gl.render({ mode: item.mode, solid: item.solid, time: t });
  }

  return { tl, renderBackground };
}
