
/*
  RUANG DIGITAL PAGUYUBAN
  Konfigurasi Supabase bersama
*/

const SUPABASE_URL = "MASUKKAN_URL_SUPABASE";
const SUPABASE_KEY = "MASUKKAN_PUBLISHABLE_KEY";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
