
document.getElementById("header").innerHTML = `
<header class="header" style="display:flex; align-items:center;">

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
      <span>Community Social Network</span>
    </div>
  </div>

  <!-- AKUN -->
  <div id="akunHeader" style="position:relative; margin-left:auto;">

    <!-- IKON LOGIN / FOTO PROFIL -->
    <button id="tombolAkun" type="button"
      aria-label="Login"
      aria-expanded="false"
      style="width:auto;height:auto;padding:4px;
             border:0;background:transparent;
             border-radius:0;box-shadow:none;
             cursor:pointer;">

      <span id="ikonAkun"
        style="font-size:23px;color:#bfdbfe;">⇥</span>

      <img id="fotoAkun" alt="Foto profil" hidden
        style="width:38px;height:38px;object-fit:cover;
               border-radius:50%;">
    </button>

    <!-- MENU PROFIL -->
    <div id="menuAkun" hidden
      style="position:absolute;right:0;top:46px;z-index:999;
             width:210px;padding:14px;background:#171c24;
             border:1px solid #414141;border-radius:8px;">

      <strong id="namaAkun">Akun Warga</strong>
      <div id="usernameAkun" class="muted"></div>

      <hr style="margin:10px 0;">

      <a href="../profil/" style="display:block;padding:8px 0;">
        Profil Saya
      </a>

      <button id="keluarAkun" type="button"
        style="width:100%;text-align:left;">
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

function bukaMenuAkun(buka) {
  if (!penggunaLogin) return;

  menuAkun.hidden = !buka;
  tombolAkun.setAttribute("aria-expanded", String(buka));
}

// KLIK IKON / FOTO
tombolAkun.addEventListener("click", () => {
  if (!penggunaLogin) {
    location.href = "../users/";
    return;
  }

  bukaMenuAkun(menuAkun.hidden);
});

// KLIK DI LUAR MENU
document.addEventListener("click", (event) => {
  if (!akunHeader.contains(event.target)) {
    bukaMenuAkun(false);
  }
});

// TOMBOL ESCAPE
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    bukaMenuAkun(false);
  }
});

// KELUAR
document.getElementById("keluarAkun")
  .addEventListener("click", async () => {

    const { error } = await window.db.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    location.href = "../beranda/";
  });

// MEMUAT STATUS AKUN
async function muatAkunHeader() {
  if (!window.db) return;

  const {
    data: { user },
    error
  } = await window.db.auth.getUser();

  if (error || !user) return;

  penggunaLogin = true;

  tombolAkun.setAttribute("aria-label", "Menu profil");

  const { data: profil } = await window.db
    .from("profiles")
    .select("full_name, username, foto_profil")
    .eq("id", user.id)
    .maybeSingle();

  if (!profil) {
    ikonAkun.textContent = "👤";
    return;
  }

  document.getElementById("namaAkun").textContent =
    profil.full_name || "Akun Warga";

  document.getElementById("usernameAkun").textContent =
    profil.username ? "@" + profil.username : "";

  if (profil.foto_profil) {
    fotoAkun.src = profil.foto_profil;
    fotoAkun.hidden = false;
    ikonAkun.hidden = true;
  }
}

muatAkunHeader().catch(console.error);
