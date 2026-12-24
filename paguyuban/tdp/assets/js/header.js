
/* =========================================
   RUANG DIGITAL PAGUYUBAN
   GLOBAL HEADER
   LOGIN & REGISTER DROPDOWN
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
      aria-label="Login atau menu akun"
      aria-expanded="false">

      <span id="ikonAkun">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
          <path d="M10 17l5-5-5-5"/>
          <path d="M15 12H3"/>
        </svg>
      </span>

      <img id="fotoAkun"
        alt="Foto profil" hidden>
    </button>

    <!-- DROPDOWN -->
    <div id="menuAkun" hidden>

      <!-- BELUM LOGIN -->
      <div id="menuBelumLogin">

        <strong>Akun Warga</strong>

        <div class="akun-pilihan">
          <button type="button" id="pilihLogin">
            Masuk
          </button>

          <button type="button" id="pilihDaftar">
            Daftar
          </button>
        </div>

        <!-- FORM LOGIN -->
        <form id="formLogin" hidden>

          <strong>Masuk ke Akun</strong>

          <input
            type="email"
            id="loginEmail"
            placeholder="Email"
            autocomplete="email"
            required>

          <input
            type="password"
            id="loginPassword"
            placeholder="Password"
            autocomplete="current-password"
            required>

          <button type="submit">
            Masuk
          </button>

          <button type="button" id="kembaliLogin">
            Kembali
          </button>

        </form>

        <!-- FORM DAFTAR -->
        <form id="formDaftar" hidden>

          <strong>Daftar Akun Warga</strong>

          <input
            type="text"
            id="daftarNama"
            placeholder="Nama lengkap"
            autocomplete="name"
            required>

          <input
            type="text"
            id="daftarUsername"
            placeholder="Username"
            autocomplete="username"
            required>

          <input
            type="email"
            id="daftarEmail"
            placeholder="Email"
            autocomplete="email"
            required>

          <input
            type="password"
            id="daftarPassword"
            placeholder="Password minimal 6 karakter"
            autocomplete="new-password"
            minlength="6"
            required>

          <button type="submit">
            Daftar
          </button>

          <button type="button" id="kembaliDaftar">
            Kembali
          </button>

        </form>

      </div>

      <!-- SUDAH LOGIN -->
      <div id="menuSudahLogin" hidden>

        <strong id="namaAkun">Akun Warga</strong>

        <div id="usernameAkun" class="muted"></div>

        <hr>

        <a href="../profil/">Profil Saya</a>

        <button id="keluarAkun" type="button">
          Keluar
        </button>

      </div>

      <!-- PESAN -->
      <div id="pesanAkun" role="status"></div>

    </div>
  </div>

</header>
`;

/* =========================================
   ELEMEN
========================================= */

const tombolAkun = document.getElementById("tombolAkun");
const menuAkun = document.getElementById("menuAkun");
const akunHeader = document.getElementById("akunHeader");

const ikonAkun = document.getElementById("ikonAkun");
const fotoAkun = document.getElementById("fotoAkun");

const menuBelumLogin =
  document.getElementById("menuBelumLogin");

const menuSudahLogin =
  document.getElementById("menuSudahLogin");

const formLogin = document.getElementById("formLogin");
const formDaftar = document.getElementById("formDaftar");

const pesanAkun = document.getElementById("pesanAkun");

let penggunaLogin = false;

/* =========================================
   DROPDOWN
========================================= */

function bukaMenuAkun(buka) {

  menuAkun.hidden = !buka;

  tombolAkun.setAttribute(
    "aria-expanded",
    String(buka)
  );

}

