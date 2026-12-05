/* =====================================================================
   Rosieskii portfolio — shared components & interactions
   ===================================================================== */

/* ---------- 1. EDIT ME: personal links (leave null until you have them) ---------- */
const SITE = {
  name: "Rosline Tima Willie",
  brand: "Rosieskii",
  email: "roslinetimawillie@gmail.com",
  github: "https://github.com/roslinetimawillie-lgtm",
  resume: "assets/documents/Rosline-Tima-Willie-Resume.pdf",
};

const PAGES = [
  { id: "home", href: "index.html", label: "Home", icon: "home" },
  { id: "about", href: "about.html", label: "About Me", icon: "user" },
  { id: "education", href: "education.html", label: "Education", icon: "grad" },
  { id: "skills", href: "skills.html", label: "Skills", icon: "code" },
  { id: "projects", href: "projects.html", label: "Projects", icon: "folder" },
  { id: "creative", href: "creative.html", label: "Creative Works", icon: "palette" },
  { id: "qualities", href: "qualities.html", label: "Qualities", icon: "sparkles" },
  { id: "contact", href: "contact.html", label: "Contact", icon: "mail" },
];

/* ---------- 2. Outline icon set (24px, stroke) ---------- */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  grad: '<path d="M2 9.5 12 5l10 4.5-10 4.5z"/><path d="M6 11.5V16c3.5 2.7 8.5 2.7 12 0v-4.5"/><path d="M22 9.5V15"/>',
  code: '<path d="m8 6-6 6 6 6"/><path d="m16 6 6 6-6 6"/><path d="m14 4-4 16"/>',
  folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.5-1.3-1.8-1.3-3 0-1 .8-2 2.2-2H17a4 4 0 0 0 4-4c0-3.9-4-7-9-7z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
  sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/><path d="M5 2.5l.6 1.4L7 4.5l-1.4.6L5 6.5l-.6-1.4L3 4.5l1.4-.6z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7"/><circle cx="8" cy="7" r=".6" fill="currentColor"/><path d="M12 17v-4a2.5 2.5 0 0 1 5 0v4"/><path d="M12 10v7"/>',
  download: '<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>',
  arrowR: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  arrowL: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
  arrowUp: '<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  chevL: '<path d="m15 6-6 6 6 6"/>',
  chevR: '<path d="m9 6 6 6-6 6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/>',
  building: '<path d="M4 21V6l8-3 8 3v15"/><path d="M9 21v-5h6v5"/><path d="M8 9h1M15 9h1M8 13h1M15 13h1"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  bookOpen: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>',
  puzzle: '<path d="M10 3h4v2.5a1.5 1.5 0 1 0 3 0V3h4v7h-2.5a1.5 1.5 0 1 0 0 3H21v8h-7v-2.5a1.5 1.5 0 1 0-3 0V21H3v-8h2.5a1.5 1.5 0 1 0 0-3H3V3h7z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.1.7 3.5 2.8 3.5 5.7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0 0 14.6 4.5L21 15"/><path d="M21 20v-5h-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  mountain: '<path d="m3 20 6.5-11 4 6.5 2.5-3.5L21 20z"/><circle cx="17" cy="6" r="2"/>',
  pen: '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/><path d="m14.5 5.5 3 3"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><rect x="3" y="14" width="4.5" height="7" rx="1.5"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.5"/>',
  camera: '<path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.8l1.7-2.5h6l1.7 2.5h2.8A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><circle cx="12" cy="13" r="3.8"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  rotate: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>',
  zoomIn: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/>',
  zoomOut: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v6h6"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  check: '<path d="m4 12.5 5 5L20 6.5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>',
  send: '<path d="M21 3 10 14"/><path d="m21 3-7 18-4-7-7-4z"/>',
  cube: '<path d="M12 2.5 21 7.5v9L12 21.5 3 16.5v-9z"/><path d="M3 7.5l9 5 9-5M12 12.5v9"/>',
  database: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18.5h2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M12.5 15H17"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>',
  git: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 8.5v7M18 10.5c0 4-6 3-10.5 6"/>',
  film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="m21 16-5-5-9 9"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14 -1.5 7 5-3 5 3-1.5-7"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  heart: '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>',
  monitor: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M14 10.5V6a1.5 1.5 0 0 1 3 0v7.5"/><path d="M8 12.5 6.7 11a1.6 1.6 0 0 0-2.4 2.1L8 18.5A6 6 0 0 0 13 21h0a5 5 0 0 0 5-5v-3"/>',
  quote: '<path d="M7 7h4v4c0 3-1.5 5-4 6M14 7h4v4c0 3-1.5 5-4 6"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  feather: '<path d="M20 4c-6 0-12 4-13.5 13.5L5 21"/><path d="M20 4c0 7-5 12-12 12.5"/><path d="M15 9H9"/>',
  rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15 4.5 13.5 8 9h4M9 15l1.5 4.5L15 16v-4"/><path d="M12 9c3-5 7-6 9-6 0 2-1 6-6 9"/><circle cx="15.5" cy="8.5" r="1.3"/>',
};
const icon = (name, cls = "") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] || P.info}</svg>`;
window.icon = icon;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 3. Toast feedback ---------- */
let toastTimer;
function toast(msg, ic = "checkCircle") {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
    document.body.appendChild(t);
  }
  t.innerHTML = icon(ic) + `<span>${msg}</span>`;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3400);
}
window.toast = toast;

/* ---------- 4. Header & footer components ---------- */
function socialLink(kind, label, extraCls = "social") {
  const url = SITE[kind];
  const attrs = url
    ? `href="${url}" target="_blank" rel="noopener"`
    : `href="#" data-missing="${kind}"`;
  return `<a class="${extraCls}" ${attrs} aria-label="${label}${url ? " (opens in new tab)" : " (link to be added)"}" title="${label}">${icon(kind)}</a>`;
}
window.socialLink = socialLink;

function renderHeader() {
  const host = $("#site-header");
  if (!host) return;
  const current = document.body.dataset.page;
  host.outerHTML = `
  <a class="skip-link" href="#main">Skip to main content</a>
  <header class="site-header">
    <nav class="container nav" aria-label="Main navigation">
      <a class="logo" href="index.html" aria-label="Rosieskii, Rosline Tima Willie portfolio home">
        <span class="logo-mark" aria-hidden="true">RTW</span><span>Rosieskii</span>
      </a>
      <ul class="nav-links" id="nav-links">
        ${PAGES.map((p) => `<li><a href="${p.href}"${p.id === current ? ' aria-current="page"' : ""}>${p.label}</a></li>`).join("")}
      </ul>
      <div class="nav-actions">
        <button class="icon-btn theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false">
          ${icon("moon", "i-moon")}${icon("sun", "i-sun")}
        </button>
        <a class="btn btn-light btn-sm nav-cta" href="${SITE.resume}" download data-resume>${icon("download")}Resume</a>
        <button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">${icon("menu")}</button>
      </div>
    </nav>
  </header>`;
}

function renderFooter() {
  const host = $("#site-footer");
  if (!host) return;
  const tools = ["C++", "Java", "Python", "Kotlin", "PHP", "JavaScript", "SQL", "Android Studio", "Blender", "MySQL", "Oracle SQL", "Git & GitHub", "Draw.io", "VS Code"];
  host.outerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="logo" href="index.html"><span class="logo-mark" aria-hidden="true">RTW</span><span>Rosieskii</span></a>
          <p>Portfolio of Rosline Tima Willie (Rose): Computer Science (Software Development) student at UTeM, combining creativity and technology.</p>
          <div class="socials">
            ${socialLink("github", "GitHub")}
            <a class="social" href="contact.html" aria-label="Contact page">${icon("mail")}</a>
          </div>
        </div>
        <div>
          <h2>Explore</h2>
          <ul class="footer-links">${PAGES.map((p) => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul>
          <h2 style="margin-top:2rem">Tools I've Explored</h2>
          <div class="footer-tools">${tools.map((t) => `<span>${t}</span>`).join("")}</div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Rosline Tima Willie · Rosieskii. All rights reserved.</span>
        <span>Designed & built for HCI · FTMK, UTeM · Miri, Sarawak → Melaka</span>
      </div>
    </div>
  </footer>
  <button class="back-to-top" type="button" aria-label="Back to top">${icon("arrowUp")}</button>`;
}

