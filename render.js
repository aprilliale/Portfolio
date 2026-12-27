const image = (img) => `<img src="${img.src}" alt="${img.alt}">`;

// Halaman utama: satu kartu untuk tiap project
const list = document.querySelector('#work');
if (list) {
  list.innerHTML = projects.map((p) => `
    <article class="project">
      <div>
        <h2>${p.title}</h2>
        <p class="subtitle">${p.subtitle}</p>
        <p>${p.text}</p>
        <dl>
          <dt>Year</dt><dd>${p.year}</dd>
          <dt>Role</dt><dd>${p.role}</dd>
          <dt>Scope</dt><dd>${p.scope}</dd>
        </dl>
        <a class="button" href="project.html?id=${p.id}">View case study<span class="sr-only">: ${p.title}</span></a>
      </div>
      <div class="shots">${p.images.map(image).join('')}</div>
    </article>`).join('');
}



// Exploration carousel
const track = document.querySelector('.track');
if (track) {
  track.innerHTML = explorations.map((e) => `
    <li>
      <figure>
        ${e.src.endsWith('.mp4')
          ? `<video src="${e.src}" controls muted playsinline aria-label="${e.alt}"></video>`
          : `<img src="${e.src}" alt="${e.alt}">`}
        <figcaption>${e.title}</figcaption>
      </figure>
    </li>`).join('');

  document.querySelectorAll('.arrows button').forEach((button) => {
    button.addEventListener('click', () => {
      track.scrollBy({ left: Number(button.dataset.dir) * track.clientWidth * 0.8 });
    });
  });
}