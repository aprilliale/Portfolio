(() => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Elements settle into place as they appear
  if (!calm) {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show');
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.tile, .project, .about-row').forEach((el, i) => {
      el.classList.add('reveal');
      if (el.matches('.tile')) el.style.transitionDelay = `${(i % 5) * 80}ms`;
      reveal.observe(el);
    });
  }

  // 2. Side dots for the projects
  const projectEls = [...document.querySelectorAll('.project')];
  if (projectEls.length < 2) return;

  const dots = document.createElement('nav');
  dots.className = 'dots';
  dots.setAttribute('aria-label', 'Projects');
  projectEls.forEach((el, i) => {
    el.id = `project-${i + 1}`;
    const link = document.createElement('a');
    link.href = `#${el.id}`;
    link.setAttribute('aria-label', el.querySelector('h2').textContent);
    dots.append(link);
  });
  document.body.append(dots);

  const update = () => {
    const middle = window.innerHeight / 2;
    let active = -1;
    projectEls.forEach((el, i) => {
      const box = el.getBoundingClientRect();
      if (box.top < middle && box.bottom > middle) active = i;
    });
    dots.classList.toggle('visible', active !== -1);
    [...dots.children].forEach((dot, i) => {
      if (i === active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// Highlight the current section in the menu
(() => {
  const links = [...document.querySelectorAll('nav:not(.dots) > a[href^="#"]')];

  const mark = () => {
    const line = window.innerHeight * 0.4;
    let current = links[0];
    links.forEach((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = id && document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= line) current = link;
    });
    links.forEach((link) => {
      if (link === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  window.addEventListener('scroll', mark, { passive: true });
  mark();
})();