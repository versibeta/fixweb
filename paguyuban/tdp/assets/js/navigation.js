
const navigationItems = [
  { id: "beranda", label: "Beranda", icon: "home", url: "../beranda/" },
  { id: "diskusi", label: "Diskusi", icon: "chat", url: "../diskusi/" },
  { id: "aspirasi", label: "Aspirasi", icon: "megaphone", url: "../users/" },
  { id: "arsip", label: "Arsip", icon: "archive", url: "../arsip/" },
  { id: "agenda", label: "Agenda", icon: "calendar", url: "../agenda/" },
  { id: "anggota", label: "Anggota", icon: "users", url: "../users/" },
  { id: "iuran", label: "Iuran", icon: "wallet", url: "../iuran/" },
  { id: "umkm", label: "UMKM", icon: "store", url: "../umkm/" },
  { id: "sosmed", label: "Sosmed", icon: "share", url: "../sosmed/" }
];

const navigationIcons = {
  home: '<path d="M3 10l9-7 9 7v11H3z"/><path d="M9 21v-8h6v8"/>',
  chat: '<path d="M3 3h14v11H9l-6 4z"/><path d="M17 8h4v13l-6-4h-5"/>',
  megaphone: '<path d="M3 10l18-6v16L3 14z"/><path d="M6 15l2 6h4l-2-5"/>',
  archive: '<path d="M2 6h8l3 3h9v12H2z"/><path d="M2 6V3h8l3 3h7v3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 11h18"/>',
  users: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M16 3a4 4 0 0 1 0 8M18 14a6 6 0 0 1 4 6"/>',
  wallet: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M21 13h-6v5h6"/>',
  store: '<path d="M3 9l3-6h12l3 6M3 9v2a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9zM5 14v7h14v-7M9 21v-6h6v6"/>',
  share: '<circle cx="18" cy="4" r="3"/><circle cx="5" cy="12" r="3"/><circle cx="18" cy="20" r="3"/><path d="M8 10l7-4M8 14l7 4"/>'
};

const currentPage = document.body.dataset.page || "beranda";
const navRoot = document.getElementById("navigation");

if (navRoot) {
  navRoot.innerHTML = `
    <div class="mobile-nav-bar">
      <button class="nav-toggle" type="button"
        aria-label="Buka menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <span class="mobile-nav-title">Menu Paguyuban</span>
    </div>

    <div class="nav-overlay"></div>

    <nav class="navigation-panel" aria-label="Navigasi utama">
      <div class="mobile-nav-heading">
        <strong>Ruang Digital Paguyuban</strong>
        <button class="nav-close" type="button"
          aria-label="Tutup menu">×</button>
      </div>

      <div class="menu">
        ${navigationItems.map(item => `
          <a href="${item.url}"
             class="menu-item ${currentPage === item.id ? "active" : ""}"
             ${currentPage === item.id ? 'aria-current="page"' : ""}>
            <svg class="icon" viewBox="0 0 24 24"
                 aria-hidden="true">
              ${navigationIcons[item.icon]}
            </svg>
            <span>${item.label}</span>
          </a>
        `).join("")}
      </div>
    </nav>
  `;

  const toggle = navRoot.querySelector(".nav-toggle");
  const close = navRoot.querySelector(".nav-close");
  const overlay = navRoot.querySelector(".nav-overlay");

  function setMenu(open) {
    navRoot.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => setMenu(true));
  close.addEventListener("click", () => setMenu(false));
  overlay.addEventListener("click", () => setMenu(false));

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
  });
}
