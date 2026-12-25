/* =========================================
   RUANG DIGITAL PAGUYUBAN
   GLOBAL HEADER
   LOGIN / REGISTER DROPDOWN
   SUPABASE AUTHENTICATION
========================================= */

const headerContainer = document.getElementById("header");

if (!headerContainer) {

  console.error("Elemen #header tidak ditemukan.");

} else {

  headerContainer.innerHTML = `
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

          <div class="akun-pilihan" id="pilihanAkun">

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
              type="text"
              id="loginUsername"
              placeholder="Username"
              autocomplete="username"
              required>

            <input
              type="password"
              id="loginPassword"
              placeholder="Password"
              autocomplete="current-password"
              required>

            <button type="submit" id="tombolLogin">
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
              placeholder="Password"
              autocomplete="new-password"
              minlength="6"
              required>

            <input
              type="password"
              id="daftarKonfirmasi"
              placeholder="Ulangi password"
              autocomplete="new-password"
              minlength="6"
              required>

            <button type="submit" id="tombolDaftar">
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
        <div id="pesanAkun"
          role="status"
          aria-live="polite">
        </div>

      </div>

    </div>

  </header>
  `;


  /* =========================================
     ELEMEN DOM
  ========================================= */

  const $ = (id) => document.getElementById(id);

  const tombolAkun = $("tombolAkun");
  const menuAkun = $("menuAkun");
  const akunHeader = $("akunHeader");

  const ikonAkun = $("ikonAkun");
  const fotoAkun = $("fotoAkun");

  const menuBelumLogin = $("menuBelumLogin");
  const menuSudahLogin = $("menuSudahLogin");

  const pilihanAkun = $("pilihanAkun");

  const formLogin = $("formLogin");
  const formDaftar = $("formDaftar");

  const pesanAkun = $("pesanAkun");

  let penggunaLogin = false;


  /* =========================================
     IKON AKUN
  ========================================= */

  const ikonLoginHTML = `
  <svg viewBox="0 0 24 24"
       aria-hidden="true"
       fill="none"
       stroke="currentColor"
       stroke-width="2"
       stroke-linecap="round"
       stroke-linejoin="round">
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
    <path d="M10 17l5-5-5-5"/>
    <path d="M15 12H3"/>
  </svg>
  `;

  const ikonProfilHTML = `
  <svg viewBox="0 0 24 24"
       aria-hidden="true"
       fill="none"
       stroke="currentColor"
       stroke-width="2"
       stroke-linecap="round"
       stroke-linejoin="round">
    <circle cx="12" cy="8" r="4"/>
    <path d="M4 21a8 8 0 0 1 16 0"/>
  </svg>
  `;


  /* =========================================
     DROPDOWN AKUN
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
     TAMPILAN FORM
  ========================================= */

  function tampilkanPilihan() {

    pilihanAkun.hidden = false;
    formLogin.hidden = true;
    formDaftar.hidden = true;

    bersihkanPesan();

  }

  function tampilkanLogin() {

    pilihanAkun.hidden = true;
    formLogin.hidden = false;
    formDaftar.hidden = true;

    bersihkanPesan();

    $("loginUsername").focus();

  }

  function tampilkanDaftar() {

    pilihanAkun.hidden = true;
    formLogin.hidden = true;
    formDaftar.hidden = false;

    bersihkanPesan();

    $("daftarUsername").focus();

  }


  /* =========================================
     PILIH LOGIN / DAFTAR
  ========================================= */

  $("pilihLogin").addEventListener(
    "click",
    tampilkanLogin
  );

  $("pilihDaftar").addEventListener(
    "click",
    tampilkanDaftar
  );

  $("kembaliLogin").addEventListener(
    "click",
    tampilkanPilihan
  );

  $("kembaliDaftar").addEventListener(
    "click",
    tampilkanPilihan
  );


  /* =========================================
     LOGIN DENGAN USERNAME
     EDGE FUNCTION: smooth-function
  ========================================= */

  formLogin.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (!window.db) {

      alert("Koneksi Supabase belum tersedia.");

      return;

    }

    const username =
      $("loginUsername").value.trim();

    const password =
      $("loginPassword").value;

    const tombol = $("tombolLogin");

    tombol.disabled = true;
    tombol.textContent = "Memproses...";

    bersihkanPesan();

    try {

      /*
        PANGGIL EDGE FUNCTION
      */

      const { data, error } =
        await window.db.functions.invoke(
          "smooth-function",
          {
            body: {
              username,
              password
            }
          }
        );

      /*
        BACA ERROR ASLI EDGE FUNCTION
      */

      if (error) {

        let pesan = error.message || "Login gagal.";

        try {

          if (error.context) {

            const response = error.context;

            const status = response.status;

            const raw = await response.text();

            let hasil = null;

            try {
              hasil = JSON.parse(raw);
            } catch (e) {
              hasil = null;
            }

            pesan = "HTTP " + status;

            if (hasil) {

              if (hasil.error) {
                pesan += "\n" + hasil.error;
              }

              if (hasil.message) {
                pesan += "\n" + hasil.message;
              }

              if (hasil.detail) {
                pesan += "\n" + hasil.detail;
              }

              if (hasil.code) {
                pesan += "\nKode: " + hasil.code;
              }

            } else if (raw) {

              pesan += "\n" + raw;

            }

          }

        } catch (e) {

          pesan += "\n" + e.message;

        }

        throw new Error(pesan);

      }

      /*
        VALIDASI SESSION
      */

      if (
        !data ||
        !data.session ||
        !data.session.access_token ||
        !data.session.refresh_token
      ) {

        throw new Error(
          data?.error ||
          "Session login tidak tersedia."
        );

      }

      /*
        MEMASANG SESSION SUPABASE
      */

      const { error: sessionError } =
        await window.db.auth.setSession({

          access_token:
            data.session.access_token,

          refresh_token:
            data.session.refresh_token

        });

      if (sessionError) {
        throw sessionError;
      }

      /*
        LOGIN BERHASIL
      */

      penggunaLogin = true;

      await muatAkunHeader();

      formLogin.reset();

      bukaMenuAkun(false);

      alert(
        "Login berhasil.\n\n" +
        "Selamat datang, " + username
      );

    } catch (error) {

      console.error("Login error:", error);

      const pesan =
        error.message ||
        "Terjadi kesalahan saat login.";

      alert("LOGIN ERROR\n\n" + pesan);

      tampilkanPesan(pesan);

    } finally {

      tombol.disabled = false;
      tombol.textContent = "Masuk";

    }

  });


  /* =========================================
     REGISTRASI AKUN WARGA
  ========================================= */

  formDaftar.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (!window.db) {

      alert("Koneksi Supabase belum tersedia.");

      return;

    }

    const username =
      $("daftarUsername").value.trim();

    const email =
      $("daftarEmail").value.trim();

    const password =
      $("daftarPassword").value;

    const konfirmasi =
      $("daftarKonfirmasi").value;

    const tombol = $("tombolDaftar");

    bersihkanPesan();


    /*
      VALIDASI PASSWORD
    */

    if (password !== konfirmasi) {

      alert("Konfirmasi password tidak sama.");

      return;

    }

    if (password.length < 6) {

      alert("Password minimal 6 karakter.");

      return;

    }

    if (!/^[a-zA-Z0-9_]{3,30}$/.test(username)) {

      alert(
        "Username 3-30 karakter, " +
        "gunakan huruf, angka, atau underscore."
      );

      return;

    }

    tombol.disabled = true;
    tombol.textContent = "Memproses...";

    try {

      /*
        REGISTRASI SUPABASE
        PROFILE DIBUAT OLEH DATABASE TRIGGER
      */

      const { data, error } =
        await window.db.auth.signUp({

          email,
          password,

          options: {

            data: {
              username: username,
              full_name: username
            },

            emailRedirectTo:
              "https://fixweb.id/paguyuban/tdp/users/"

          }

        });

      if (error) {
        throw error;
      }

      if (!data.user) {

        throw new Error(
          "Pendaftaran belum berhasil."
        );

      }

      formDaftar.reset();

      /*
        JIKA SESSION LANGSUNG TERBENTUK
      */

      if (data.session) {

        const { error: sessionError } =
          await window.db.auth.setSession({

            access_token:
              data.session.access_token,

            refresh_token:
              data.session.refresh_token

          });

        if (sessionError) {
          throw sessionError;
        }

        penggunaLogin = true;

        await muatAkunHeader();

        bukaMenuAkun(false);

        alert("Pendaftaran berhasil.");

      } else {

        /*
          EMAIL VERIFIKASI AKTIF
        */

        alert(
          "Registrasi berhasil.\n\n" +
          "Silakan periksa email " +
          "untuk konfirmasi akun."
        );

        tampilkanPesan(
          "Silakan periksa email untuk konfirmasi akun."
        );

      }

    } catch (error) {

      console.error("Registration error:", error);

      const pesan =
        error.message || "Pendaftaran gagal.";

      alert("REGISTRASI ERROR\n\n" + pesan);

      tampilkanPesan(pesan);

    } finally {

      tombol.disabled = false;
      tombol.textContent = "Daftar";

    }

  });


  /* =========================================
     LOGOUT
  ========================================= */

  $("keluarAkun").addEventListener(
    "click",
    async () => {

      if (!window.db) return;

      const tombol = $("keluarAkun");

      tombol.disabled = true;

      try {

        const { error } =
          await window.db.auth.signOut();

        if (error) {
          throw error;
        }

        penggunaLogin = false;

        location.reload();

      } catch (error) {

        console.error("Logout error:", error);

        alert(
          "LOGOUT ERROR\n\n" +
          (error.message || "Logout gagal.")
        );

        tombol.disabled = false;

      }

    }
  );


  /* =========================================
     MEMUAT DATA AKUN
  ========================================= */

  async function muatAkunHeader() {

    if (!window.db) return;

    const {
      data: { user },
      error
    } = await window.db.auth.getUser();

    /*
      BELUM LOGIN
    */

    if (error || !user) {

      penggunaLogin = false;

      tampilkanStatusBelumLogin();

      return;

    }

    /*
      SUDAH LOGIN
    */

    penggunaLogin = true;

    menuBelumLogin.hidden = true;
    menuSudahLogin.hidden = false;

    tombolAkun.setAttribute(
      "aria-label",
      "Menu profil"
    );

    /*
      IKON PROFIL SEMENTARA
    */

    fotoAkun.hidden = true;

    ikonAkun.innerHTML = ikonProfilHTML;
    ikonAkun.hidden = false;

    /*
      AMBIL DATA PROFIL
    */

    const { data: profil, error: profilError } =
      await window.db
        .from("profiles")
        .select("full_name, username, foto_profil")
        .eq("id", user.id)
        .maybeSingle();

    if (profilError) {

      console.error(
        "Gagal memuat profil:",
        profilError
      );

      alert(
        "PROFIL ERROR\n\n" +
        profilError.message
      );

    }

    /*
      NAMA AKUN
    */

    $("namaAkun").textContent =
      profil?.full_name ||
      user.user_metadata?.full_name ||
      "Akun Warga";

    /*
      USERNAME
    */

    $("usernameAkun").textContent =
      profil?.username
        ? "@" + profil.username
        : user.user_metadata?.username
          ? "@" + user.user_metadata.username
          : "";

    /*
      FOTO PROFIL ATAU IKON PROFIL
    */

    if (profil?.foto_profil) {

      fotoAkun.onerror = () => {

        fotoAkun.hidden = true;

        ikonAkun.innerHTML = ikonProfilHTML;
        ikonAkun.hidden = false;

      };

      fotoAkun.src = profil.foto_profil;

      fotoAkun.hidden = false;
      ikonAkun.hidden = true;

    } else {

      fotoAkun.hidden = true;

      ikonAkun.innerHTML = ikonProfilHTML;
      ikonAkun.hidden = false;

    }

  }


  /* =========================================
     STATUS BELUM LOGIN
  ========================================= */

  function tampilkanStatusBelumLogin() {

    penggunaLogin = false;

    menuBelumLogin.hidden = false;
    menuSudahLogin.hidden = true;

    fotoAkun.hidden = true;

    ikonAkun.innerHTML = ikonLoginHTML;
    ikonAkun.hidden = false;

    tombolAkun.setAttribute(
      "aria-label",
      "Login"
    );

  }


  /* =========================================
     INISIALISASI
  ========================================= */

  async function inisialisasiAkunHeader() {

    if (!window.db) {

      console.error(
        "Supabase belum tersedia. Periksa urutan pemanggilan script."
      );

      tampilkanStatusBelumLogin();

      return;

    }

    /*
      MEMUAT SESSION SAAT HALAMAN DIBUKA
    */

    await muatAkunHeader();

    /*
      MEMANTAU PERUBAHAN AUTH
    */

    window.db.auth.onAuthStateChange(
      (event, session) => {

        if (event === "SIGNED_OUT" || !session) {

          penggunaLogin = false;

          tampilkanStatusBelumLogin();

        }

        if (event === "SIGNED_IN" && session) {

          penggunaLogin = true;

          setTimeout(() => {

            muatAkunHeader().catch(console.error);

          }, 0);

        }

      }
    );

  }


  /* =========================================
     JALANKAN
  ========================================= */

  inisialisasiAkunHeader().catch(console.error);

} // END HEADER CONTAINER
