const supabase = require('../config/supabase');

// 1. Ambil Data Profil
exports.getProfile = async (req, res) => {
    try {
        // Ambil profil dengan ID 1 (User Utama)
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', 1) 
            .single();

        if (error) {
            // Jika profil belum ada, kita return data dummy dulu biar ga error
            if (error.code === 'PGRST116') { 
                 return res.status(200).json({ 
                     name: "User Baru", 
                     nim: "-", 
                     avatar_url: "", 
                     bio: "Movie Fan" 
                 });
            }
            throw error;
        }
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. Update Data Profil
exports.updateProfile = async (req, res) => {
    try {
        const { name, nim, avatar_url, bio } = req.body;

        // Cek dulu apakah profil ID 1 sudah ada?
        const { data: existing } = await supabase.from('profiles').select('id').eq('id', 1).single();

        let result;
        
        if (existing) {
            // Kalau ada, UPDATE
            result = await supabase
                .from('profiles')
                .update({ name, nim, avatar_url, bio })
                .eq('id', 1)
                .select();
        } else {
            // Kalau belum ada (masih kosong), INSERT baru
            result = await supabase
                .from('profiles')
                .insert([{ id: 1, name, nim, avatar_url, bio }])
                .select();
        }

        if (result.error) throw result.error;
        res.status(200).json({ message: "Profil berhasil diperbarui", data: result.data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};