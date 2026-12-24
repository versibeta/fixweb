
document.getElementById("header").innerHTML = `
<header class="header">

  <button class="nav-toggle" type="button"
    aria-label="Buka menu" aria-expanded="false">
    <span></span>
    <span></span>
  </button>

  <svg class="icon logo" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="9" cy="7" r="4"/>
    <path d="M2 21v-2a7 7 0 0 1 14 0v2"/>
    <path d="M16 3a4 4 0 0 1 0 8"/>
    <path d="M18 14a6 6 0 0 1 4 6"/>
  </svg>

  <div class="header-title">
    <h1>Ruang Digital Paguyuban</h1>
    <div class="subtitle">Community Social Network</div>
  </div>

</header>
`;
