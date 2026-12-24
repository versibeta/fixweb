
async function loadAspirasi() {

    const area = document.getElementById("aspirasi");

    console.log("Mulai loadAspirasi");
    console.log("Database:", window.db);

    if (!area) {
        console.error("Elemen aspirasi tidak ditemukan");
        return;
    }

    try {

        if (!window.db) {
            throw new Error("window.db tidak tersedia");
        }

        const { data, error } = await window.db
            .from("aspirasi")
            .select("judul,isi,status,created_at")
            .eq("status", "disetujui")
            .order("created_at", { ascending: false })
            .limit(3);

        console.log("Data:", data);
        console.log("Error Supabase:", error);

        if (error) throw error;

        area.replaceChildren();

        if (!data || data.length === 0) {
            area.textContent = "Belum ada aspirasi yang dipublikasikan.";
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

        console.error("KESALAHAN:", error);

        area.textContent =
            "Error: " + (error.message || String(error));
    }
}

loadAspirasi();
