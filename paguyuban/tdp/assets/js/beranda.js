
const db = window.supabaseClient;

async function loadAspirasi() {
  const container = document.getElementById("activityList");

  const { data, error } = await db
    .from("aspirasi")
    .select("judul,isi,created_at")
    .eq("status", "disetujui")
    .order("created_at", { ascending: false })
    .limit(3);

  if (error) {
    console.error(error);
    container.textContent = "Aktivitas belum dapat dimuat.";
    return;
  }

  if (!data || data.length === 0) {
    container.textContent =
      "Belum ada aktivitas yang ditampilkan.";
    return;
  }

  container.innerHTML = "";

  data.forEach(item => {
    const article = document.createElement("article");
    article.className = "activity-entry";

    const title = document.createElement("h2");
    title.textContent = item.judul;

    const content = document.createElement("p");
    content.textContent = item.isi;

    const date = document.createElement("small");
    date.className = "activity-date";
    date.textContent = item.created_at
      ? new Date(item.created_at).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric"
        })
      : "";

    article.append(title, content, date);
    container.appendChild(article);
  });
}

loadAspirasi();
