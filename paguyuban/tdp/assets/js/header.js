
document.getElementById("header").innerHTML = `
<header class="header">

  <a class="header-home" href="../beranda/"
     aria-label="Kembali ke Beranda">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 10.5L12 3l9 7.5"/>
      <path d="M5 9v12h14V9"/>
      <path d="M9 21v-7h6v7"/>
    </svg>
  </a>

  <div class="header-title">
    <h1>Ruang Digital Paguyuban</h1>
    <div class="subtitle">Community Social Network</div>
  </div>

  <button class="nav-toggle" type="button"
    aria-label="Buka menu" aria-expanded="false">
    <span></span>
    <span></span>
  </button>

</header>
`;
