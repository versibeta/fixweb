
document.addEventListener("DOMContentLoaded", loadAspirasi);

async function loadAspirasi() {
    const container = document.getElementById("activityList");

    if (!container) {
        console.error("Elemen activityList tidak ditemukan.");
        return;
    }

    container.textContent = "Memuat aktivitas...";

    try {
        // Pastikan Supabase sudah tersedia
        const db = window.supabaseClient;

        if (!db) {
            throw new Error("Supabase client belum tersedia. Periksa supabase.js.");
        }

        // Ambil aktivitas yang telah disetujui
        const request = db
            .from("aspirasi")
            .select("judul,isi,created_at")
            .eq("status", "disetujui")
            .order("created_at", { ascending: false })
            .limit(3);

        // Batasi waktu tunggu agar tidak menggantung
        const timeout = new Promise((_, reject) => {
            setTimeout(() => {
                reject(new Error("Koneksi ke server terlalu lama."));
            }, 15000);
        });

        const { data, error } = await Promise.race([
            request,
            timeout
        ]);

        if (error) throw error;

        container.replaceChildren();

        if (!data || data.length === 0) {
            container.textContent = "Belum ada aktivitas yang ditampilkan.";
            return;
        }

        data.forEach(item => {
            const article = document.createElement("article");
            article.className = "activity-item";

            const title = document.createElement("h3");
            title.textContent = item.judul || "Tanpa judul";

            const content = document.createElement("p");
            content.textContent = item.isi || "";

            const date = document.createElement("small");
            date.textContent = item.created_at
                ? new Date(item.created_at).toLocaleDateString("id-ID")
                : "";

            article.append(title, content, date);
            container.appendChild(article);
        });

    } catch (error) {
        console.error("Gagal memuat aktivitas:", error);

        container.textContent =
            "Aktivitas belum dapat dimuat. Silakan coba kembali.";
    }
}
