// particles.js — animated green particle field for home section
(function () {
  const canvas = document.getElementById('particle-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  // Init particles
  function init() {
    particles = [];
    const count = Math.floor((W * H) / 14000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: randomBetween(1, 3.5),
        vx: randomBetween(-0.15, 0.15),
        vy: randomBetween(-0.25, -0.05),
        alpha: randomBetween(0.2, 0.8),
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: randomBetween(0.01, 0.03),
        // square vs circle
        square: Math.random() > 0.6,
      });
    }
  }
  init();
  window.addEventListener('resize', init);

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.pulse += p.pulseSpeed;
      const a = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse));

      if (p.y < -10) { p.y = H + 5; p.x = Math.random() * W; }
      if (p.x < -10) p.x = W + 5;
      if (p.x > W + 10) p.x = -5;

      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = '#00FF1A';
      if (p.square) {
        ctx.fillRect(p.x - p.r / 2, p.y - p.r / 2, p.r, p.r);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();
