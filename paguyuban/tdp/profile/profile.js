// ==========================
// PROFILE - RUANG DIGITAL
// PAGUYUBAN TDP
// ==========================

let userAktif = null;
let dataProfil = null;

// LOAD PROFILE
async function muatProfil() {

  if (!window.db) {
    document.getElementById("namaProfil").textContent =
      "Supabase belum terhubung";
    return;
  }

  const { data: { user }, error } =
    await window.db.auth.getUser();

  if (error || !user) {
    document.getElementById("namaProfil").textContent =
      "Silakan login terlebih dahulu";
    return;
  }

  userAktif = user;

  const { data: profil, error: errorProfil } =
    await window.db
      .from("profiles")
      .select("full_name, username, foto_profil")
      .eq("id", user.id)
      .maybeSingle();

  if (errorProfil) {
    console.error(errorProfil);
    document.getElementById("namaProfil").textContent =
      "Gagal memuat profil";
    return;
  }

  if (!profil) {
    document.getElementById("namaProfil").textContent =
      "Profil belum tersedia";
    return;
  }

  dataProfil = profil;

  tampilkanProfil(profil);
}

// TAMPILKAN PROFILE
function tampilkanProfil(profil) {

  const nama = profil.full_name || "Warga";
  const username = profil.username || "-";

  document.getElementById("namaProfil").textContent =
    nama;

  document.getElementById("usernameProfil").textContent =
    profil.username ? "@" + username : "-";

  document.getElementById("detailNama").textContent =
    nama;

  document.getElementById("detailUsername").textContent =
    profil.username ? "@" + username : "-";

  const foto = document.getElementById("fotoProfil");
  const defaultAvatar = document.getElementById("defaultAvatar");

  if (profil.foto_profil) {
    foto.src = profil.foto_profil;
    foto.hidden = false;
    defaultAvatar.hidden = true;
  } else {
    foto.hidden = true;
    defaultAvatar.hidden = false;
  }
}

// EDIT PROFILE
document.getElementById("editProfil")
  .addEventListener("click", () => {

    if (!dataProfil) {
      alert("Data profil belum tersedia.");
      return;
    }

    bukaEditProfil();
  });

// FORM EDIT PROFILE
function bukaEditProfil() {

  const nama = prompt(
    "Nama lengkap:",
    dataProfil.full_name || ""
  );

  if (nama === null) return;

  const username = prompt(
    "Username:",
    dataProfil.username || ""
  );

  if (username === null) return;

  simpanProfil(nama.trim(), username.trim());
}

// SIMPAN PROFILE
async function simpanProfil(nama, username) {

  if (!userAktif) return;

  if (!nama || !username) {
    alert("Nama dan username wajib diisi.");
    return;
  }

  const { error } = await window.db
    .from("profiles")
    .update({
      full_name: nama,
      username: username
    })
    .eq("id", userAktif.id);

  if (error) {
    console.error(error);
    alert("Gagal menyimpan profil: " + error.message);
    return;
  }

  alert("Profil berhasil diperbarui.");

  await muatProfil();
}

// INITIALIZE
muatProfil().catch(console.error);
