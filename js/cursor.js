// cursor.js
(function () {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mx = -100, my = -100;
  let rx = -100, ry = -100;
  let visible = false;

  // Hide until mouse enters window
  dot.style.opacity  = '0';
  ring.style.opacity = '0';

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;

    // Snap dot immediately
    dot.style.transform = `translate(calc(${mx}px - 50%), calc(${my}px - 50%))`;

    if (!visible) {
      visible = true;
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    }
  });

  document.addEventListener('mouseleave', () => {
    visible = false;
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });

  // Laggy ring follow via rAF
  (function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(calc(${rx}px - 50%), calc(${ry}px - 50%))`;
    requestAnimationFrame(animateRing);
  })();

  // Hover expand effect — re-query on each interaction for dynamic elements
  function attachHover(el) {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  }
  document.querySelectorAll('a, button, [role="button"], input, textarea, label').forEach(attachHover);

  // Also attach to dynamically added elements
  const observer = new MutationObserver(() => {
    document.querySelectorAll('a, button, [role="button"], input, textarea, label').forEach(attachHover);
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();