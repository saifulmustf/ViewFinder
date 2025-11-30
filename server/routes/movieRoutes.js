const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

// Pastikan controller functions tidak undefined
if (!movieController.getAllMovies || !movieController.getMovieById) {
    console.error("❌ Error: Fungsi di movieController belum dibuat atau salah export!");
}

router.get('/', movieController.getAllMovies);
router.get('/:id', movieController.getMovieById);
router.post('/', movieController.addMovie);
router.put('/:id', movieController.updateMovie); // PUT /api/movies/:id

// --- INI YANG SERING LUPA ---
module.exports = router;