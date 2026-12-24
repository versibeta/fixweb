// KONFIGURASI SUPABASE

document.getElementById("aspirasi").textContent =
    "FILE SUPABASE.JS BERHASIL DIMUAT";

const SUPABASE_URL =
 "https://qvplmexxiomxwvwsvsul.supabase.co";

const SUPABASE_KEY =
 "sb_publishable_cG9a0Tk3RoaB1ykFMtUZRw_cN4Ro5G9";

window.db = supabase.createClient(
 SUPABASE_URL,
 SUPABASE_KEY
);

document.getElementById("aspirasi").textContent =
    window.db
    ? "SUPABASE CLIENT BERHASIL DIBUAT"
    : "SUPABASE CLIENT GAGAL";


