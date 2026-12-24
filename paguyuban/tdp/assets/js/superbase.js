
/*
  RUANG DIGITAL PAGUYUBAN
  Konfigurasi Supabase bersama
*/


const SUPABASE_URL = "https://qvplmexxiomxwvwsvsul.supabase.co";
const SUPABASE_KEY = "ISI_DENGAN_ANON_PUBLIC_ATAU_PUBLISHABLE_KEY";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

