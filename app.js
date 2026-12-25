// Builds the pages from content.js. You shouldn't need to edit this file.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (t) => String(t).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const P = PROFILE;

  // Shared bits (both pages)
  const isHome = !$("detail");
  const initials = P.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  $("logo").innerHTML = `${esc(initials)}<span class="grad-text">.</span>`;
  $("footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(P.name)} · ${esc(P.location)}</span>
    <span class="footer-links">${[P.linkedin && `<a href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
      P.github && `<a href="${esc(P.github)}" target="_blank" rel="noopener">GitHub</a>`,
      P.email && `<a href="mailto:${esc(P.email)}">Email</a>`].filter(Boolean).join("")}</span>`;

  // Nav gets a solid background once you scroll
  const onScroll = () => $("nav").classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const tagsHTML = (tools) => (tools || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
  const coverOf = (p) => p.cover || p.image || (p.gallery && p.gallery[0] && p.gallery[0].src) || "";
  const projectUrl = (p) => `project.html?p=${slug(p.title)}`;

  const icon = {
    github: `<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
  };

  // Contact section buttons: Email and LinkedIn only
  const links = [
    P.email && `<a class="btn grad" href="mailto:${esc(P.email)}">Email me</a>`,
    P.linkedin && `<a class="btn ghost" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
  ].filter(Boolean).join("");

  // Fade-up-on-scroll animation for anything with class "reveal"
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = ("IntersectionObserver" in window && !reduceMotion)
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : null;
  const watchReveals = () => document.querySelectorAll(".reveal:not(.in)").forEach((el, i) => {
    if (io) { el.style.transitionDelay = `${Math.min(i % 6, 5) * 70}ms`; io.observe(el); } else el.classList.add("in");
  });

  if (isHome) renderHome(); else renderDetail();
  watchReveals();

  /* ------------------------------ HOME PAGE ------------------------------ */
  function renderHome() {
    // Hero
    if (P.status) $("hero-status").textContent = P.status; else $("hero-status").remove();
    $("hero-name").innerHTML = `<span class="hey">Hey, I'm</span>${esc(P.name)}`;
    $("hero-role").textContent = P.title;
    $("hero-tagline").textContent = `Based in ${P.location}. ${P.tagline}`;
    if (P.resume) $("hero-resume").href = P.resume; else $("hero-resume").remove();
    $("hero-socials").innerHTML = [
      P.github && `<a class="icon-btn" href="${esc(P.github)}" target="_blank" rel="noopener" aria-label="GitHub">${icon.github}</a>`,
      P.linkedin && `<a class="icon-btn" href="${esc(P.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon.linkedin}</a>`,
      P.email && `<a class="icon-btn" href="mailto:${esc(P.email)}" aria-label="Email">${icon.mail}</a>`,
    ].filter(Boolean).join("");
    $("stats").innerHTML = (P.stats || [])
      .map((s) => `<div class="stat"><b class="grad-text">${esc(s.value)}</b><div><span>${esc(s.label)}</span>${s.note ? `<em>${esc(s.note)}</em>` : ""}</div></div>`).join("");

    // Photo, with initials shown if the image can't load
    const ph = $("hero-photo");
    if (P.photo) {
      const img = new Image();
      img.alt = `Photo of ${P.name}`;
      img.onerror = () => { ph.innerHTML = `<span class="initials">${esc(initials)}</span>`; };
      img.src = P.photo;
      ph.appendChild(img);
      if (P.photoBadge) $("photo-badge").innerHTML = `<i></i>${esc(P.photoBadge)}`; else $("photo-badge").remove();
    } else {
      $("hero-photo-wrap").remove();
    }

    // Core skills strip (list repeated so the scrolling loop is seamless)
    const core = (typeof CORE_SKILLS !== "undefined" ? CORE_SKILLS : []);
    if (core.length) {
      const pills = core.map((c) => {
        const k = typeof c === "string" ? { name: c } : c;
        return `<span class="m-pill"><i></i>${esc(k.name)}${k.cert ? `<b>${esc(k.cert)}</b>` : ""}</span>`;
      }).join("");
      $("marquee-1").innerHTML = pills + pills + pills + pills;
    } else {
      $("skills-strip").remove();
    }

    // What I do
    if (typeof SERVICES !== "undefined" && SERVICES.length) {
      $("services-list").innerHTML = SERVICES.map((sv, i) => `
        <div class="service glass reveal">
          <div class="service-top">
            <span class="num">0${i + 1}</span>
            <div class="service-icon" aria-hidden="true">${esc(sv.icon || "")}</div>
          </div>
          <h3>${esc(sv.title)}</h3>
          <p>${esc(sv.text)}</p>
        </div>`).join("");
    } else {
      $("services").remove();
    }

    // Projects + tool filters
    $("project-count").textContent = `(${PROJECTS.length})`;
    const allTools = [...new Set(PROJECTS.map((p) => p.category).filter(Boolean))];
    let active = "All";
    function renderFilters() {
      $("filters").innerHTML = ["All", ...allTools]
        .map((t) => `<button class="chip ${t === active ? "active" : ""}" data-tool="${esc(t)}">${esc(t)}</button>`).join("");
      $("filters").querySelectorAll(".chip").forEach((btn) =>
        btn.addEventListener("click", () => { active = btn.dataset.tool; renderFilters(); renderProjects(); watchReveals(); }));
    }
    const FIRST_SHOWN = 4;   // projects visible before "Show all"
    let expanded = false;
    function renderProjects() {
      const all = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);
      const list = expanded ? all : all.slice(0, FIRST_SHOWN);
      const more = $("show-all");
      if (all.length > FIRST_SHOWN) {
        more.hidden = false;
        more.innerHTML = expanded ? "Show fewer projects ↑" : `Show all ${all.length} projects ↓`;
      } else {
        more.hidden = true;
      }
      $("project-grid").innerHTML = list.map((p, i) => {
        const url = projectUrl(p);
        const cover = coverOf(p);
        const n = (p.gallery || []).length;
        return `
        <article class="work-item reveal ${i % 2 ? "flip" : ""}">
          <a href="${url}" class="work-img">
            ${cover ? `<img src="${esc(cover)}" alt="${esc(p.title)} dashboard" loading="lazy" />` : `<span class="work-placeholder">${esc(p.title)}</span>`}
            ${n > 1 ? `<span class="glass-tag photos">${n} screens</span>` : ""}
            <span class="card-open" aria-hidden="true">↗</span>
          </a>
          <div class="work-body">
            <span class="work-num">${String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}</span>
            ${p.category ? `<span class="category">${esc(p.category)}</span>` : ""}
            <h3><a href="${url}">${esc(p.title)}</a></h3>
            <p>${esc(p.summary || p.problem || "")}</p>
            ${p.results && p.results.length ? `<ul class="work-results">${p.results.slice(0, 3).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
            <div class="tags">${tagsHTML(p.tools)}</div>
            <div class="work-links">
              <a class="btn grad small" href="${url}">Read case study →</a>
              <a class="btn ghost small" href="${esc(p.github || P.github)}" target="_blank" rel="noopener">${p.github ? "View on GitHub ↗" : "GitHub ↗"}</a>
              ${p.demo ? `<a class="btn ghost small" href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo ↗</a>` : ""}
            </div>
          </div>
        </article>`;
      }).join("");
    }
    $("show-all").addEventListener("click", () => {
      expanded = !expanded; renderProjects(); watchReveals();
      if (!expanded) document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    });
    renderFilters();
    renderProjects();

    // Skills
    $("skills-list").innerHTML = SKILLS.map((g, i) => `
      <div class="skill-card glass reveal">
        <span class="bar"></span>
        <h4><span class="num">0${i + 1}</span>${esc(g.group)}</h4>
        <div class="tags">${tagsHTML(g.items)}</div>
      </div>`).join("");

    // Certifications (accepts plain text or { name, issuer, code, year, link })
    const certs = CERTIFICATIONS.map((c) => typeof c === "string" ? { name: c } : c);
    $("cert-count").textContent = `(${certs.length})`;
    $("certs").innerHTML = certs.map((c) => `
      <div class="cert glass reveal">
        <span class="bar"></span>
        <div class="cert-top">
          <span class="cert-logo">${esc((c.issuer || c.name).trim()[0])}</span>
          ${c.code ? `<span class="cert-code">${esc(c.code)}</span>` : ""}
        </div>
        <h3>${esc(c.name)}</h3>
        <div class="cert-meta">${esc(c.issuer || "")}${c.issuer && c.year ? " · " : ""}${esc(c.year || "")}</div>
        ${c.link ? `<a class="cert-verify" href="${esc(c.link)}" target="_blank" rel="noopener">Verify credential ↗</a>` : ""}
      </div>`).join("");

    // Experience & education: timeline that draws as you scroll
    const cal = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/></svg>`;
    const cap = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>`;
    $("exp-list").innerHTML = EXPERIENCE.map((j, i) => {
      return `
      <div class="tl-item ${i % 2 ? "left" : "right"}">
        <span class="tl-dot" aria-hidden="true"></span>
        <div class="tl-card glass">
          ${j.dates ? `<div class="tl-date">${cal}${esc(j.dates)}</div>` : ""}
          <h3>${esc(j.role)}</h3>
          <h4>${esc(j.company)}</h4>
          ${j.points && j.points.length ? `<ul>${j.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        </div>
      </div>`;
    }).join("");

    // Line fill follows scroll position through the timeline
    const tl = $("timeline"), fill = $("tl-fill");
    const drawLine = () => {
      const r = tl.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      fill.style.transform = `scaleY(${p})`;
    };
    if (reduceMotion) fill.style.transform = "scaleY(1)";
    else { window.addEventListener("scroll", drawLine, { passive: true }); window.addEventListener("resize", drawLine); drawLine(); }

    // Dots pop in and cards slide in from their side as each item is reached
    const items = document.querySelectorAll(".tl-item");
    if ("IntersectionObserver" in window && !reduceMotion) {
      const tio = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); tio.unobserve(en.target); }
      }), { threshold: 0.25, rootMargin: "0px 0px -15% 0px" });
      items.forEach((it) => tio.observe(it));
    } else items.forEach((it) => it.classList.add("in"));

    // Education
    const edu = (typeof EDUCATION !== "undefined" ? EDUCATION : []);
    if (edu.length) {
      $("edu-list").innerHTML = edu.map((e) => `
        <div class="edu glass reveal">
          <span class="bar"></span>
          <div class="edu-top"><span class="edu-icon">${cap}</span>${e.dates ? `<span class="edu-dates">${esc(e.dates)}</span>` : ""}</div>
          <h3>${esc(e.title)}</h3>
          <div class="edu-school">${esc(e.school)}</div>
          ${e.points && e.points.length ? `<ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        </div>`).join("");
    } else {
      $("education").remove();
    }

    $("contact-cta").innerHTML = links;
  }

  /* ---------------------------- PROJECT PAGE ----------------------------- */
  function renderDetail() {
    const id = new URLSearchParams(location.search).get("p");
    const idx = PROJECTS.findIndex((p) => slug(p.title) === id);
    const p = PROJECTS[idx];

    if (!p) {
      $("detail").innerHTML = `<p class="back"><a href="index.html#projects">← All projects</a></p><h1>Project not found</h1>`;
      return;
    }
    document.title = `${p.title} | ${P.name}`;

    const has = (x) => Array.isArray(x) ? x.length > 0 : !!x;
    const photos = has(p.gallery) ? p.gallery : (p.image ? [{ src: p.image, caption: "" }] : []);
    const prev = PROJECTS[idx - 1], next = PROJECTS[idx + 1];
    const g = p.glance || {};

    // GitHub: the project's own repo if given, otherwise the profile
    const ghUrl = p.github || P.github;
    const ghLabel = p.github ? "View code on GitHub" : "See my GitHub";
    const ghIcon = `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`;

    // Sections (only those with content are shown, and listed in the side menu)
    const sections = [];
    const add = (key, label, html) => { if (html) sections.push({ key, label, html }); };

    add("problem", "The business problem", p.problem && `<p class="lead">${esc(p.problem)}</p>`);
    add("questions", "Questions I set out to answer", has(p.questions) &&
      `<ol class="q-list">${p.questions.map((q) => `<li>${esc(q)}</li>`).join("")}</ol>`);
    add("data", "The data", p.data && `<p>${esc(p.data)}</p>`);
    add("approach", "My approach", has(p.process)
      ? `<ol class="steps">${p.process.map((s) => `<li><b>${esc(s.title)}</b><span>${esc(s.text)}</span></li>`).join("")}</ol>`
      : (p.approach && `<p>${esc(p.approach)}</p>`));
    add("code", "Under the hood", has(p.code) && p.code.map((c) => `
      <div class="code-block">
        <div class="code-head"><span>${esc(c.title)}</span><span class="code-lang">${esc(c.language || "")}</span></div>
        <pre><code>${esc(c.snippet)}</code></pre>
      </div>`).join("") + (p.github ? `<p class="muted small">Full code is in the <a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub repository</a>.</p>` : ""));
    add("insights", "Key insights", has(p.insights) &&
      `<div class="insights">${p.insights.map((i) => `<div class="insight"><h3>${esc(i.headline)}</h3><p>${esc(i.text)}</p></div>`).join("")}</div>`);
    add("recommendations", "Recommendations", has(p.recommendations) &&
      `<ul class="checks">${p.recommendations.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`);
    add("challenges", "Challenges & how I solved them", has(p.challenges) &&
      p.challenges.map((c) => `<div class="challenge"><div><span class="label">Challenge</span><p>${esc(c.challenge)}</p></div><div><span class="label">Solution</span><p>${esc(c.solution)}</p></div></div>`).join(""));
    add("next", "What I'd do next", has(p.next) && `<ul>${p.next.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>`);
    add("skills", "Skills demonstrated", has(p.skills) && `<div class="tags">${tagsHTML(p.skills)}</div>`);
    (p.details || []).forEach((d, i) => add(`more-${i}`, d.heading, `<p>${esc(d.text).replace(/\n/g, "<br>")}</p>`));
    add("gallery", "Gallery", photos.length > 1 && `
      <div class="gallery">${photos.map((ph, i) => `
        <figure data-i="${i}"><img src="${esc(ph.src)}" alt="${esc(ph.caption || p.title)}" loading="lazy" />
        ${ph.caption ? `<figcaption>${esc(ph.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`);

    const glanceRows = [
      ["Project type", g.type], ["My role", g.role], ["Timeline", g.timeline],
      ["Data", g.data], ["Deliverable", g.deliverable],
      ["Tools", (p.tools || []).join(" · ")],
    ].filter(([, v]) => v);

    $("detail").innerHTML = `
      <p class="back"><a href="index.html#projects">← All projects</a></p>
      <header class="d-head">
        <h1 class="d-title">${esc(p.title)}</h1>
        ${p.summary ? `<p class="d-summary">${esc(p.summary)}</p>` : ""}
        <div class="cta d-cta">
          <a class="btn grad gh" href="${esc(ghUrl)}" target="_blank" rel="noopener">${ghIcon}${ghLabel}</a>
          ${p.demo ? `<a class="btn" href="${esc(p.demo)}" target="_blank" rel="noopener">View dashboard</a>` : ""}
        </div>
      </header>

      ${has(p.results) ? `
        <div class="results-strip">
          ${p.results.map((r) => `<div class="result">${esc(r)}</div>`).join("")}
        </div>` : ""}

      ${photos.length ? `
        <figure class="d-hero" data-i="0">
          <img src="${esc(photos[0].src)}" alt="${esc(photos[0].caption || p.title)}" />
          ${photos[0].caption ? `<figcaption>${esc(photos[0].caption)}</figcaption>` : ""}
        </figure>` : ""}

      <div class="d-layout">
        <aside class="d-side">
          ${glanceRows.length ? `
            <div class="glance">
              <h4>At a glance</h4>
              <dl>${glanceRows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
            </div>` : ""}
          ${sections.length > 2 ? `
            <nav class="toc"><h4>On this page</h4>
              ${sections.map((s) => `<a href="#${s.key}">${esc(s.label)}</a>`).join("")}
            </nav>` : ""}
        </aside>
        <div class="d-main">
          ${sections.map((s) => `<section class="d-sec" id="${s.key}"><h2>${esc(s.label)}</h2>${s.html}</section>`).join("")}

          <div class="gh-cta">
            <div>
              <h3>Want to go deeper?</h3>
              <p>${p.github
                ? "The repository has the full code, data model and documentation for this project."
                : "My GitHub has the code and documentation for my projects."}</p>
            </div>
            <a class="btn grad gh" href="${esc(ghUrl)}" target="_blank" rel="noopener">${ghIcon}${ghLabel}</a>
          </div>
        </div>
      </div>

      <nav class="d-pager">
        ${prev ? `<a href="project.html?p=${slug(prev.title)}">← ${esc(prev.title)}</a>` : "<span></span>"}
        ${next ? `<a href="project.html?p=${slug(next.title)}">${esc(next.title)} →</a>` : "<span></span>"}
      </nav>`;

    // Lightbox: click any photo to enlarge, arrows / Esc to navigate
    let cur = 0;
    const lb = $("lightbox");
    const show = (i) => {
      cur = (i + photos.length) % photos.length;
      $("lb-img").src = photos[cur].src;
      $("lb-img").alt = photos[cur].caption || p.title;
      $("lb-cap").textContent = photos[cur].caption || "";
      $("lb-prev").hidden = $("lb-next").hidden = photos.length < 2;
      lb.hidden = false;
    };
    const close = () => { lb.hidden = true; };
    $("detail").querySelectorAll("figure[data-i]").forEach((f) =>
      f.addEventListener("click", () => show(+f.dataset.i)));
    $("lb-close").onclick = close;
    $("lb-prev").onclick = (e) => { e.stopPropagation(); show(cur - 1); };
    $("lb-next").onclick = (e) => { e.stopPropagation(); show(cur + 1); };
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }
})();