tombolAkun.addEventListener("click", () => {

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

/* =========================================
   PESAN
========================================= */

function tampilkanPesan(pesan) {
  pesanAkun.textContent = pesan;
}

function bersihkanPesan() {
  pesanAkun.textContent = "";
}

/* =========================================
   PILIHAN LOGIN / DAFTAR
========================================= */

document.getElementById("pilihLogin")
  .addEventListener("click", () => {

    bersihkanPesan();

    formLogin.hidden = false;
    formDaftar.hidden = true;

  });

document.getElementById("pilihDaftar")
  .addEventListener("click", () => {

    bersihkanPesan();

    formLogin.hidden = true;
    formDaftar.hidden = false;

  });

document.getElementById("kembaliLogin")
  .addEventListener("click", () => {

    formLogin.hidden = true;
    bersihkanPesan();

  });

document.getElementById("kembaliDaftar")
  .addEventListener("click", () => {

    formDaftar.hidden = true;
    bersihkanPesan();

  });

/* =========================================
   LOGIN SUPABASE
========================================= */

formLogin.addEventListener("submit", async (event) => {

  event.preventDefault();

  if (!window.db) {
    tampilkanPesan("Koneksi database belum tersedia.");
    return;
  }

  const email =
    document.getElementById("loginEmail").value.trim();

  const password =
    document.getElementById("loginPassword").value;

  const tombol = formLogin.querySelector(
    'button[type="submit"]'
  );

  tombol.disabled = true;
  tombol.textContent = "Memproses...";

  bersihkanPesan();

  try {

    const { data, error } =
      await window.db.auth.signInWithPassword({
        email,
        password
      });

    if (error) throw error;

    penggunaLogin = true;

    await muatAkunHeader();

    formLogin.reset();

    bukaMenuAkun(false);

  } catch (error) {

    tampilkanPesan(error.message);

  } finally {

    tombol.disabled = false;
    tombol.textContent = "Masuk";

  }

});

/* =========================================
   PENDAFTARAN SUPABASE
========================================= */

formDaftar.addEventListener("submit", async (event) => {

  event.preventDefault();

  if (!window.db) {
    tampilkanPesan("Koneksi database belum tersedia.");
    return;
  }

  const nama =
    document.getElementById("daftarNama").value.trim();

  const username =
    document.getElementById("daftarUsername").value.trim();

  const email =
    document.getElementById("daftarEmail").value.trim();

  const password =
    document.getElementById("daftarPassword").value;

  const tombol = formDaftar.querySelector(
    'button[type="submit"]'
  );

  tombol.disabled = true;
  tombol.textContent = "Memproses...";

  bersihkanPesan();

  try {

    const { data, error } =
      await window.db.auth.signUp({

        email,
        password,

        options: {
          data: {
            full_name: nama,
            username: username
          }
        }

      });

    if (error) throw error;

    formDaftar.reset();

    if (data.session) {

      penggunaLogin = true;

      await muatAkunHeader();

      bukaMenuAkun(false);

    } else {

      tampilkanPesan(
        "Pendaftaran berhasil. Silakan periksa email untuk verifikasi akun."
      );

    }

  } catch (error) {

    tampilkanPesan(error.message);

  } finally {

    tombol.disabled = false;
    tombol.textContent = "Daftar";

  }

});

/* =========================================
   LOGOUT
========================================= */

document.getElementById("keluarAkun")
  .addEventListener("click", async () => {

    if (!window.db) return;

    const { error } =
      await window.db.auth.signOut();

    if (error) {

      tampilkanPesan(error.message);
      return;

    }

    penggunaLogin = false;

    location.reload();

  });

/* =========================================
   MEMUAT STATUS AKUN
========================================= */

async function muatAkunHeader() {

  if (!window.db) return;

  const {
    data: { user },
    error
  } = await window.db.auth.getUser();

  if (error || !user) {

    penggunaLogin = false;

    menuBelumLogin.hidden = false;
    menuSudahLogin.hidden = true;

    ikonAkun.hidden = false;
    fotoAkun.hidden = true;

    tombolAkun.setAttribute(
      "aria-label",
      "Login"
    );

    return;

  }

  penggunaLogin = true;

  menuBelumLogin.hidden = true;
  menuSudahLogin.hidden = false;

  tombolAkun.setAttribute(
    "aria-label",
    "Menu profil"
  );

  const { data: profil, error: profilError } =
    await window.db
      .from("profiles")
      .select("full_name, username, foto_profil")
      .eq("id", user.id)
      .maybeSingle();

  if (profilError) {
    console.error("Gagal memuat profil:", profilError);
  }

  document.getElementById("namaAkun").textContent =
    profil?.full_name ||
    user.user_metadata?.full_name ||
    "Akun Warga";

  document.getElementById("usernameAkun").textContent =
    profil?.username
      ? "@" + profil.username
      : "";

  if (profil?.foto_profil) {

    fotoAkun.src = profil.foto_profil;
    fotoAkun.hidden = false;
    ikonAkun.hidden = true;

  } else {

    fotoAkun.hidden = true;
    ikonAkun.hidden = false;

  }

}

/* =========================================
   MEMANTAU PERUBAHAN STATUS AUTH
========================================= */

async function inisialisasiAkunHeader() {

  if (!window.db) {
    console.error("Supabase belum tersedia.");
    return;
  }

  await muatAkunHeader();

  window.db.auth.onAuthStateChange((event, session) => {

    if (event === "SIGNED_OUT" || !session) {

      penggunaLogin = false;

      menuBelumLogin.hidden = false;
      menuSudahLogin.hidden = true;

      ikonAkun.hidden = false;
      fotoAkun.hidden = true;

    }

  });

}

inisialisasiAkunHeader().catch(console.error);
