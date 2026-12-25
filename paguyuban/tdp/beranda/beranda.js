
/* =========================================
   AKTIVITAS TERBARU
   Supabase CRUD - Tahap 1: ADD
========================================= */

const area = document.getElementById("aspirasi");
const section = area?.closest(".section");

let pengguna = null;

/* =========================================
   CEK LOGIN
========================================= */

async function cekPengguna() {

    const { data, error } =
        await window.db.auth.getUser();

    if (error) throw error;

    pengguna = data.user || null;

    tampilkanTombolTambah();
}

/* =========================================
   TOMBOL ADD AKTIVITAS
========================================= */

function tampilkanTombolTambah() {

    const judul = section?.querySelector("h2");

    if (!judul) return;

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
   FORM ADD AKTIVITAS
========================================= */

function tampilkanForm() {

    if (!pengguna) return;

    if (document.getElementById("form-aktivitas")) return;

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

            <button type="submit">
                Simpan
            </button>

            <button type="button" id="batal-aktivitas">
                Batal
            </button>

        </div>
    `;

    area.before(form);

    form.addEventListener("submit", simpanAktivitas);

    document
        .getElementById("batal-aktivitas")
        .addEventListener("click", () => form.remove());
}

/* =========================================
   SIMPAN AKTIVITAS
========================================= */

async function simpanAktivitas(event) {

    event.preventDefault();

    const form = event.currentTarget;
    const tombol = form.querySelector('[type="submit"]');

    const judul = form.elements.judul.value.trim();
    const isi = form.elements.isi.value.trim();

    if (!judul || !isi) return;

    tombol.disabled = true;
    tombol.textContent = "Menyimpan...";

    try {

        const { data: sesi } =
            await window.db.auth.getUser();

        const user = sesi.user;

        if (!user) {
            throw new Error("Silakan login terlebih dahulu.");
        }

        const { error } = await window.db
            .from("aspirasi")
            .insert({
                user_id: user.id,
                judul: judul,
                isi: isi
            });

        if (error) throw error;

        form.remove();

        await loadAspirasi();

    } catch (error) {

        console.error("Gagal menyimpan aktivitas:", error);

        alert("Aktivitas gagal disimpan: " + error.message);

        tombol.disabled = false;
        tombol.textContent = "Simpan";
    }
}

/* =========================================
   MEMUAT AKTIVITAS
========================================= */

async function loadAspirasi() {

    if (!area) return;

    try {

        const { data, error } = await window.db
            .from("aspirasi")
            .select("id,judul,isi,status,created_at")
            .order("created_at", { ascending: false })
            .limit(3);

        if (error) throw error;

        area.replaceChildren();

        if (!data || data.length === 0) {

            area.textContent = "Belum ada aktivitas.";
            return;
        }

        data.forEach(a => {

            const item = document.createElement("article");
            item.className = "activity-item";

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

            /* TANGGAL */

            const tanggal = document.createElement("small");
            tanggal.className = "activity-date";

            tanggal.textContent = new Date(
                a.created_at
            ).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

            /* TOMBOL INTERAKSI */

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

            item.append(judul, isi, tanggal, aksi);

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
