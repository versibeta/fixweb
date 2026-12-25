
/* =========================================
   BERANDA - AKTIVITAS WARGA
   ADD, EDIT, DELETE
========================================= */

const area = document.getElementById("aspirasi");
const section = area?.closest(".section");

let pengguna = null;
let profil = null;
let isAdmin = false;

/* =========================================
   CEK PENGGUNA DAN HAK AKSES
========================================= */

async function cekPengguna() {

    const { data, error } =
        await window.db.auth.getUser();

    if (error) throw error;

    pengguna = data.user || null;

    if (pengguna) {

        const { data: p, error: errProfil } =
            await window.db
                .from("profiles")
                .select("role,status")
                .eq("id", pengguna.id)
                .single();

        if (errProfil) throw errProfil;

        profil = p;

        isAdmin =
            p.role === "admin" &&
            p.status === "approved";
    }

    tampilkanTombolTambah();
}

/* =========================================
   TOMBOL ADD
========================================= */

function tampilkanTombolTambah() {

    const judul = section?.querySelector("h2");

    if (!judul) return;

    section.querySelector(".activity-toolbar")?.remove();

    const toolbar = document.createElement("div");
    toolbar.className = "activity-toolbar";

    if (pengguna) {

        const tombol = document.createElement("button");

        tombol.type = "button";
        tombol.className = "activity-add-button";
        tombol.textContent = "+ Add Aktivitas";

        tombol.addEventListener("click", tampilkanForm);

        toolbar.appendChild(tombol);
    }

    judul.insertAdjacentElement("afterend", toolbar);
}

/* =========================================
   FORM ADD / EDIT
========================================= */

function tampilkanForm(aktivitas = null) {

    if (!pengguna) return;

    document.getElementById("form-aktivitas")?.remove();

    const form = document.createElement("form");

    form.id = "form-aktivitas";
    form.className = "activity-form";

    form.innerHTML = `
        <input
            type="text"
            name="judul"
            placeholder="Judul aktivitas"
            maxlength="150"
            required
        >

        <textarea
            name="isi"
            placeholder="Tuliskan aktivitas..."
            rows="4"
            required
        ></textarea>

        <div class="activity-form-actions">
            <button type="submit">Simpan</button>
            <button type="button" id="batal-aktivitas">Batal</button>
        </div>
    `;

    form.elements.judul.value = aktivitas?.judul || "";
    form.elements.isi.value = aktivitas?.isi || "";

    area.before(form);

    form.addEventListener("submit", async event => {

        event.preventDefault();

        if (aktivitas) {
            await updateAktivitas(event, aktivitas.id);
        } else {
            await simpanAktivitas(event);
        }
    });

    form.querySelector("#batal-aktivitas")
        .addEventListener("click", () => form.remove());
}

/* =========================================
   SIMPAN AKTIVITAS
========================================= */

async function simpanAktivitas(event) {

    const form = event.currentTarget;
    const tombol = form.querySelector('[type="submit"]');

    tombol.disabled = true;

    try {

        const { data: sesi } =
            await window.db.auth.getUser();

        if (!sesi.user) {
            throw new Error("Silakan login terlebih dahulu.");
        }

        const { error } = await window.db
            .from("aspirasi")
            .insert({
                user_id: sesi.user.id,
                judul: form.elements.judul.value.trim(),
                isi: form.elements.isi.value.trim()
            });

        if (error) throw error;

        form.remove();

        notifikasi("Aktivitas berhasil ditambahkan.", "success");

        await loadAspirasi();

    } catch (error) {

        console.error(error);

        notifikasi(error.message, "error");

        tombol.disabled = false;
    }
}

/* =========================================
   UPDATE AKTIVITAS
========================================= */

async function updateAktivitas(event, id) {

    const form = event.currentTarget;
    const tombol = form.querySelector('[type="submit"]');

    tombol.disabled = true;

    try {

        const { error } = await window.db
            .from("aspirasi")
            .update({
                judul: form.elements.judul.value.trim(),
                isi: form.elements.isi.value.trim()
            })
            .eq("id", id);

        if (error) throw error;

        form.remove();

        notifikasi("Aktivitas berhasil diperbarui.", "success");

        await loadAspirasi();

    } catch (error) {

        console.error(error);

        notifikasi(error.message, "error");

        tombol.disabled = false;
    }
}

/* =========================================
   HAPUS AKTIVITAS
========================================= */

async function hapusAktivitas(id) {

    if (!confirm("Yakin ingin menghapus aktivitas ini?")) {
        return;
    }

    try {

        const { error } = await window.db
            .from("aspirasi")
            .delete()
            .eq("id", id);

        if (error) throw error;

        notifikasi("Aktivitas berhasil dihapus.", "success");

        await loadAspirasi();

    } catch (error) {

        console.error(error);

        notifikasi(error.message, "error");
    }
}

/* =========================================
   NOTIFIKASI
========================================= */