/* ---------- 5. Icons in markup: <span data-icon="name"></span> ---------- */
function laurelSVG() {
  let leaves = "";
  for (let k = 0; k < 8; k++) {
    const th = (100 + k * 15) * Math.PI / 180, x = 75 + 52 * Math.cos(th), y = 42 + 52 * Math.sin(th);
    const rot = (th * 180 / Math.PI) + 90 + 35;
    leaves += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="4" ry="9" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="currentColor" opacity="${(.55 + k * .05).toFixed(2)}"/>`;
  }
  const branch = `<path d="M70 94 A52 52 0 0 1 30 9" fill="none" stroke="currentColor" stroke-width="2"/>${leaves}`;
  return `<svg class="l" viewBox="0 0 150 100" aria-hidden="true">${branch}<g transform="translate(150 0) scale(-1 1)">${branch}</g></svg>`;
}

function hydrateIcons(root = document) {
  $$("[data-laurel]", root).forEach((el) => el.insertAdjacentHTML("afterbegin", laurelSVG()));
  $$("[data-icon]", root).forEach((el) => {
    if (el.dataset.iconDone) return;
    el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon));
    el.dataset.iconDone = "1";
  });
}

/* ---------- 6. Theme ---------- */
function initTheme() {
  const btn = $(".theme-toggle");
  const apply = (t) => {
    document.documentElement.dataset.theme = t;
    if (btn) {
      btn.setAttribute("aria-pressed", t === "dark");
      btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  };
  apply(document.documentElement.dataset.theme || "light");
  btn?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("rtw-theme", next); } catch (e) {}
    toast(next === "dark" ? "Dark mode on" : "Light mode on", next === "dark" ? "moon" : "sun");
  });
}

/* ---------- 7. Mobile menu ---------- */
function initMenu() {
  const btn = $(".menu-toggle"), links = $("#nav-links");
  if (!btn || !links) return;
  const set = (open) => {
    links.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    btn.innerHTML = icon(open ? "x" : "menu");
  };
  btn.addEventListener("click", () => set(!links.classList.contains("open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && links.classList.contains("open")) { set(false); btn.focus(); } });
  links.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 900) set(false); });
}

/* ---------- 8. Page transitions ---------- */
function initTransitions() {
  document.body.classList.add("page-enter");
  if (reduceMotion) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("download")) return;
    const href = a.getAttribute("href");
    if (!/^[\w-]+\.html(#.*)?$/.test(href)) return;
    const samePage = href.split("#")[0] === location.pathname.split("/").pop() || (href.startsWith("index.html") && /\/$/.test(location.pathname));
    if (samePage && href.includes("#")) return;
    e.preventDefault();
    document.body.classList.add("page-leave");
    setTimeout(() => { location.href = href; }, 220);
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("page-leave"); });
}

/* ---------- 9. Scroll reveal ---------- */
function initReveal() {
  const els = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach((el) => io.observe(el));
}
/* Reveal everything instantly (useful before taking full-page screenshots): add ?static to the URL or press Shift+R */
function revealAll() { $$(".reveal").forEach((el) => el.classList.add("in")); }

/* ---------- 10. Back to top ---------- */
function initBackToTop() {
  const b = $(".back-to-top");
  if (!b) return;
  const onScroll = () => b.classList.toggle("show", window.scrollY > 500);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  b.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    ($("#main") || document.body).focus({ preventScroll: true });
  });
  $$("[data-back-top]").forEach((x) => x.addEventListener("click", (e) => { e.preventDefault(); b.click(); }));
}

/* ---------- 11. Missing links / resume feedback ---------- */
function initPlaceholders() {
  document.addEventListener("click", (e) => {
    const m = e.target.closest("[data-missing]");
    if (m) {
      e.preventDefault();
      const kind = m.dataset.missing;
      toast(`${kind === "github" ? "GitHub" : "This"} link will be added soon (edit SITE in js/main.js).`, "info");
    }
    if (e.target.closest("[data-resume]")) toast("Downloading resume (placeholder file, to be replaced with the final resume).", "download");
  });
}

/* ---------- 12. Typed hero text ---------- */
function initTyped() {
  const el = $("[data-typed]");
  if (!el) return;
  const words = JSON.parse(el.dataset.typed);
  const out = el.querySelector(".typed-text");
  if (reduceMotion) { out.textContent = words[0]; return; }
  let w = 0, i = 0, del = false;
  const tick = () => {
    const word = words[w];
    out.textContent = word.slice(0, i);
    if (!del && i < word.length) { i++; setTimeout(tick, 55); }
    else if (!del) { del = true; setTimeout(tick, 2200); }
    else if (i > 0) { i--; setTimeout(tick, 28); }
    else { del = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
  };
  tick();
}

/* ---------- 13. Expanders (timeline, skills, qualities) ---------- */
function initExpanders() {
  $$("[data-expand]").forEach((btn) => {
    const target = document.getElementById(btn.getAttribute("aria-controls"));
    if (!target) return;
    const label = btn.querySelector(".label-text");
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", open);
      target.classList.toggle("open", open);
      target.setAttribute("aria-hidden", !open);
      $$("a, button, input", target).forEach((f) => f.tabIndex = open ? 0 : -1);
      if (label) label.textContent = open ? (btn.dataset.less || "Show less") : (btn.dataset.more || "Read more");
    });
    const startOpen = btn.getAttribute("aria-expanded") === "true";
    target.classList.toggle("open", startOpen);
    target.setAttribute("aria-hidden", !startOpen);
    if (!startOpen) $$("a, button, input", target).forEach((f) => f.tabIndex = -1);
  });
  $$("[data-expand-all]").forEach((b) => b.addEventListener("click", () => {
    const scope = document.getElementById(b.dataset.expandAll);
    const btns = $$("[data-expand]", scope);
    const anyClosed = btns.some((x) => x.getAttribute("aria-expanded") !== "true");
    btns.forEach((x) => { if ((x.getAttribute("aria-expanded") === "true") !== anyClosed) x.click(); });
    b.querySelector(".label-text").textContent = anyClosed ? "Collapse all" : "Expand all";
  }));
}

/* ---------- 14. Filters ---------- */
function initFilters() {
  $$("[data-filter-group]").forEach((group) => {
    const target = document.getElementById(group.dataset.filterGroup);
    const status = document.getElementById(group.dataset.status);
    const items = $$("[data-category]", target);
    const btns = $$("[data-filter]", group);
    btns.forEach((b) => {
      const f = b.dataset.filter;
      const n = f === "all" ? items.length : items.filter((it) => it.dataset.category.split(" ").includes(f)).length;
      b.insertAdjacentHTML("beforeend", ` <span class="count" aria-hidden="true">${n}</span>`);
      b.setAttribute("aria-pressed", f === "all");
      b.addEventListener("click", () => {
        btns.forEach((x) => x.setAttribute("aria-pressed", x === b));
        let shown = 0;
        items.forEach((it) => {
          const show = f === "all" || it.dataset.category.split(" ").includes(f);
          it.classList.toggle("is-hidden", !show);
          it.classList.remove("filter-anim");
          if (show) { shown++; void it.offsetWidth; it.classList.add("filter-anim"); it.classList.add("in"); }
        });
        if (status) status.textContent = f === "all" ? `Showing all ${shown} items` : `Showing ${shown} of ${items.length} · ${b.firstChild.textContent.trim()}`;
      });
    });
  });
}

/* ---------- 15. Focus trap helper for dialogs ---------- */
function trapFocus(container, e) {
  if (e.key !== "Tab") return;
  const f = $$('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])', container).filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ---------- 16. Lightbox ---------- */
function initLightbox() {
  const triggers = $$("[data-lightbox]");
  if (!triggers.length) return;
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Image viewer");
  lb.innerHTML = `
    <button class="lb-btn lb-close" type="button" aria-label="Close image viewer">${icon("x")}</button>
    <button class="lb-btn lb-prev" type="button" aria-label="Previous image">${icon("chevL")}</button>
    <figure><img alt=""><figcaption><span class="cap"></span><span class="count"></span></figcaption></figure>
    <button class="lb-btn lb-next" type="button" aria-label="Next image">${icon("chevR")}</button>`;
  document.body.appendChild(lb);
  const img = $("img", lb), cap = $(".cap", lb), cnt = $(".count", lb);
  let list = [], idx = 0, opener = null;
  const show = (i) => {
    idx = (i + list.length) % list.length;
    const t = list[idx], im = $("img", t);
    img.src = im.currentSrc || im.src; img.alt = im.alt;
    cap.textContent = t.dataset.caption || im.alt;
    cnt.textContent = `${idx + 1} / ${list.length}`;
    $(".lb-prev", lb).hidden = $(".lb-next", lb).hidden = list.length < 2;
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
  };
  const open = (t) => {
    opener = t;
    list = $$(`[data-lightbox="${t.dataset.lightbox}"]`).filter((x) => !x.closest(".is-hidden") && !x.closest(".modal"));
    if (t.closest(".modal")) list = $$(`[data-lightbox="${t.dataset.lightbox}"]`, t.closest(".modal"));
    lb.classList.add("open"); document.body.classList.add("no-scroll");
    show(list.indexOf(t)); $(".lb-close", lb).focus();
  };
  const close = () => {
    lb.classList.remove("open");
    if (!$(".modal.open")) document.body.classList.remove("no-scroll");
    opener?.focus();
  };
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-lightbox]"); if (t) { e.preventDefault(); open(t); } });
  $(".lb-close", lb).addEventListener("click", close);
  $(".lb-prev", lb).addEventListener("click", () => show(idx - 1));
  $(".lb-next", lb).addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.stopPropagation(); close(); }
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
    trapFocus(lb, e);
  });
  let sx = null;
  lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); sx = null; });
}

/* ---------- 17. Project modal (content cloned from the case study on the page) ---------- */
function initModal() {
  const triggers = $$("[data-project]");
  if (!triggers.length) return;
  const m = document.createElement("div");
  m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-labelledby", "modal-title");
  m.innerHTML = `<div class="modal-dialog"><button class="modal-close" type="button" aria-label="Close project details">${icon("x")}</button><div class="modal-body"></div></div>`;
  document.body.appendChild(m);
  const body = $(".modal-body", m);
  let opener = null;
  const close = () => { m.classList.remove("open"); document.body.classList.remove("no-scroll"); opener?.focus(); };
  const open = (id, btn) => {
    const src = document.getElementById(id);
    if (!src) return;
    opener = btn;
    const firstImg = $(".case-media img, .phones img", src);
    const head = $(".case-head", src).cloneNode(true);
    $$(".btn-row, .btn", head).forEach((x) => x.remove());
    const h = $("h3", head); h.id = "modal-title";
    const grid = $(".case-grid", src).cloneNode(true);
    const media = $$(".case-media .zoomable, .phones .zoomable", src).map((z) => { const c = z.cloneNode(true); c.dataset.lightbox = "modal-" + id; return c; });
    body.innerHTML = `
      <div class="modal-hero">${firstImg ? `<img src="${firstImg.getAttribute("src")}" alt="${firstImg.alt}">` : ""}</div>
      <div class="modal-content"></div>`;
    const content = $(".modal-content", body);
    content.append(head, grid);
    if (media.length) { const mg = document.createElement("div"); mg.className = "case-media"; media.forEach((x) => mg.append(x)); content.append(mg); }
    content.insertAdjacentHTML("beforeend", `<div class="btn-row" style="margin-top:1.6rem">
      <button class="btn btn-outline" type="button" data-close-modal>${icon("x")}Close</button></div>`);
    m.classList.add("open"); document.body.classList.add("no-scroll");
    $(".modal-dialog", m).scrollTop = 0;
    $(".modal-close", m).focus();
  };
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-project]"); if (t) { e.preventDefault(); open(t.dataset.project, t); } });
  $(".modal-close", m).addEventListener("click", close);
  m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close-modal]")) close(); });
  m.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$(".lightbox.open")) close(); trapFocus(m, e); });
}

/* ---------- 18. 3D model viewer controls (Google <model-viewer>) ---------- */
function initViewers() {
  $$("[data-viewer]").forEach((wrap) => {
    const mv = $("model-viewer", wrap);
    const status = $(".viewer-status span:last-child", wrap);
    if (!mv) return;
    const fallback = mv.dataset.fallback;
    let usedFallback = false;
    mv.addEventListener("error", () => {
      if (fallback && !usedFallback) {
        usedFallback = true; mv.src = fallback;
        if (status) status.textContent = "Demo stand-in hand · add assets/models/signbim-hand.glb";
      } else if (status) status.textContent = "3D model unavailable (check your connection)";
    });
    mv.addEventListener("load", () => {
      if (status) status.textContent = /demo-hand/.test(mv.src)
        ? "Demo stand-in hand · swap in your SignBIM GLB"
        : "SignBIM hand model loaded";
      if (mv.availableAnimations?.length && !reduceMotion) mv.play();
      sync();
    });
    const playBtn = $('[data-act="toggle"]', wrap), rotBtn = $('[data-act="rotate"]', wrap);
    const sync = () => {
      if (playBtn) {
        const playing = !mv.paused;
        playBtn.innerHTML = icon(playing ? "pause" : "play");
        playBtn.setAttribute("aria-label", playing ? "Pause animation" : "Play animation");
        playBtn.setAttribute("aria-pressed", playing);
      }
      if (rotBtn) rotBtn.setAttribute("aria-pressed", mv.autoRotate);
    };
    mv.addEventListener("play", sync); mv.addEventListener("pause", sync);
    $$("[data-act]", wrap).forEach((b) => b.addEventListener("click", () => {
      const act = b.dataset.act;
      if (act === "toggle") { mv.paused ? mv.play() : mv.pause(); toast(mv.paused ? "Animation paused" : "Animation playing", mv.paused ? "pause" : "play"); }
      if (act === "rotate") { mv.autoRotate = !mv.autoRotate; toast(mv.autoRotate ? "Auto-rotate on" : "Auto-rotate off", "rotate"); }
      if (act === "zoomIn" || act === "zoomOut") {
        const o = mv.getCameraOrbit();
        const r = o.radius * (act === "zoomIn" ? 0.8 : 1.25);
        mv.cameraOrbit = `${o.theta}rad ${o.phi}rad ${r}m`;
      }
      if (act === "reset") {
        mv.cameraOrbit = mv.dataset.orbit || "0deg 75deg 105%"; mv.fieldOfView = "auto";
        mv.currentTime = 0; mv.jumpCameraToGoal?.(); toast("View reset", "reset");
      }
      sync();
    }));
    customElements.whenDefined("model-viewer").then(sync);
  });
}

/* ---------- 19. Video placeholders with user-controlled playback ---------- */
function initVideos() {
  $$("[data-video]").forEach((wrap) => {
    const v = $("video", wrap), btn = $(".play", wrap);
    let missing = false;
    v.addEventListener("error", () => { missing = true; }, true);
    $$("source", v).forEach((s) => s.addEventListener("error", () => { missing = true; }));
    btn?.addEventListener("click", async () => {
      if (missing || v.networkState === 3) { toast(`Video coming soon: add ${wrap.dataset.video} to show the demonstration.`, "film"); return; }
      try { v.controls = true; await v.play(); wrap.classList.add("playing"); }
      catch { toast(`Video coming soon: add ${wrap.dataset.video} to show the demonstration.`, "film"); v.controls = false; }
    });
    v.addEventListener("pause", () => { if (v.currentTime === 0 || v.ended) wrap.classList.remove("playing"); });
  });
}

/* ---------- 20. Contact form ---------- */
function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;
  const fb = $("#form-feedback");
  const rules = {
    name: (v) => v.trim().length >= 2 || "Please enter your full name (at least 2 characters).",
    email: (v) => (!v.trim() ? "Please enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address, e.g. name@example.com."),
    subject: (v) => v.trim().length >= 3 || "Please add a short subject (at least 3 characters).",
    message: (v) => v.trim().length >= 10 || "Please write a message of at least 10 characters.",
  };
  const check = (input) => {
    const res = rules[input.name](input.value);
    const field = input.closest(".field"), err = $(".error span", field);
    const ok = res === true;
    field.classList.toggle("invalid", !ok);
    field.classList.toggle("valid", ok && input.value.trim() !== "");
    input.setAttribute("aria-invalid", !ok);
    err.textContent = ok ? "" : res;
    return ok;
  };
  const inputs = $$("input, textarea", form);
  inputs.forEach((i) => {
    i.addEventListener("blur", () => { if (i.value) check(i); });
    i.addEventListener("input", () => { if (i.closest(".field").classList.contains("invalid") || i.closest(".field").classList.contains("valid")) check(i); });
  });
  const msg = $("#message"), counter = $("#msg-count");
  msg?.addEventListener("input", () => { counter.textContent = `${msg.value.length} / 1000`; });
  const showFb = (type, html) => { fb.className = `form-feedback show ${type}`; fb.innerHTML = html; fb.focus(); };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = inputs.filter((i) => !check(i));
    if (bad.length) {
      showFb("err", `${icon("alert")}<div><strong>Please fix ${bad.length} field${bad.length > 1 ? "s" : ""}.</strong> Check the highlighted fields and try again.</div>`);
      bad[0].focus();
      return;
    }
    const btn = $('[type="submit"]', form);
    btn.disabled = true; btn.innerHTML = `${icon("clock")}Checking…`;
    setTimeout(() => {
      btn.disabled = false; btn.innerHTML = `${icon("send")}Send Message`;
      showFb("ok", `${icon("checkCircle")}<div><strong>Your message passed validation.</strong> This is a <em>demonstration form</em> with no backend connected, so the message was <strong>not sent</strong>. Please contact Rose by email instead.</div>`);
      toast("Demo only: message validated but not sent", "info");
    }, 700);
  });
  form.addEventListener("reset", () => {
    setTimeout(() => {
      $$(".field", form).forEach((f) => f.classList.remove("invalid", "valid"));
      inputs.forEach((i) => i.removeAttribute("aria-invalid"));
      fb.className = "form-feedback"; if (counter) counter.textContent = "0 / 1000";
      toast("Form cleared", "refresh"); inputs[0].focus();
    });
  });
}

function initCopyEmail() {
  $$("[data-copy-email]").forEach((b) => b.addEventListener("click", async () => {
    if (!SITE.email) { toast("Email address not added yet (edit SITE.email in js/main.js).", "info"); return; }
    try { await navigator.clipboard.writeText(SITE.email); b.innerHTML = `${icon("check")}Copied!`; toast("Email address copied to clipboard"); setTimeout(() => { b.innerHTML = `${icon("copy")}Copy`; }, 2000); }
    catch { toast("Could not copy automatically. Please select the email manually.", "alert"); }
  }));
  $$("[data-email]").forEach((el) => {
    if (SITE.email) el.innerHTML = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;
  });
  $$("[data-link]").forEach((el) => {
    const url = SITE[el.dataset.link];
    if (url) el.innerHTML = `<a href="${url}" target="_blank" rel="noopener">${url.replace(/^https?:\/\//, "")}</a>`;
  });
}

/* ---------- 21. Count-up for CGPA ring ---------- */
function initRings() {
  $$("[data-ring]").forEach((r) => {
    const val = parseFloat(r.dataset.ring), max = parseFloat(r.dataset.max || 4);
    const c = $("circle.prog", r), len = 2 * Math.PI * 64;
    c.style.strokeDasharray = len;
    c.style.strokeDashoffset = len;
    const run = () => { c.style.transition = reduceMotion ? "none" : "stroke-dashoffset 1.6s cubic-bezier(.22,.8,.3,1)"; c.style.strokeDashoffset = len * (1 - val / max); };
    if (!("IntersectionObserver" in window)) return run();
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: .4 });
    io.observe(r);
  });
}

/* ---------- Boot ---------- */
document.documentElement.classList.remove("no-js");
renderHeader();
renderFooter();
hydrateIcons();
initTheme();
initMenu();
initTransitions();
initReveal();
initBackToTop();
initPlaceholders();
initTyped();
initExpanders();
initFilters();
initLightbox();
initModal();
initViewers();
initVideos();
initContactForm();
initCopyEmail();
initRings();
if (/[?&]static\b/.test(location.search)) revealAll();
document.addEventListener("keydown", (e) => { if (e.shiftKey && e.key === "R" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { revealAll(); toast("All sections revealed for screenshots"); } });
