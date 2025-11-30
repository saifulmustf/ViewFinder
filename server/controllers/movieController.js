const supabase = require('../config/supabase');

exports.getAllMovies = async (req, res) => {
    try {
        // Ambil semua kolom dari tabel movies
        const { data, error } = await supabase
            .from('movies')
            .select('*')
            .order('id', { ascending: true });

        if (error) throw error;

        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMovieById = async (req, res) => {
    try {
        const { id } = req.params;
        const { data, error } = await supabase
            .from('movies')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. Tambah Film Baru ke Database
exports.addMovie = async (req, res) => {
    try {
        const { title, poster_url, release_year, director, synopsis } = req.body;

        // Validasi sederhana
        if (!title || !poster_url) {
            return res.status(400).json({ error: "Judul dan URL Poster wajib diisi!" });
        }

        const { data, error } = await supabase
            .from('movies')
            .insert([{ title, poster_url, release_year, director, synopsis }])
            .select();

        if (error) throw error;

        res.status(201).json({ message: "Film berhasil ditambahkan", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 4. Update Data Film (Edit Judul/Poster/dll)
exports.updateMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, poster_url, release_year, director, synopsis } = req.body;

        const { data, error } = await supabase
            .from('movies')
            .update({ title, poster_url, release_year, director, synopsis })
            .eq('id', id)
            .select();

        if (error) throw error;
        res.status(200).json({ message: "Data film berhasil diperbarui", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};