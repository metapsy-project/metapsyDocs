// ==========================================================================
// Homepage hero "text flow" (layouts/partials/banner.html).
//
// Lanes of real text from the documentation (sentences + inline code names,
// gathered at build time into #hero-flow-corpus) drift slowly left → right
// behind the hero (full width). At rest it reads as an abstract texture: every
// word is very faint, and soft diagonal waves of brightness travel through the
// lanes so patterns rather than sentences catch the eye. Near the heading and
// search the text fades out; under the mouse it becomes readable.
//
// - one alpha per word (not per character) keeps it to a few hundred
//   fillText calls per frame; 30 fps on desktop (≈20 fps and
//   fewer lanes on touch / data-saver), paused while the hero is off screen
//   or the page is scrolling
// - prefers-reduced-motion: a still field; the cursor light still responds
// - colours per theme from CSS custom properties on the hero (--flow-*)
// ==========================================================================

(function () {
  const canvas = document.querySelector(".hero-flow");
  const source = document.getElementById("hero-flow-corpus");
  if (!canvas || !canvas.getContext || !source) return;

  let corpus;
  try {
    corpus = JSON.parse(source.textContent);
  } catch (e) {
    return;
  }
  const clean = (s) =>
    String(s)
      .replace(/`/g, "")
      .replace(/[\p{Extended_Pictographic}\uFE0F\u2013\u2014]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  const TEXT = (corpus.text || []).map(clean).filter(Boolean);
  const CODE = [...new Set((corpus.code || []).map(clean).filter(Boolean))];
  if (!TEXT.length) return;

  const hero = canvas.parentElement;
  // desynchronized: let the browser composite without waiting on the main thread
  const ctx =
    canvas.getContext("2d", { alpha: true, desynchronized: true }) ||
    canvas.getContext("2d");
  const data = canvas.dataset;

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const lowPower = !finePointer.matches || !!(navigator.connection && navigator.connection.saveData);
  // Cap the slow drift even on high-refresh displays.
  const FRAME_MS = lowPower ? 50 : 1000 / 30;

  const FONT_PX = 11;
  const FONT = FONT_PX + "px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  const ROW = lowPower ? 22 : 18; // lane spacing (px)
  const RADIUS = 190; // cursor light radius (px)
  const EDGE = 48; // px over which text fades in / out at the left/right edges

  // Colours come from CSS custom properties on the hero (css/docs-modern.css),
  // one set per theme; re-read whenever the theme class on <html> changes.
  const palette = {};
  function readPalette() {
    const cs = getComputedStyle(hero);
    const rgb = (name, fallback) => {
      const v = cs.getPropertyValue(name).split(",").map((n) => parseFloat(n));
      return v.length === 3 && v.every((n) => !isNaN(n)) ? v : fallback;
    };
    const num = (name, fallback) => {
      const v = parseFloat(cs.getPropertyValue(name));
      return isNaN(v) ? fallback : v;
    };
    palette.prose = rgb("--flow-prose", [178, 222, 226]); // resting text
    palette.code = rgb("--flow-code", [126, 186, 232]); // inline code names
    palette.light = rgb("--flow-light", [214, 238, 240]); // words in the cursor light
    palette.glow = rgb("--flow-glow", [94, 186, 189]); // the cursor's soft halo
    palette.alpha = num("--flow-alpha", 1);
    palette.cap = num("--flow-cap", 0.62);
  }

  const ZONE_TEXT = data.flowZoneText || "";
  const ZONE_BOX = data.flowZoneBox || "";
  let zoneFade = 100;

  let w = 0;
  let h = 0;
  let lanes = [];
  let zones = []; // soft exclusion around heading + search
  let running = false;
  let inView = true;
  let frameId;
  let scrolling = false;
  let scrollResumeTimer = 0;
  const SCROLL_IDLE_MS = 140;
  let last = 0;
  let time = Math.random() * 100; // seconds, drives the brightness waves
  const pointer = { x: 0, y: 0, active: false, glow: 0 };

  const rand = (a, b) => a + Math.random() * (b - a);
  /** Draws at random, but uses every entry once before one comes again. */
  const drawer = (list) => {
    let rest = [];
    return () => {
      if (!rest.length) rest = list.slice();
      return rest.splice((Math.random() * rest.length) | 0, 1)[0];
    };
  };
  const nextText = drawer(TEXT);
  const nextCode = drawer(CODE);
  const widthCache = new Map();
  const measure = (s) => {
    let v = widthCache.get(s);
    if (v === undefined) {
      v = ctx.measureText(s).width;
      widthCache.set(s, v);
    }
    return v;
  };

  /** One run of text: its words with offsets, so each word gets its own alpha. */
  function makeItem(kind) {
    const str = kind === "code" ? nextCode() : nextText();
    const words = [];
    let x = 0;
    const space = measure(" ");
    for (const word of str.split(" ")) {
      const ww = measure(word);
      words.push({ t: word, x, w: ww });
      x += ww + space;
    }
    return { kind, words, w: Math.max(0, x - space), x: 0 };
  }

  function nextItem(lane) {
    const kind = CODE.length && Math.random() < lane.codeShare ? "code" : "text";
    return makeItem(kind);
  }

  function makeLane(y) {
    const sparse = Math.random() < 0.3;
    return {
      y,
      speed: rand(9, 30), // px per second, always left → right
      base: rand(0.08, 0.16), // resting brightness of this lane
      phase: rand(0, Math.PI * 2),
      gapMin: sparse ? 90 : 18,
      gapMax: sparse ? 320 : 70,
      codeShare: rand(0.1, 0.35),
      items: [],
    };
  }

  /** Fill a lane from the right edge leftwards, so it starts full. */
  function fillLane(lane) {
    let x = w + rand(0, 200);
    while (x > -40) {
      const it = nextItem(lane);
      x -= it.w;
      it.x = x;
      lane.items.unshift(it);
      x -= rand(lane.gapMin, lane.gapMax);
    }
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = FONT;
    widthCache.clear();
    measureZone();
    lanes = [];
    for (let y = ROW * 0.75; y < h; y += ROW) {
      const lane = makeLane(y);
      fillLane(lane);
      lanes.push(lane);
    }
  }

  function measureZone() {
    const hr = hero.getBoundingClientRect();
    // On phones both elements span the screen. Leave visible lanes above
    // and below them while keeping moving words clear of the controls.
    const pad = w < 768 ? 12 : 40;
    zoneFade = w < 768 ? 32 : 100;
    const textRect = (el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getBoundingClientRect();
    };
    const all = (sel) => (sel ? [...hero.querySelectorAll(sel)] : []);
    const rects = [
      ...all(ZONE_TEXT).map(textRect),
      ...all(ZONE_BOX).map((el) => el.getBoundingClientRect()),
    ].filter((r) => r.width && r.height);
    // one soft hole per element so left & right of the centered copy stay alive
    zones = rects.map((r) => ({
      x0: r.left - hr.left - pad,
      x1: r.right - hr.left + pad,
      y0: r.top - hr.top - pad,
      y1: r.bottom - hr.top + pad,
    }));
  }

  /** 1 for a word touching a heading / search block, blending to 0 around it. */
  function zoneWeight(x, width, y) {
    let max = 0;
    for (const zone of zones) {
      const dx = Math.max(zone.x0 - x - width, 0, x - zone.x1);
      const dy = Math.max(zone.y0 - y, 0, y - zone.y1);
      max = Math.max(max, Math.max(0, 1 - Math.hypot(dx, dy) / zoneFade));
    }
    return max;
  }

  /** Slow diagonal waves of brightness: mostly dim, with soft bright bands. */
  function wave(x, y, phase) {
    const a = 0.5 + 0.5 * Math.sin(x * 0.0045 - time * 0.32 + y * 0.011 + phase * 0.35);
    const b = 0.5 + 0.5 * Math.sin(x * 0.0021 + time * 0.17 - y * 0.007 + phase);
    const v = a * 0.65 + b * 0.35;
    return 0.3 + 0.9 * v * v;
  }

  function draw(dt, advance = true) {
    ctx.clearRect(0, 0, w, h);
    if (advance) time += dt;

    const target = pointer.active ? 1 : 0;
    pointer.glow += (target - pointer.glow) * Math.min(1, dt * 6 || 1);
    const glow = pointer.glow;

    if (glow > 0.01) {
      const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, RADIUS * 1.4);
      const [gr, gg, gb] = palette.glow;
      g.addColorStop(0, `rgba(${gr}, ${gg}, ${gb}, ${0.05 * glow})`);
      g.addColorStop(1, `rgba(${gr}, ${gg}, ${gb}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(pointer.x - RADIUS * 1.4, pointer.y - RADIUS * 1.4, RADIUS * 2.8, RADIUS * 2.8);
    }

    ctx.font = FONT;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    for (const lane of lanes) {
      if (advance) {
        const dx = lane.speed * dt;
        for (const it of lane.items) it.x += dx;
        // drop runs that left on the right, add new ones on the left
        while (lane.items.length && lane.items[lane.items.length - 1].x > w + 20) lane.items.pop();
        const first = lane.items[0];
        const room = first ? first.x : w;
        if (room > lane.gapMin) {
          const gap = rand(lane.gapMin, lane.gapMax);
          if (room > gap) {
            const it = nextItem(lane);
            it.x = (first ? first.x : 0) - gap - it.w;
            lane.items.unshift(it);
          }
        }
      }

      const y = lane.y;
      for (const it of lane.items) {
        if (it.x > w || it.x + it.w < 0) continue;
        const rgb = it.kind === "code" ? palette.code : palette.prose;
        const LIGHT_RGB = palette.light;
        const boost = it.kind === "code" ? 1.25 : 1;
        for (const word of it.words) {
          const x = it.x + word.x;
          if (x > w || x + word.w < 0) continue;
          const cx = x + word.w / 2;
          const edge = Math.min(1, cx / EDGE, (w - cx) / EDGE);
          if (edge <= 0) continue;
          const calm = 1 - 0.92 * zoneWeight(x, word.w, y);
          let a = lane.base * palette.alpha * boost * wave(cx, y, lane.phase) * calm * edge;
          let light = 0;
          if (glow > 0.01) {
            const d = Math.hypot(cx - pointer.x, y - pointer.y);
            if (d < RADIUS) {
              light = (1 - d / RADIUS) * glow;
              a += light * light * 0.5 * (0.35 + 0.65 * calm) * edge;
            }
          }
          if (a < 0.012) continue;
          const t = Math.min(1, light * 1.4);
          const r = Math.round(rgb[0] + (LIGHT_RGB[0] - rgb[0]) * t);
          const g = Math.round(rgb[1] + (LIGHT_RGB[1] - rgb[1]) * t);
          const b = Math.round(rgb[2] + (LIGHT_RGB[2] - rgb[2]) * t);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(a, palette.cap)})`;
          ctx.fillText(word.t, x, y);
        }
      }
    }
  }

  function frame(now) {
    if (!running) return;
    frameId = requestAnimationFrame(frame);
    if (now - last < FRAME_MS - 1) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    draw(dt);
  }

  function start() {
    if (running || !inView || scrolling) return;
    running = true;
    last = performance.now();
    frameId = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(frameId);
    running = false;
  }

  /** Reduced motion: no loop, just redraw when something changes. */
  function update() {
    if (reduceMotion.matches) {
      stop();
      draw(0.016, false);
      if (Math.abs((pointer.active ? 1 : 0) - pointer.glow) > 0.01) requestAnimationFrame(update);
    } else {
      start();
    }
  }

  // Pause the canvas loop while the page scrolls; resume shortly after idle
  window.addEventListener(
    "scroll",
    () => {
      if (reduceMotion.matches || !inView) return;
      scrolling = true;
      stop();
      clearTimeout(scrollResumeTimer);
      scrollResumeTimer = setTimeout(() => {
        scrolling = false;
        if (inView) update();
      }, SCROLL_IDLE_MS);
    },
    { passive: true }
  );

  hero.addEventListener("pointermove", (e) => {
    if (!finePointer.matches) return;
    const rect = hero.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
    if (reduceMotion.matches) update();
  });
  hero.addEventListener("pointerleave", () => {
    pointer.active = false;
    if (reduceMotion.matches) update();
  });

  const redraw = () => {
    resize();
    draw(0, false);
  };
  if ("ResizeObserver" in window) new ResizeObserver(redraw).observe(hero);
  else window.addEventListener("resize", redraw);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) update();
      else stop();
    }).observe(hero);
  }

  reduceMotion.addEventListener?.("change", update);
  // light / dark toggle: new colours at once (also when the loop is paused)
  new MutationObserver(() => {
    readPalette();
    draw(0, false);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  document.fonts?.ready.then(redraw);

  readPalette();
  resize();
  update();
})();
