const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');

// Cek kelengkapan fungsi controller
if (!reviewController.getWatched || !reviewController.addEntry) {
     console.error("❌ Error: Fungsi di reviewController belum dibuat atau salah export!");
}

router.get('/watched', reviewController.getWatched);
router.get('/wishlist', reviewController.getWishlist);
router.get('/favorites', reviewController.getFavorites);
router.post('/', reviewController.addEntry);
router.put('/:id', reviewController.updateEntry);
router.delete('/:id', reviewController.deleteEntry);

// --- INI YANG SERING LUPA ---
module.exports = router;