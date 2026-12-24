
// ASPIRASI TERBARU

async function loadAspirasi(){

 const area = document.getElementById("aspirasi");

 if (!area) {
   console.error("Elemen aspirasi tidak ditemukan.");
   return;
 }

 try {

  const db = window.db;

  if (!db) {
   throw new Error("Supabase client belum tersedia.");
  }

  const {data,error} = await db
   .from("aspirasi")
   .select("judul,isi,status,created_at")
   .eq("status","disetujui")
   .order("created_at",{ascending:false})
   .limit(3);

  if(error) throw error;

  area.replaceChildren();

  if(!data || data.length===0){
   area.textContent =
    "Belum ada aspirasi yang dipublikasikan.";
   return;
  }

  data.forEach(a=>{

   const card=document.createElement("article");
   card.className="record";

   const status=document.createElement("span");
   status.className="status";
   status.textContent="Disetujui";

   const judul=document.createElement("h3");
   judul.textContent=a.judul;

   const isi=document.createElement("p");
   isi.textContent=a.isi;

   const tanggal=document.createElement("div");
   tanggal.className="date";

   tanggal.textContent=a.created_at
    ? new Date(a.created_at).toLocaleDateString(
       "id-ID",
       {
        day:"numeric",
        month:"long",
        year:"numeric"
       }
      )
    : "";

   card.append(status,judul,isi,tanggal);
   area.appendChild(card);

  });

 } catch(error) {

  console.error("Gagal memuat aspirasi:",error);

  area.textContent =
   "Aspirasi belum dapat dimuat.";

 }

}

loadAspirasi();
