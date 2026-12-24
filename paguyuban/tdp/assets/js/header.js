
/* =========================================
   RUANG DIGITAL PAGUYUBAN
   GLOBAL HEADER
========================================= */

document.getElementById("header").innerHTML = `
<header class="header">

  <!-- TOGGLE NAVIGASI -->
  <button class="nav-toggle" type="button"
    aria-label="Buka menu" aria-expanded="false">
    <span></span>
    <span></span>
  </button>

  <!-- JUDUL -->
  <div class="header-title">
    <h1>Ruang Digital Paguyuban</h1>
    <div class="subtitle">
      Community Social Network
    </div>
  </div>

  <!-- AKUN -->
  <div id="akunHeader">

    <button id="tombolAkun" type="button"
      aria-label="Login"
      aria-expanded="false">

      <!-- IKON LOGIN -->
      <span id="ikonAkun">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
          <path d="M10 17l5-5-5-5"/>
          <path d="M15 12H3"/>
        </svg>
      </span>

      <!-- FOTO PROFIL -->
      <img id="fotoAkun"
        alt="Foto profil" hidden>
    </button>

    <!-- DROPDOWN -->
    <div id="menuAkun" hidden>

      <strong id="namaAkun">Akun Warga</strong>
      <div id="usernameAkun" class="muted"></div>

      <hr>

      <a href="../profil/">Profil Saya</a>

      <button id="keluarAkun" type="button">
        Keluar
      </button>

    </div>
  </div>

</header>
`;

const tombolAkun = document.getElementById("tombolAkun");
const menuAkun = document.getElementById("menuAkun");
const ikonAkun = document.getElementById("ikonAkun");
const fotoAkun = document.getElementById("fotoAkun");
const akunHeader = document.getElementById("akunHeader");

let penggunaLogin = false;

/* MENU AKUN */

function bukaMenuAkun(buka) {
  if (!penggunaLogin) return;

  menuAkun.hidden = !buka;
  tombolAkun.setAttribute(
    "aria-expanded",
    String(buka)
  );
}

/* KLIK AKUN */

tombolAkun.addEventListener("click", () => {

  if (!penggunaLogin) {
    location.href = "../users/";
    return;
  }

  bukaMenuAkun(menuAkun.hidden);
});

/* KLIK DI LUAR */

document.addEventListener("click", (event) => {
  if (!akunHeader.contains(event.target)) {
    bukaMenuAkun(false);
  }
});

/* ESCAPE */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    bukaMenuAkun(false);
  }
});

/* LOGOUT */

document.getElementById("keluarAkun")
  .addEventListener("click", async () => {

    const { error } = await window.db.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    location.href = "../beranda/";
  });

/* MEMUAT STATUS AKUN */

async function muatAkunHeader() {

  if (!window.db) return;

  const {
    data: { user },
    error
  } = await window.db.auth.getUser();

  if (error || !user) return;

  penggunaLogin = true;

  tombolAkun.setAttribute(
    "aria-label",
    "Menu profil"
  );

  const { data: profil } = await window.db
    .from("profiles")
    .select("full_name, username, foto_profil")
    .eq("id", user.id)
    .maybeSingle();

  document.getElementById("namaAkun").textContent =
    profil?.full_name || "Akun Warga";

  document.getElementById("usernameAkun").textContent =
    profil?.username ? "@" + profil.username : "";

  if (profil?.foto_profil) {
    fotoAkun.src = profil.foto_profil;
    fotoAkun.hidden = false;
    ikonAkun.hidden = true;
  }
}

muatAkunHeader().catch(console.error);
