// nav.js
(function () {
  const navbar  = document.getElementById('navbar');
  const burger  = document.getElementById('burger');
  const links   = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link[data-s]');

  // Scroll → shrink navbar + active link
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    let current = 'home';
    document.querySelectorAll('section[id]').forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
    });
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.s === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth scroll
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const target = document.getElementById(link.dataset.s);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        links.classList.remove('open');
        burger.classList.remove('open');
      }
    });
  });

  // Burger
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    links.classList.toggle('open');
  });
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) {
      links.classList.remove('open');
      burger.classList.remove('open');
    }
  });
})();
