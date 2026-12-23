(function () {
  const projects = window.PROJECTS || [];
  const caps = window.CAPABILITIES || [];
  const grid = document.getElementById("work-grid");
  const filterList = document.getElementById("filter-list");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // one hidden live region, so screen readers hear short updates ("Email address copied")
  document.body.insertAdjacentHTML("beforeend", `<div class="sr-only" role="status" aria-live="polite" id="sr-status"></div>`);
  const announce = (msg) => { const r = document.getElementById("sr-status"); r.textContent = ""; setTimeout(() => { r.textContent = msg; }, 50); };

  /* ---------- "Reserve your spot" pill (window.BOOKING in projects.js) ----------
     Sits at the right, after the header's Contact link. It is outside the header, which
     inverts its colours (mix-blend-mode), so the pill keeps its own white. */
  const booking = window.BOOKING;
  const contactLink = document.querySelector(".header-contact");
  if (booking && booking.show && contactLink) {
    // The header's plain Contact link stays on desktop, just left of the pill (phones hide it with the other links)
    document.querySelector(".header").insertAdjacentHTML("afterend", `<aside aria-label="Booking">
      <a class="booking" href="${esc(booking.link || "/contact")}"${booking.link ? ' target="_blank" rel="noopener"' : ""}>
        <span class="booking-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M13.5 2 4.5 13.5h6L9.5 22l9-11.5h-6z" fill="currentColor"/></svg></span>
        <span class="booking-text"><span class="booking-title">${esc(booking.title)}</span><span class="booking-note">${esc(booking.note)}</span></span>
      </a></aside>`);
    const pill = document.querySelector(".booking");
    // keep the header links clear of the pill, whatever its width at this screen size
    const fit = () => document.documentElement.style.setProperty("--booking-w", pill.offsetWidth + "px");
    document.body.classList.add("has-booking");
    fit();
    addEventListener("resize", fit);
    if (document.fonts) document.fonts.ready.then(fit);
  }

  /* ---------- Phone menu (the header nav is hidden on small screens) ----------
     A Menu button takes Studio's place and opens a white sheet: the header links as a
     ruled list, Instagram and the email small at the bottom, then the big wordmark. */
  const headerRight = document.querySelector(".header-right");
  if (headerRight) {
    const links = [...document.querySelectorAll(".header-nav a, .header-right a")];
    const copy = (a) => { const c = a.cloneNode(true); c.className = ""; c.hidden = false; return c.outerHTML; };
    headerRight.insertAdjacentHTML("beforeend", `<button class="menu-button" type="button" aria-expanded="false" aria-controls="menu">Menu</button>`);
    document.querySelector(".header").insertAdjacentHTML("afterend", `
      <nav class="menu" id="menu" aria-label="Menu" hidden>
        <div class="menu-top">
          <a href="/">Howell'n</a>
          <button class="menu-close" type="button" aria-label="Close menu"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M1.5 1.5l13 13m0-13l-13 13" stroke="currentColor" stroke-width="1.4" fill="none"/></svg></button>
        </div>
        <ul class="menu-list">${links.filter((a) => a.target !== "_blank").map((a) => `<li>${copy(a)}</li>`).join("")}</ul>
        <div class="menu-small">
          <a href="mailto:designs@howellnmedia.com">designs@howellnmedia.com</a>
          ${links.filter((a) => a.target === "_blank").map(copy).join("")}
        </div>
        <div class="menu-wordmark" aria-hidden="true"><span>Howell'n</span></div>
      </nav>`);
    const menu = document.getElementById("menu");
    const button = headerRight.querySelector(".menu-button");
    const close = menu.querySelector(".menu-close");
    const mark = menu.querySelector(".menu-wordmark span");
    const fitMark = () => { if (!menu.hidden) fitText(mark); };
    const setMenu = (open) => {
      menu.hidden = !open;
      button.setAttribute("aria-expanded", open);
      document.body.classList.toggle("menu-open", open);
      // the page behind the sheet can't be tabbed into
      [...document.body.children].forEach((el) => { if (el !== menu && el.tagName !== "SCRIPT") el.inert = open; });
      if (open) { fitMark(); close.focus({ preventScroll: true }); }
    };
    button.addEventListener("click", () => setMenu(true));
    close.addEventListener("click", () => { setMenu(false); button.focus({ preventScroll: true }); });
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); button.focus({ preventScroll: true }); } });
    addEventListener("resize", fitMark);
    matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches && !menu.hidden) setMenu(false); });
  }

  /* ---------- Clean addresses ----------
     GitHub Pages serves /studio for studio.html, so old .html links are tidied in the
     address bar, and in-page links (#top, #work, …) scroll without leaving a #part. */
  if (/\.html$/.test(location.pathname)) {
    history.replaceState(null, "", location.pathname.replace(/(index)?\.html$/, "") + location.search + location.hash);
  }
  // Arriving with a #part (e.g. /#work from another page): jump there once the page is
  // ready (after the home loader, which locks scrolling), then drop it from the address.
  const arrivedAt = decodeURIComponent(location.hash.slice(1));
  const showArrival = () => {
    const el = arrivedAt && document.getElementById(arrivedAt);
    if (el) el.scrollIntoView({ behavior: "instant" });
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a || a.origin !== location.origin || a.pathname !== location.pathname) return;
    const id = decodeURIComponent(a.hash.slice(1));
    const el = id === "top" ? document.documentElement : document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView();
    if (a.classList.contains("skip-link")) { el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
  });

  /* ---------- Work grid (home and the Work page) ---------- */
  if (grid) {
    grid.innerHTML = projects.filter((p) => filterList || !p.hideFromHome).map((p) => {
      const url = p.link ? esc(p.link) : `/project?p=${encodeURIComponent(p.id)}`;
      const out = p.link ? ' target="_blank" rel="noopener"' : "";
      let media;
      if (p.video) {
        media = `<video src="${esc(p.video)}" data-lazy muted loop playsinline preload="none" ${p.image ? `poster="${esc(p.image)}"` : ""}></video>`;
      } else if (p.image) {
        media = `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`;
      } else {
        media = `<div class="work-placeholder"><span>${esc(p.title)}</span></div>`;
      }
      return `
        <article class="work-card reveal" id="work-${esc(p.id)}" data-tags="${esc(p.tags.join("|"))}">
          <a class="work-media${p.image || p.video ? "" : " is-blank"}" href="${url}"${out} tabindex="-1" aria-hidden="true" style="aspect-ratio:${esc(p.ratio || "16 / 9")}">${media}${p.mark ? `<img class="work-mark" src="${esc(p.mark)}" alt="" aria-hidden="true"${p.markW ? ` style="width:${esc(p.markW)};height:auto"` : ""}>` : ""}</a>
          <div class="work-info">
            <h3 class="work-card-title"><a href="${url}"${out}>${esc(p.title)}</a></h3>
            ${p.summary ? `<p class="work-card-summary">${esc(p.summary)}</p>` : ""}
            <ul class="work-tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          </div>
        </article>`;
    }).join("");
  }

  /* ---------- Category filter (Work page; window.CATEGORIES in projects.js) ----------
     The choice is kept in the address (/work?c=branding), so it survives opening a
     project and coming back. Clicking the active category again shows everything. */
  if (filterList) {
    const cards = [...document.querySelectorAll(".work-card")];
    const inCategory = (card, name) => card.dataset.tags.split("|").some((t) => (window.CATEGORIES[name] || []).includes(t));
    const names = Object.keys(window.CATEGORIES || {}).filter((name) => cards.some((c) => inCategory(c, name)));
    filterList.innerHTML = ["All", ...names].map((n) => `<li><button type="button" data-filter="${esc(n)}">${esc(n)}</button></li>`).join("");

    let active = "All";
    const applyFilter = (name) => {
      active = name;
      cards.forEach((c) => { c.hidden = name !== "All" && !inCategory(c, name); });
      filterList.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === name));
    };
    const asked = (new URLSearchParams(location.search).get("c") || "").toLowerCase();
    applyFilter(names.find((n) => n.toLowerCase() === asked) || "All");
    filterList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      applyFilter(btn.dataset.filter === active ? "All" : btn.dataset.filter);
      history.replaceState(null, "", location.pathname + (active === "All" ? "" : `?c=${encodeURIComponent(active.toLowerCase())}`));
    });
  }

  /* ---------- Panel stacks (full-screen panels that stack on scroll) ----------
     data-studio-stack="studio"        -> window.STUDIO
     data-studio-stack="capabilities"  -> window.CAPABILITIES (items become the detail line) */
  document.querySelectorAll("[data-studio-stack]").forEach((stack) => {
    const source = stack.dataset.studioStack || "studio";
    const list = (source === "capabilities" ? caps : window.STUDIO || []).map((s) => ({
      ...s,
      text: s.text || (s.items || []).join(" · ")
    }));
    const label = stack.dataset.label || "Our Studio";
    stack.innerHTML = list.map((s, i) => `
      <section class="ss-panel${s.shade ? " is-shaded" : ""}" id="${source}-${i + 1}" style="z-index:${i + 1}"${s.link ? ` data-link="${esc(s.link)}"` : ""}>
        ${s.video ? `<video class="ss-bg"${s.image ? ` poster="${esc(s.image)}"` : ""} data-lazy muted loop playsinline preload="none" aria-hidden="true">${s.mobileVideo ? `<source src="${esc(s.mobileVideo)}" type="video/mp4" media="(max-width: 768px)">` : ""}<source src="${esc(s.video)}" type="video/mp4"></video>` : s.image ? `<picture>${s.mobileImage ? `<source media="(max-width: 768px)" srcset="${esc(s.mobileImage)}">` : ""}<img class="ss-bg" src="${esc(s.image)}" alt="" loading="lazy"></picture>` : `<div class="ss-bg ss-blank ss-tone-${(i % 4) + 1}"><span>Image ${i + 1}</span></div>`}
        ${s.hover && s.link ? `<div class="ss-cursor" aria-hidden="true"><img src="${esc(s.hover)}" alt="" loading="lazy" decoding="async"><span>See work</span></div>` : ""}
        <div class="ss-inner">
          ${i === 0 ? `<h2 class="ss-label">${esc(label)}</h2>` : `<div class="ss-label" aria-hidden="true">${esc(label)}</div>`}
          <h3 class="sr-only">${esc(s.title)}</h3>
          <ul class="ss-list">
            ${list.map((t, j) => `<li><a href="#${source}-${j + 1}"${i === j ? ' class="is-active" aria-current="true"' : ""}>${esc(t.title)}</a></li>`).join("")}
          </ul>
          <div class="ss-detail">
            <p>${esc(s.text || "")}</p>
            ${s.link ? `<a class="ss-link" href="${esc(s.link)}"${/^https?:/.test(s.link) ? ' target="_blank" rel="noopener"' : ""}><span class="ss-link-desk">${/^https?:/.test(s.link) ? "Visit site" : "See project"}</span><span class="ss-link-mob">See work</span></a>` : ""}
          </div>
        </div>
      </section>`).join("");

    // a panel with a link opens that project when you click anywhere on its image
    stack.addEventListener("click", (e) => {
      const panel = e.target.closest(".ss-panel[data-link]");
      if (!panel || e.target.closest("a")) return;
      if (/^https?:/.test(panel.dataset.link)) window.open(panel.dataset.link, "_blank", "noopener");
      else window.location.href = panel.dataset.link;
    });
  });

  /* ---------- Hover badge: follows the mouse over a linked panel (mouse only) ----------
     One position for every badge, so after a scroll the new panel's badge is already
     under the pointer. Each panel clips its own badge, so it never spills over. */
  if (document.querySelector(".ss-cursor") && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const root = document.documentElement.style;
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, raf = 0;
    const step = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      root.setProperty("--mx", x + "px"); root.setProperty("--my", y + "px");
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    addEventListener("pointermove", (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
  }

  /* ---------- Contact form ----------
     With data-endpoint set (a form service such as Formspree) entries are posted there.
     Without one, Submit opens the visitor's email app with everything filled in. */
  const form = document.getElementById("contact-form");
  if (form) {
    const status = form.querySelector(".cf-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const required = [...form.querySelectorAll("[required]")];
      required.forEach((f) => f.setAttribute("aria-invalid", String(!f.checkValidity())));
      const bad = required.find((f) => !f.checkValidity());
      form.classList.add("was-checked");
      if (bad) { status.textContent = "Please fill in your name and a valid email."; bad.focus(); return; }

      const data = new FormData(form);
      const lines = [];
      for (const key of new Set(data.keys())) {
        if (key.startsWith("_")) continue;
        const val = data.getAll(key).filter(Boolean).join(", ");
        if (val) lines.push(`${key}: ${key === "Budget" ? "$" + val : val}`);
      }
      const endpoint = form.dataset.endpoint;
      if (endpoint) {
        status.textContent = "Sending…";
        fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then((r) => {
            if (!r.ok) throw new Error();
            form.reset(); form.classList.remove("was-checked");
            form.querySelectorAll("[aria-invalid]").forEach((f) => f.removeAttribute("aria-invalid"));
            status.textContent = "Thank you. We'll be in touch soon.";
          })
          .catch(() => { status.textContent = `Something went wrong. Please email ${form.dataset.email}.`; });
      } else {
        const name = `${data.get("First name")} ${data.get("Last name")}`.trim();
        window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent("New project enquiry from " + name)}&body=${encodeURIComponent(lines.join("\n"))}`;
        status.textContent = "Your email app should open with your message ready to send.";
      }
    });
  }

  /* ---------- Videos: only download and play when near the screen ----------
     Videos marked data-lazy start with preload="none", so nothing downloads until one is
     about to scroll into view; they pause again once well off screen. */
  const lazyVideos = document.querySelectorAll("video[data-lazy]");
  /* ---------- Pause motion button (bottom right, on pages with anything moving) ----------
     Stops every video, ticker, scrolling row and animation; the choice is remembered on
     this device. Visitors who ask their device for less motion start paused.
     project.js reads the same html.motion-paused class for its own moving blocks. */
  const html = document.documentElement;
  const still = () => html.classList.contains("motion-paused");
  let saved = null;
  try { saved = localStorage.getItem("howelln-motion"); } catch (_) {}
  html.classList.toggle("motion-paused", saved ? saved === "paused" : matchMedia("(prefers-reduced-motion: reduce)").matches);
  const near = new Set(); // lazy videos close to the screen
  const playNear = () => near.forEach((v) => { v.preload = "auto"; v.play().catch(() => {}); });
  const moving = lazyVideos.length || document.querySelector(".cs-youtube, .gk-track, .sl-track, .pt-cell, .ph-run, .st-view, .bt-labels, .cs-motion, .cs-clip, .cs-red video");
  if (moving) {
    const pauseIcon = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z" fill="currentColor"/></svg>';
    const playIcon = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4.5 2.2 13.5 8l-9 5.8z" fill="currentColor"/></svg>';
    document.body.insertAdjacentHTML("beforeend", `<button class="motion-toggle" type="button"></button>`);
    document.body.classList.add("has-motion-toggle");
    const mt = document.querySelector(".motion-toggle");
    const paint = () => {
      const label = still() ? "Play motion" : "Pause motion";
      mt.innerHTML = (still() ? playIcon : pauseIcon) + `<span class="sr-only">${label}</span>`;
      mt.title = label;
    };
    paint();
    mt.addEventListener("click", () => {
      html.classList.toggle("motion-paused", !still());
      try { localStorage.setItem("howelln-motion", still() ? "paused" : "playing"); } catch (_) {}
      if (still()) lazyVideos.forEach((v) => v.pause()); else playNear();
      paint();
      announce(still() ? "Motion paused" : "Motion playing");
      document.dispatchEvent(new CustomEvent("motionchange", { detail: { paused: still() } }));
    });
  }
  if (lazyVideos.length && "IntersectionObserver" in window) {
    const vio = new IntersectionObserver((entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) { near.add(v); if (!still()) { v.preload = "auto"; v.play().catch(() => {}); } }
        else { near.delete(v); if (!v.paused) v.pause(); }
      });
    }, { rootMargin: "600px 0px" });
    lazyVideos.forEach((v) => vio.observe(v));
  } else {
    lazyVideos.forEach((v) => { near.add(v); });
    if (!still()) playNear();
  }

  /* ---------- Copy email ---------- */
  document.querySelectorAll(".copy-email").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (!navigator.clipboard) return; // fall back to mailto
      e.preventDefault();
      navigator.clipboard.writeText(el.dataset.email).then(() => {
        el.classList.add("is-copied");
        announce("Email address copied");
        setTimeout(() => el.classList.remove("is-copied"), 1600);
      }, () => { window.location.href = el.href; });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const io = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px 0px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io ? io.observe(el) : el.classList.add("is-in"));

  /* ---------- Footer wordmark: fit to width ---------- */
  const wm = document.getElementById("wordmark");
  function fitText(span) {
    span.style.fontSize = "100px";
    span.style.fontSize = Math.floor(100 * span.parentElement.clientWidth / span.scrollWidth * 0.995) + "px";
  }
  const fitWordmark = () => fitText(wm);
  if (wm) {
    document.fonts && document.fonts.ready.then(fitWordmark);
    window.addEventListener("resize", fitWordmark);
    fitWordmark();
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Links that open a new tab say so to screen readers ---------- */
  document.querySelectorAll('a[target="_blank"]').forEach((a) => {
    if (!a.querySelector(".sr-only")) a.insertAdjacentHTML("beforeend", '<span class="sr-only"> (opens in a new tab)</span>');
  });

  /* ---------- Loader (home) ----------
     A short beat for the wordmark, then out of the way. It doesn't wait for
     window "load": that waits on the reel and every image, which took ~3s live. */
  if (document.body.classList.contains("is-loading")) {
    setTimeout(() => { document.body.classList.remove("is-loading"); showArrival(); }, 700);
  } else if (document.readyState === "complete") showArrival();
  else addEventListener("load", showArrival);
})();
