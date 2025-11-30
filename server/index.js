const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Import Routes
const movieRoutes = require('./routes/movieRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const profileRoutes = require('./routes/profileRoutes');

// Middleware
// Mengizinkan akses dari semua origin agar tidak error CORS saat deploy
app.use(cors());
app.use(express.json());

// Routes Dasar (Cek Status Server)
app.get('/', (req, res) => {
    res.json({ message: "API Viewfinder Ready!" });
});

// Gunakan Routes API
app.use('/api/movies', movieRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/profile', profileRoutes);

// --- KONFIGURASI PENTING UNTUK VERCEL ---

// 1. Export 'app' agar Vercel bisa membacanya sebagai Serverless Function
module.exports = app;

// 2. Jalankan 'app.listen' HANYA jika file ini dijalankan secara langsung (Localhost)
// Jika di Vercel, blok kode di dalam 'if' ini tidak akan dieksekusi (ditangani Vercel)
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`🚀 Server Viewfinder berjalan di http://localhost:${PORT}`);
    });
}