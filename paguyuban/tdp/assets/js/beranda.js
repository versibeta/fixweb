
/* =========================================
   AKTIVITAS TERBARU
   Menggunakan tabel aspirasi Supabase
========================================= */

async function loadAspirasi() {

    const area = document.getElementById("aspirasi");

    if (!area) return;

    try {

        if (!window.db) {
            throw new Error("Koneksi Supabase belum tersedia.");
        }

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

            status.title = a.status;

            /* JUDUL */

            const judul = document.createElement("h3");
            judul.className = "activity-title";

            judul.append(status);
            judul.append(document.createTextNode(a.judul));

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

            /* EDIT DAN HAPUS
               Akan diaktifkan khusus admin
            */

            item.append(
                judul,
                isi,
                tanggal,
                aksi
            );

            area.appendChild(item);

        });

    } catch (error) {

        console.error("Gagal memuat aktivitas:", error);

        area.textContent =
            "Aktivitas belum dapat dimuat.";

    }
}

loadAspirasi();
