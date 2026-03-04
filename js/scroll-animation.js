// scroll-animation.js
// Drives the frame-by-frame canvas in #home section only.
// ─────────────────────────────────────────────────────────

(function () {

  // ── CONFIG ──────────────────────────────────────
  const TOTAL_FRAMES = 238;       // number of images (002 → 239)
  const FRAME_START  = 2;         // first file index
  const FRAME_PAD    = 3;         // pad to 3 digits: 002
  const FRAME_DIR    = 'Frames1'; // folder relative to index.html
  const FRAME_EXT    = 'jpg';
  const CANVAS_W     = 1920;
  const CANVAS_H     = 1080;
  // ────────────────────────────────────────────────

  const canvas  = document.getElementById('frame-canvas');
  const ctx     = canvas.getContext('2d');
  const overlay = document.getElementById('home-overlay');
  const dimEl      = document.getElementById('home-dim');
  const scrollCue  = document.getElementById('scroll-cue');
  const frameNum   = document.getElementById('frame-num');
  const progressFill = document.getElementById('home-progress');
  const pctLabel   = document.getElementById('home-pct');
  const section    = document.getElementById('scroll-section');

  // ── HiDPI / Retina ──────────────────────────────
  const dpr = window.devicePixelRatio || 1;
  canvas.width  = CANVAS_W * dpr;
  canvas.height = CANVAS_H * dpr;
  canvas.style.width  = CANVAS_W + 'px';
  canvas.style.height = CANVAS_H + 'px';
  ctx.scale(dpr, dpr);

  // ── Loading overlay (injected) ───────────────────
  const loadEl = document.createElement('div');
  loadEl.id = 'loading-overlay';
  loadEl.innerHTML = `
    <div class="loading-pct" id="load-big">0%</div>
    <div class="loading-bar-bg"><div class="loading-bar-fill" id="load-bar"></div></div>
    <div class="loading-label">Loading frames…</div>
  `;
  document.getElementById('sticky-wrap').appendChild(loadEl);
  const loadBig = document.getElementById('load-big');
  const loadBar = document.getElementById('load-bar');

  // ── Helpers ─────────────────────────────────────
  function pad(n, len) { return String(n).padStart(len, '0'); }
  function src(i) { return `${FRAME_DIR}/ezgif-frame-${pad(i + FRAME_START, FRAME_PAD)}.${FRAME_EXT}`; }

  // ── Preload ─────────────────────────────────────
  const frames = new Array(TOTAL_FRAMES);
  let loaded = 0, allDone = false;

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const img = new Image();
    img.onload = img.onerror = function () {
      loaded++;
      const pct = Math.round((loaded / TOTAL_FRAMES) * 100);
      if (loadBar) loadBar.style.width = pct + '%';
      if (loadBig) loadBig.textContent = pct + '%';
      if (loaded === TOTAL_FRAMES && !allDone) {
        allDone = true;
        loadEl.classList.add('done');
        setTimeout(() => loadEl.remove(), 700);
        drawFrame(0);
      }
    };
    img.src = src(i);
    frames[i] = img;
  }

  // ── Draw ────────────────────────────────────────
  function drawFrame(index) {
    const img = frames[index];
    if (!img || !img.complete || !img.naturalWidth) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
  }

  // ── Scroll driver ────────────────────────────────
  let lastFrame = -1, ticking = false;

  function update() {
    ticking = false;
    if (!allDone) return;

    const scrolled  = Math.max(0, window.scrollY - section.offsetTop);
    const maxScroll = section.offsetHeight - window.innerHeight;
    const progress  = Math.min(1, scrolled / maxScroll);
    const fi        = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));

    // Progress bar
    const pct = Math.round(progress * 100);
    if (progressFill) progressFill.style.height = pct + '%';
    if (pctLabel)     pctLabel.textContent = pct + '%';
    if (frameNum)     frameNum.textContent  = String(fi).padStart(3, '0');

    // Dim overlay: starts dark (0.72), fades to 0 over first 30% of scroll
    // so animation glows through as user scrolls
    if (dimEl) {
      const dimOpacity = Math.max(0, 0.72 * (1 - progress / 0.3));
      dimEl.style.opacity = dimOpacity;
    }

    // Hide text overlay & scroll cue once user scrolls past 15%
    if (progress > 0.15) {
      if (overlay)   overlay.classList.add('hidden');
      if (scrollCue) scrollCue.classList.add('hidden');
    } else {
      if (overlay)   overlay.classList.remove('hidden');
      if (scrollCue) scrollCue.classList.remove('hidden');
    }

    if (fi !== lastFrame) {
      lastFrame = fi;
      drawFrame(fi);
    }
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });

})();