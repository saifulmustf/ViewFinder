require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error("❌ Error: Supabase URL atau Key belum diset di file .env");
    process.exit(1); // Matikan server jika key tidak ada
}

const supabase = createClient(supabaseUrl, supabaseKey);

console.log("✅ Supabase Client Initialized");

module.exports = supabase;