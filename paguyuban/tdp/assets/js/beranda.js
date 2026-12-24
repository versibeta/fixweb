
async function loadAspirasi() {

    const area = document.getElementById("aspirasi");

    if (!area) return;

    try {

        if (!window.db) {
            throw new Error("Koneksi Supabase belum tersedia.");
        }

        const { data, error } = await window.db
            .from("aspirasi")
            .select("judul,isi,status,created_at")
            .eq("status", "disetujui")
            .order("created_at", { ascending: false })
            .limit(3);

        if (error) throw error;

        area.replaceChildren();

        if (!data || data.length === 0) {
            area.textContent =
                "Belum ada aspirasi yang dipublikasikan.";
            return;
        }

        data.forEach(a => {

            const card = document.createElement("article");
            card.className = "record";

            const judul = document.createElement("h3");
            judul.textContent = a.judul;

            const isi = document.createElement("p");
            isi.textContent = a.isi;

            card.append(judul, isi);
            area.appendChild(card);

        });

    } catch (error) {

        area.textContent =
            "Aspirasi belum dapat dimuat. " +
            (error.message || "");

    }
}

loadAspirasi();
