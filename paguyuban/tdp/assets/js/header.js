document.getElementById("header").innerHTML = `
<header class="header" style="display:flex; align-items:center;">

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
  <div class="subtitle">
    <span>Nama</span>
    <span class="title-arrow">⌄</span>
  </div>
</div>

  <div id="akunHeader" style="position:relative;">
    <button id="tombolAkun" type="button"
      aria-label="Menu profil"
      aria-expanded="false"
      style="width:38px;height:38px;padding:0;
             border-radius:50%;overflow:hidden;">
      <span id="ikonAkun">👤</span>
      <img id="fotoAkun" alt="Foto profil" hidden
        style="width:100%;height:100%;object-fit:cover;">
    </button>

    <div id="menuAkun" hidden
      style="position:absolute;right:0;top:46px;z-index:999;
             width:210px;padding:14px;background:#171c24;
             border:1px solid #414141;border-radius:8px;">
      <strong id="namaAkun">Akun Warga</strong>
      <div id="usernameAkun" class="muted"></div>
      <hr style="margin:10px 0;">
      <a href="../profile/" style="display:block;padding:8px 0;">
        Profil Saya
      </a>
      <button id="keluarAkun" type="button"
        style="width:100%;text-align:left;">Keluar</button>
    </div>
  </div>

</header>
`;

const tombolAkun = document.getElementById("tombolAkun");
const menuAkun = document.getElementById("menuAkun");

function bukaMenuAkun(buka) {
  menuAkun.hidden = !buka;
  tombolAkun.setAttribute("aria-expanded", String(buka));
}

tombolAkun.addEventListener("click", () => {
  bukaMenuAkun(menuAkun.hidden);
});

document.addEventListener("click", (event) => {
  if (!document.getElementById("akunHeader").contains(event.target)) {
    bukaMenuAkun(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") bukaMenuAkun(false);
});

document.getElementById("keluarAkun").addEventListener("click", async () => {
  const { error } = await window.db.auth.signOut();
  if (error) {
    alert(error.message);
    return;
  }
  location.href = "../";
});

async function muatAkunHeader() {
  if (!window.db) return;

  const { data: { user }, error } = await window.db.auth.getUser();
  if (error || !user) return;

  const { data: profil } = await window.db
    .from("profiles")
    .select("full_name, username, foto_profil")
    .eq("id", user.id)
    .maybeSingle();

  if (!profil) return;

  document.getElementById("namaAkun").textContent =
    profil.full_name || "Akun Warga";

  document.getElementById("usernameAkun").textContent =
    profil.username ? "@" + profil.username : "";

  if (profil.foto_profil) {
    const foto = document.getElementById("fotoAkun");
    foto.src = profil.foto_profil;
    foto.hidden = false;
    document.getElementById("ikonAkun").hidden = true;
  }
}

muatAkunHeader().catch(console.error);