function notifikasi(pesan, jenis) {

    document.querySelector(".activity-notification")?.remove();

    const notif = document.createElement("div");

    notif.className = `activity-notification ${jenis}`;
    notif.textContent = pesan;

    section.querySelector(".activity-toolbar")
        ?.insertAdjacentElement("afterend", notif)
        || area.before(notif);

    setTimeout(() => notif.remove(), 3500);
}

/* =========================================
   MEMUAT AKTIVITAS
========================================= */

async function loadAspirasi() {

    if (!area) return;

    try {

        const { data, error } = await window.db
            .from("aspirasi")
            .select("id,user_id,judul,isi,status,created_at")
            .order("created_at", { ascending: false })
            .limit(3);

        if (error) throw error;

        area.replaceChildren();

        if (!data?.length) {
            area.textContent = "Belum ada aktivitas.";
            return;
        }

        /* AMBIL IDENTITAS PENGIRIM */

        const userIds = [...new Set(
            data.map(a => a.user_id).filter(Boolean)
        )];

        let profiles = [];

        if (userIds.length) {

            const { data: p, error: errProfil } =
                await window.db
                    .from("profiles_public")
                    .select("id,username,foto_profil")
                    .in("id", userIds);

            if (errProfil) throw errProfil;

            profiles = p || [];
        }

        data.forEach(a => {

            const pemilik = profiles.find(p => p.id === a.user_id);

            const bolehKelola =
                pengguna &&
                (isAdmin || a.user_id === pengguna.id);

            const item = document.createElement("article");
            item.className = "activity-item";

            /* IDENTITAS */

            const identitas = document.createElement("div");
            identitas.className = "activity-user";

            const foto = document.createElement("img");
            foto.className = "activity-avatar";
            foto.alt = "Foto profil";

            foto.src = pemilik?.foto_profil ||
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%2334465c'/%3E%3Ccircle cx='20' cy='15' r='7' fill='%23ffffff'/%3E%3Cpath d='M7 38c0-9 5-13 13-13s13 4 13 13' fill='%23ffffff'/%3E%3C/svg%3E";

            const info = document.createElement("div");
            info.className = "activity-user-info";

            const username = document.createElement("div");
            username.className = "activity-username";
            username.textContent = pemilik?.username
                ? "@" + pemilik.username
                : "Pengguna";

            const tanggal = document.createElement("small");
            tanggal.className = "activity-date";

            tanggal.textContent = new Date(
                a.created_at
            ).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

            info.append(username, tanggal);
            identitas.append(foto, info);

            /* TOMBOL EDIT DAN HAPUS */

            if (bolehKelola) {

                const kelola = document.createElement("div");
                kelola.className = "activity-manage";

                const edit = document.createElement("button");
                edit.type = "button";
                edit.title = "Edit aktivitas";
                edit.textContent = "✏️";

                edit.addEventListener("click", () => {
                    tampilkanForm(a);
                });

                const hapus = document.createElement("button");
                hapus.type = "button";
                hapus.className = "delete";
                hapus.title = "Hapus aktivitas";
                hapus.textContent = "🗑️";

                hapus.addEventListener("click", () => {
                    hapusAktivitas(a.id);
                });

                kelola.append(edit, hapus);
                identitas.appendChild(kelola);
            }

            /* STATUS */

            const status = document.createElement("span");
            status.className = "activity-status";

            const statusWarna = {
                disetujui: "green",
                selesai: "green",
                dalam_proses: "yellow",
                diskusi: "yellow",
                ditolak: "red",
                gagal: "red"
            };

            status.classList.add(
                statusWarna[a.status] || "yellow"
            );

            status.title = a.status || "baru";

            /* JUDUL */

            const judul = document.createElement("h3");
            judul.className = "activity-title";

            judul.append(
                status,
                document.createTextNode(a.judul)
            );

            /* ISI */

            const isi = document.createElement("p");
            isi.className = "activity-description";
            isi.textContent = a.isi;

            /* INTERAKSI */

            const aksi = document.createElement("div");
            aksi.className = "activity-actions";

            const setuju = document.createElement("button");
            setuju.type = "button";
            setuju.className = "activity-button";
            setuju.textContent = "👍 Setuju";

            const komentar = document.createElement("button");
            komentar.type = "button";
            komentar.className = "activity-button";
            komentar.textContent = "💬 Komentar";

            aksi.append(setuju, komentar);

            item.append(
                identitas,
                judul,
                isi,
                aksi
            );

            area.appendChild(item);
        });

    } catch (error) {

        console.error("Gagal memuat aktivitas:", error);

        area.textContent = "Aktivitas belum dapat dimuat.";
    }
}

/* =========================================
   INISIALISASI
========================================= */

async function inisialisasiBeranda() {

    try {

        await cekPengguna();
        await loadAspirasi();

    } catch (error) {

        console.error("Inisialisasi beranda gagal:", error);

        area.textContent = "Beranda belum dapat dimuat.";
    }
}

inisialisasiBeranda();
