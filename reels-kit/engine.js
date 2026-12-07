/* Calcera reel engine: deterministic, time-driven animation helpers.
 * Every frame is a pure function of t (seconds): window.render(t) sets all styles.
 * No timers, no Date.now(), no unseeded randomness, no CSS transitions/animations.
 */
(function () {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, k) => a + (b - a) * k;

  const ease = {
    linear: t => t,
    in2: t => t * t,
    out2: t => 1 - (1 - t) ** 2,
    inOut2: t => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
    in3: t => t ** 3,
    out3: t => 1 - (1 - t) ** 3,
    inOut3: t => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
    in4: t => t ** 4,
    out4: t => 1 - (1 - t) ** 4,
    outExpo: t => (t >= 1 ? 1 : 1 - 2 ** (-10 * t)),
    inExpo: t => (t <= 0 ? 0 : 2 ** (10 * t - 10)),
    inOutExpo: t => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2),
    outBack: (t, s = 1.4) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2,
  };

  /* Closed-form spring step response; t in seconds since start. zeta 0.7-0.85 = premium, 1 = no bounce. */
  function spring(t, zeta = 0.78, omega = 14) {
    if (t <= 0) return 0;
    if (zeta >= 1) return 1 - (1 + omega * t) * Math.exp(-omega * t);
    const wd = omega * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + ((zeta * omega) / wd) * Math.sin(wd * t));
  }

  /* Progress 0..1 of a tween that starts at `start` and lasts `dur`, eased. */
  function p(t, start, dur, e = 'outExpo') {
    const f = typeof e === 'function' ? e : ease[e];
    return f(clamp((t - start) / dur));
  }

  /* Enter/exit envelope: 0 before in, eased to 1, held, eased back to 0 after out. Exits should be 40-50% of entry. */
  function io(t, inAt, inDur, outAt, outDur, eIn = 'outExpo', eOut = 'in3') {
    if (t < outAt || outAt == null) return p(t, inAt, inDur, eIn);
    return 1 - p(t, outAt, outDur, eOut);
  }

  /* Apply a state to an element. Keys: o (opacity), x, y (px), s (scale), sx, sy, r (deg), blur (px), clip (css), vis (bool). */
  function set(el, st) {
    if (typeof el === 'string') el = document.querySelector(el);
    if (!el) return;
    const s = el.style;
    if ('vis' in st) s.visibility = st.vis ? 'visible' : 'hidden';
    if ('o' in st) s.opacity = clamp(st.o).toFixed(4);
    const tf = [];
    if (st.x || st.y) tf.push(`translate3d(${(st.x || 0).toFixed(2)}px,${(st.y || 0).toFixed(2)}px,0)`);
    if (st.s != null && st.s !== 1) tf.push(`scale(${st.s.toFixed(4)})`);
    if (st.sx != null || st.sy != null) tf.push(`scale(${(st.sx ?? 1).toFixed(4)},${(st.sy ?? 1).toFixed(4)})`);
    if (st.r) tf.push(`rotate(${st.r.toFixed(3)}deg)`);
    s.transform = tf.join(' ');
    if ('blur' in st) s.filter = st.blur > 0.05 ? `blur(${st.blur.toFixed(2)}px)` : 'none';
    if ('clip' in st) s.clipPath = st.clip;
    if ('color' in st) s.color = st.color;
    if ('bg' in st) s.background = st.bg;
  }

  /* Wrap each word of an element (keeping inline tags like <span class="hl">) in span.w. Call once at load. */
  function splitWords(el) {
    if (typeof el === 'string') el = document.querySelector(el);
    if (!el || el.dataset.split) return el;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
            else { const w = document.createElement('span'); w.className = 'w'; w.textContent = part; w.style.display = 'inline-block'; frag.appendChild(w); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
    el.dataset.split = '1';
    return el;
  }

  /* Words blur in one by one (no translate). gap 0.06-0.12 s, dur ~0.13-0.2 s. Returns true when all landed. */
  function wordsIn(el, t, start, { gap = 0.07, dur = 0.16, blur = 6, e = 'outExpo', from = 0 } = {}) {
    if (typeof el === 'string') el = document.querySelector(el);
    const ws = el.querySelectorAll('.w');
    ws.forEach((w, i) => {
      const k = p(t, start + i * gap, dur, e);
      set(w, { o: lerp(from, 1, k), blur: (1 - k) * blur });
    });
    return t >= start + (ws.length - 1) * gap + dur;
  }

  /* Words go grey -> white one by one (no movement). */
  function wordsInk(el, t, start, { gap = 0.08, dur = 0.12, fromAlpha = 0.28 } = {}) {
    if (typeof el === 'string') el = document.querySelector(el);
    el.querySelectorAll('.w').forEach((w, i) => set(w, { o: lerp(fromAlpha, 1, p(t, start + i * gap, dur, 'out3')) }));
  }

  /* Whole line blur-out exit (0.13-0.25 s). */
  function blurOut(el, t, start, dur = 0.18) {
    const k = p(t, start, dur, 'in3');
    set(el, { o: 1 - k, blur: k * 8 });
  }

  /* Rolling word (slot machine): cycles through options ~0.1 s each, then lands on the last. */
  function roll(el, t, start, options, step = 0.1) {
    if (typeof el === 'string') el = document.querySelector(el);
    const i = Math.min(options.length - 1, Math.max(0, Math.floor((t - start) / step)));
    if (el.textContent !== options[i]) el.textContent = options[i];
  }

  /* Count a number up between start and start+dur. */
  function count(el, t, start, dur, from, to, fmt = v => Math.round(v).toString()) {
    if (typeof el === 'string') el = document.querySelector(el);
    el.textContent = fmt(lerp(from, to, p(t, start, dur, 'out3')));
  }

  /* Beat grid: time of beat i from an exact BPM and first-beat offset (never accumulate rounded beats). */
  const beat = (i, bpm, offset = 0) => offset + (i * 60) / bpm;
  /* Snap a time to the nearest frame. */
  const frame = (t, fps = 30) => Math.round(t * fps) / fps;

  /* Show exactly one scene: scenes = [[id, start, end], ...]. Returns {id, local} of the active scene. */
  function scenes(t, list) {
    let active = null;
    list.forEach(([id, a, b]) => {
      const on = t >= a && t < b;
      const el = document.getElementById(id);
      if (el) el.style.visibility = on ? 'visible' : 'hidden';
      if (on) active = { id, local: t - a, start: a, end: b };
    });
    return active;
  }

  /* Seeded random for deterministic texture (never Math.random). */
  function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

  /* Query params, e.g. ?hook=2 for trial versions, ?guides=1 for safe-zone overlay. */
  const q = new URLSearchParams(location.search);

  window.E = { clamp, lerp, ease, spring, p, io, set, splitWords, wordsIn, wordsInk, blurOut, roll, count, beat, frame, scenes, rng, q };

  /* Safe-zone overlay for review (?guides=1). Instagram/TikTok/Shorts UI: keep words inside. */
  window.addEventListener('DOMContentLoaded', () => {
    if (q.get('guides') !== '1') return;
    const g = document.createElement('div');
    g.setAttribute('data-deco', '1');
    g.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:9999';
    g.innerHTML = '<svg width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"><path d="M120 288 H888 V840 H780 V1248 H120 Z" fill="none" stroke="#ff2d55" stroke-width="4" stroke-dasharray="14 10"/></svg>';
    (document.getElementById('stage') || document.body).appendChild(g);
  });

  /* Audit used by check: every visible text element with its box, size and opacity. */
  window.__audit = function () {
    const out = [];
    document.querySelectorAll('#stage *').forEach(el => {
      if (el.closest('[data-deco]')) return;
      const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
      if (!own) return;
      let o = 1, e = el;
      while (e && e.id !== 'stage') {
        const cs = getComputedStyle(e);
        if (cs.visibility === 'hidden' || cs.display === 'none') return;
        o *= parseFloat(cs.opacity);
        e = e.parentElement;
      }
      if (o < 0.15) return;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return;
      out.push({ text: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 48), x: r.left, y: r.top, r: r.right, b: r.bottom,
                 fs: parseFloat(getComputedStyle(el).fontSize), o: +o.toFixed(2), deco: !!el.closest('[data-allow-outside]') });
    });
    return out;
  };
})();
