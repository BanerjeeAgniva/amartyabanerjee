/* =========================================================================
   app.js — shared chrome (header/footer), interactions, and page renderers.
   One file. Dispatches on <body data-page="…"> (+ data-slug for projects).
   Paths: data.js stores root-relative paths (no leading slash); this file
   prepends ROOT = "../"×depth so the site works at any mount point (local
   root, the /amartyabanerjee/ GitHub-Pages subpath, or a future root domain).
   ponytail: header/footer/galleries are JS-injected — no-JS shows a bare
   shell. Fine for a portfolio; revisit only if SEO/no-JS becomes a goal.
   ========================================================================= */
(function () {
  const S = window.SITE;
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;" }[c]));

  // depth of this page below the site root → relative prefix back to root
  const DEPTH = { home:0, "about-me":1, "all-projects":1, playground:1, project:2 }[document.body.dataset.page] ?? 0;
  const ROOT = "../".repeat(DEPTH);
  const home = ROOT || "./";
  const here = location.pathname.replace(/index\.html$/, "");
  const active = (href) => here.endsWith(href);   // href keeps trailing slash

  /* ---- image helper (lazy, no forced aspect — Framer art is mixed-ratio) -- */
  const pic = (src, alt, cls = "") =>
    `<img class="${cls}" src="${ROOT}${src}" alt="${esc(alt)}" loading="lazy" decoding="async">`;

  /* ---- a project card (used on home + grids); fixed-ratio media + zoom ---- */
  const card = (p) => `
    <a class="card reveal" href="${ROOT}projects/${p.slug}/">
      <div class="card-media"><img src="${ROOT}${p.cover}" alt="${esc(p.title)}" loading="lazy" decoding="async"></div>
      <div class="card-meta"><span class="card-title">${esc(p.title)}</span><span class="card-cat">${esc(p.category)}</span></div>
    </a>`;

  /* ======================================================= shared chrome === */
  function chrome() {
    const links = S.nav.map(n => `<a href="${ROOT}${n.href}"${active(n.href)?' class="on"':''}>${n.label}</a>`).join("");
    const bar = h(`
      <div class="bar">
        <a class="monogram" href="${home}" aria-label="Home">${S.monogram}</a>
        <nav class="navlinks">
          <span class="clock" id="clock" aria-hidden="true"></span>
          ${links}
        </nav>
        <a class="cta" href="${ROOT}#contact">Get in Touch</a>
        <button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">
          <span></span><span></span>
        </button>
      </div>`);
    const mobile = h(`
      <nav class="mobile-nav" id="mobile-nav" aria-label="Menu">
        ${links}
        <a class="m-cta" href="${ROOT}#contact">Get in Touch</a>
      </nav>`);
    const foot = h(`
      <div class="footer-inner">
        <div class="f-cta">
          <h2>Get in touch to craft something unique that reflects your story</h2>
          <a class="cta-lg" href="${ROOT}#contact">Contact Now <span aria-hidden="true">→</span></a>
        </div>
        <div class="f-cols">
          <div class="f-col"><span class="flabel">Menu</span>
            <a href="${ROOT}about-me/">About</a><a href="${ROOT}all-projects/">Work</a>
            <a href="${ROOT}playground/">Playground</a><a href="${ROOT}#contact">Contact</a></div>
          <div class="f-col"><span class="flabel">Socials</span>
            ${S.socials.map(s=>`<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join("")}</div>
        </div>
        <div class="f-base">
          <span>@${new Date().getFullYear()}</span>
          <a href="#">Privacy Policy</a><a href="#">Terms &amp; Conditions</a>
          <span>Designed by Amar.</span>
        </div>
      </div>`);
    document.getElementById("site-header")?.replaceChildren(bar, mobile);
    document.getElementById("site-footer")?.replaceChildren(foot);
    mobileNav();
  }

  /* hamburger toggle for the ≤760px dropdown */
  function mobileNav() {
    const hdr = document.getElementById("site-header");
    const btn = hdr?.querySelector(".nav-toggle");
    if (!hdr || !btn) return;
    const set = (open) => { hdr.classList.toggle("nav-open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", () => set(!hdr.classList.contains("nav-open")));
    hdr.querySelectorAll("#mobile-nav a").forEach(a => a.addEventListener("click", () => set(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }

  /* live London clock, e.g. "UK - 2.30 PM" */
  function clock() {
    const el = document.getElementById("clock"); if (!el) return;
    const tick = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone:"Europe/London", hour:"numeric", minute:"2-digit", hour12:true })
        .formatToParts(new Date());
      const g = (t) => parts.find(p=>p.type===t)?.value || "";
      el.textContent = `UK - ${g("hour")}.${g("minute")} ${g("dayPeriod").toUpperCase()}`;
    };
    tick(); setInterval(tick, 10000);
  }

  /* ===================================================== interactions ====== */
  function reveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(e => e.classList.add("in")); return;
    }
    const io = new IntersectionObserver((ent) => {
      for (const e of ent) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }

  function counters() {
    const nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = (el) => {
      const end = +el.dataset.count, suf = el.dataset.suffix || "", dur = 1100, t0 = performance.now();
      if (reduce) { el.textContent = end + suf; return; }
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); // easeOutCubic
        el.textContent = Math.round(end * e) + suf;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((ent) => {
      for (const e of ent) if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    }, { threshold: 0.6 });
    nums.forEach(n => io.observe(n));
  }

  /* accordion: click a .acc-head to toggle its .acc-item (CSS animates rows) */
  function accordions() {
    document.querySelectorAll(".acc-item").forEach((item, i) => {
      const head = item.querySelector(".acc-head");
      head?.addEventListener("click", () => {
        const open = item.classList.contains("open");
        item.closest(".acc")?.querySelectorAll(".acc-item.open").forEach(o => o.classList.remove("open"));
        if (!open) item.classList.add("open");
      });
      if (i === 0) item.classList.add("open"); // first open by default (like Framer)
    });
  }

  /* ===================================================== page renderers ==== */
  const renderers = {
    home() {
      const w = document.getElementById("work-grid");
      if (w) w.innerHTML = S.featured().map(card).join("");
      const sv = document.getElementById("services");
      if (sv) sv.innerHTML = S.services.map(s => `
        <div class="acc-item reveal">
          <button class="acc-head" aria-expanded="false">
            <span class="acc-no">${s.no}</span>
            <span class="acc-title">${esc(s.title)}${s.placeholder?' <em class="ph">placeholder copy</em>':''}</span>
            <span class="acc-plus" aria-hidden="true"></span>
          </button>
          <div class="acc-body"><div class="acc-body-inner">
            <p>${esc(s.body)}</p>
            <ul class="tags">${s.tags.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
          </div></div>
        </div>`).join("");
      const tb = document.getElementById("clients-track");
      if (tb) { const row = S.clients.map(c=>`<span class="client">${esc(c)}</span>`).join(""); tb.innerHTML = row + row; }
      const st = document.getElementById("stats");
      if (st) st.innerHTML = S.stats.map(s => `
        <div class="stat reveal"><span class="stat-num" data-count="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</span>
        <span class="stat-label">${esc(s.label)}</span></div>`).join("");
      const tm = document.getElementById("testimonials");
      if (tm) tm.innerHTML = S.testimonials.map(t => `
        <figure class="tcard reveal"><blockquote>${esc(t.quote)}</blockquote>
        <figcaption><span class="tname">${esc(t.name)}</span><span class="trole">${esc(t.role)}</span></figcaption></figure>`).join("");
      const fq = document.getElementById("faq");
      if (fq) fq.innerHTML = S.faq.map(f => `
        <div class="acc-item reveal">
          <button class="acc-head" aria-expanded="false"><span class="acc-title">${esc(f.q)}</span><span class="acc-plus" aria-hidden="true"></span></button>
          <div class="acc-body"><div class="acc-body-inner"><p>${esc(f.a)}</p></div></div>
        </div>`).join("");
      const pg = document.getElementById("pg-teaser");
      if (pg) pg.innerHTML = S.playground.slice(0,4).map(p=>`<div class="pg-thumb reveal">${pic(p.src,"Playground")}</div>`).join("");
    },

    "all-projects"() {
      const g = document.getElementById("all-grid");
      if (g) g.innerHTML = S.projects.map(card).join("");
    },

    playground() {
      const g = document.getElementById("pg-grid");
      if (g) g.innerHTML = S.playground.map(p => `<figure class="pg-item reveal">${pic(p.src, p.caption)}</figure>`).join("");
    },

    project() {
      const slug = document.body.dataset.slug;
      const p = S.byProject(slug);
      const root = document.getElementById("project");
      if (!p || !root) { if (root) root.innerHTML = "<p class='missing'>Project not found.</p>"; return; }
      document.title = `${p.title} — ${S.owner}`;
      const related = S.projects.filter(x => x.slug !== slug).slice(0, 2);
      root.innerHTML = `
        <header class="proj-head">
          <h1 class="proj-title reveal">${esc(p.title)}</h1>
          <div class="proj-meta reveal"><span class="proj-year">${esc(p.year)}</span><span class="proj-cat">${esc(p.category)}</span></div>
        </header>
        <div class="proj-hero reveal">${pic(p.cover, p.title)}</div>
        <section class="proj-info reveal">
          <div class="pi-col"><span class="flabel">Info</span></div>
          <div class="pi-col pi-body">
            ${p.placeholder ? '<p class="ph-note">⚠︎ Placeholder copy — replace in js/data.js</p>' : ''}
            ${p.info.map(t=>`<p>${esc(t)}</p>`).join("")}
          </div>
        </section>
        <section class="proj-credit reveal">
          <div class="pi-col"><span class="flabel">Credit</span></div>
          <div class="pi-col"><ul class="credit">${p.credit.map(c=>`<li><span>${esc(c.role)}</span><b>${esc(c.name)}</b></li>`).join("")}</ul></div>
        </section>
        <div class="proj-gallery">${p.gallery.map((g,i)=>`<figure class="pg-frame reveal">${pic(g, `${p.title} — ${i+1}`)}</figure>`).join("")}</div>
        <section class="related">
          <span class="flabel">Related <em>(You might also like)</em></span>
          <div class="rel-grid">${related.map(card).join("")}</div>
        </section>`;
    },

    "about-me"() {
      const m = document.getElementById("clients-track");
      if (m) { const row = S.clients.map(c=>`<span class="client">${esc(c)}</span>`).join(""); m.innerHTML = row + row + row; }
    },
  };

  /* ========================================================== bootstrap ==== */
  document.documentElement.classList.add("js");
  chrome();
  (renderers[document.body.dataset.page] || (()=>{}))();
  clock(); reveal(); counters(); accordions();
})();
