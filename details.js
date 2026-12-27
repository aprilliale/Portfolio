(() => {
  const detail = document.querySelector('#detail');
  if (!detail) return;

  const id = new URLSearchParams(location.search).get('id');
  const index = projects.findIndex((item) => item.id === id);
  const p = projects[index];

  if (!p) {
    detail.innerHTML = '<h1>Project not found</h1><p><a href="index.html#work">Back to all projects</a></p>';
    return;
  }

  const figure = (img) => img ? `<img src="${img.src}" alt="${img.alt}">` : '';
  const next = projects[(index + 1) % projects.length];
  document.title = `${p.title} - Erron Lolha`;

  detail.innerHTML = `
    <aside class="toc" aria-label="On this page">
      <a class="back" href="index.html#work">&larr; Back</a>
      <ul>
        <li><a href="#overview">Overview</a></li>
        ${p.sections.map((s, i) => `<li><a href="#part-${i}">${s.heading}</a></li>`).join('')}
      </ul>
    </aside>
    <article class="case">
      <section id="overview">
        <h1>${p.title}</h1>
        <p class="subtitle">${p.subtitle}</p>
        <p>${p.text}</p>
        <dl>
          <div><dt>Role</dt><dd>${p.role}</dd></div>
          <div><dt>Year</dt><dd>${p.year}</dd></div>
          <div><dt>Scope</dt><dd>${p.scope}</dd></div>
        </dl>
        ${figure(p.images[0])}
      </section>
      ${p.sections.map((s, i) => `
        <section id="part-${i}">
          <h2>${s.heading}</h2>
          <p>${s.body}</p>
          ${figure(s.image)}
        </section>`).join('')}
      ${next !== p ? `<a class="button next" href="project.html?id=${next.id}">Next: ${next.title} &rarr;</a>` : ''}
    </article>`;

  // Highlight the part being read
  const links = [...detail.querySelectorAll('.toc li a')];
  const mark = () => {
    let current = links[0];
    links.forEach((link) => {
      const part = document.querySelector(link.getAttribute('href'));
      if (part.getBoundingClientRect().top <= window.innerHeight * 0.4) current = link;
    });
    links.forEach((link) => {
      if (link === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', mark, { passive: true });
  mark();
})();