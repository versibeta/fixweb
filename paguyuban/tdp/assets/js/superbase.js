// KONFIGURASI SUPABASE

const SUPABASE_URL =
 "https://qvplmexxiomxwvwsvsul.supabase.co";

const SUPABASE_KEY =
 "sb_publishable_cG9a0Tk3RoaB1ykFMtUZRw_cN4Ro5G9";

window.db = supabase.createClient(
 SUPABASE_URL,
 SUPABASE_KEY
);

document.getElementById("aspirasi").textContent =
 "File eksternal berhasil dijalankan";

