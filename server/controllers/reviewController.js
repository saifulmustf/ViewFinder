const supabase = require('../config/supabase');

// 1. Ambil semua yang sudah ditonton (Untuk Tab Reviews)
exports.getWatched = async (req, res) => {
    try {
        // Select reviews + gabung (join) dengan data filmnya
        const { data, error } = await supabase
            .from('reviews')
            .select('*, movies(*)') 
            .eq('status', 'watched')
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. Ambil Wishlist (Untuk Tab Wishlist)
exports.getWishlist = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('reviews')
            .select('*, movies(*)')
            .eq('status', 'wishlist')
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. Ambil Favorit (Untuk Profile)
exports.getFavorites = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('reviews')
            .select('*, movies(*)')
            .eq('is_favorite', true)
            .order('created_at', { ascending: false });
            
        if (error) throw error;
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 4. Tambah Review/Wishlist Baru (Untuk Tombol +)
exports.addEntry = async (req, res) => {
    try {
        const { movie_id, rating, review_text, status, is_favorite } = req.body;

        const { data, error } = await supabase
            .from('reviews')
            .insert([
                { movie_id, rating, review_text, status, is_favorite }
            ]);

        if (error) throw error;
        res.status(201).json({ message: "Entry berhasil ditambahkan", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// 5. Update Review (Untuk Edit Review)
exports.updateEntry = async (req, res) => {
    try {
        const { id } = req.params; // Ambil ID review dari URL
        const { rating, review_text, is_favorite, status } = req.body; // Ambil data baru

        const { data, error } = await supabase
            .from('reviews')
            .update({ rating, review_text, is_favorite, status }) // Kolom yang diupdate
            .eq('id', id) // Dimana ID-nya cocok
            .select();

        if (error) throw error;
        res.status(200).json({ message: "Update berhasil", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 6. Delete Review (Hapus Data)
exports.deleteEntry = async (req, res) => {
    try {
        const { id } = req.params;

        const { error } = await supabase
            .from('reviews')
            .delete()
            .eq('id', id);

        if (error) throw error;
        res.status(200).json({ message: "Data berhasil dihapus" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
