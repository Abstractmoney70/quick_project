(function () {
  const authors = window.AUTHORS || [];

  function bySlug(slug) {
    return authors.find((author) => author.slug === slug);
  }

  function authorUrl(author) {
    return `authors/${author.slug}.html`;
  }

  function imagePath(author, isAuthorPage) {
    const prefix = isAuthorPage ? "../" : "";
    return `${prefix}assets/images/${author.image}`;
  }

  function renderCards(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;

    target.innerHTML = authors.map((author) => `
      <a class="card" href="${authorUrl(author)}">
        <img class="avatar" src="${imagePath(author, false)}" alt="Portrait of ${author.name}" loading="lazy">
        <h3>${author.name}</h3>
        <p>${author.summary}</p>
      </a>
    `).join("");
  }

  function renderAuthor() {
    const page = document.querySelector("[data-author]");
    if (!page) return;

    const author = bySlug(page.dataset.author);
    if (!author) {
      page.innerHTML = "<p>Author not found.</p>";
      return;
    }

    document.title = `${author.name} | Literary Biographies`;
    page.innerHTML = `
      <aside class="author-panel">
        <img class="portrait" src="${imagePath(author, true)}" alt="Portrait of ${author.name}">
        <ul class="facts">
          <li><strong>Life</strong>${author.years}</li>
          <li><strong>Place</strong>${author.origin}</li>
          <li><strong>Language</strong>${author.language}</li>
          <li><strong>Known for</strong>${author.genre}</li>
        </ul>
      </aside>
      <article class="bio">
        <p class="eyebrow">Author Biography</p>
        <h1>${author.name}</h1>
        <p class="intro">${author.summary}</p>
        <h2>Major Works</h2>
        <ul class="works">${author.works.map((work) => `<li>${work}</li>`).join("")}</ul>
        <h2>Biography</h2>
        ${author.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        <h2>Legacy</h2>
        <p>${author.note}</p>
        <div class="actions">
          <a class="button secondary" href="../index.html">Back to all authors</a>
          <a class="button" href="../qr.html">Open QR codes</a>
        </div>
      </article>
    `;
  }

  function renderQrList() {
    const form = document.getElementById("qr-form");
    const input = document.getElementById("base-url");
    const target = document.getElementById("qr-list");
    if (!form || !input || !target || !window.QRCode) return;

    const params = new URLSearchParams(window.location.search);
    input.value = params.get("base") || window.location.origin + window.location.pathname.replace(/qr\.html$/, "");

    function normalizedBase() {
      const value = input.value.trim();
      return value.endsWith("/") ? value : `${value}/`;
    }

    function draw() {
      target.innerHTML = authors.map((author) => `
        <section class="qr-card">
          <h3>${author.name}</h3>
          <div class="qr-box" id="qr-${author.slug}"></div>
          <p><a href="${normalizedBase()}authors/${author.slug}.html">${normalizedBase()}authors/${author.slug}.html</a></p>
        </section>
      `).join("");

      authors.forEach((author) => {
        new QRCode(document.getElementById(`qr-${author.slug}`), {
          text: `${normalizedBase()}authors/${author.slug}.html`,
          width: 140,
          height: 140,
          correctLevel: QRCode.CorrectLevel.H
        });
      });
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      draw();
    });

    draw();
  }

  renderCards("author-grid");
  renderAuthor();
  renderQrList();
})();
