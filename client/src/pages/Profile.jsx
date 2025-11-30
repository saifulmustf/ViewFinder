import { useEffect, useState } from 'react';
import { FiUser, FiGithub, FiInfo, FiEdit2 } from 'react-icons/fi';
import { getFavorites, getProfile } from '../api/endpoints';
import MovieCard from '../components/UI/MovieCard';
import ModalEditProfile from '../components/UI/ModalEditProfile'; // Import Modal

const Profile = () => {
  const [favorites, setFavorites] = useState([]);
  const [profile, setProfile] = useState(null); // State untuk data profil
  const [loading, setLoading] = useState(true);
  
  // State Modal Edit
  const [isEditOpen, setIsEditOpen] = useState(false);

  // Fungsi Fetch Semua Data
  const fetchData = async () => {
    try {
      const [favRes, profileRes] = await Promise.all([
        getFavorites(),
        getProfile()
      ]);
      setFavorites(favRes.data);
      setProfile(profileRes.data);
    } catch (error) {
      console.error("Gagal ambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handler Error Gambar Avatar
  const handleAvatarError = (e) => {
    e.target.src = 'https://placehold.co/400x400/333333/ffffff?text=User';
  };

  if (loading) return <div className="text-center py-20 text-gray-500">Loading profile...</div>;

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      
      {/* 1. PROFILE HEADER */}
      <div className="flex flex-col items-center justify-center py-8 border-b border-gray-800 relative">
        
        {/* Tombol Edit Profile (Pojok Kanan Atas Header) */}
        <button 
          onClick={() => setIsEditOpen(true)}
          className="absolute top-4 right-4 text-gray-400 hover:text-white bg-gray-800 p-2 rounded-full transition-colors"
          title="Edit Profile"
        >
          <FiEdit2 size={18} />
        </button>

        {/* Avatar Circle */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-purple-600 p-1 mb-4 shadow-2xl shadow-primary/20">
          <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center overflow-hidden">
            {profile?.avatar_url ? (
              <img 
                src={profile.avatar_url} 
                alt="Avatar" 
                onError={handleAvatarError}
                className="w-full h-full object-cover"
              />
            ) : (
              <FiUser size={40} className="text-gray-400" />
            )}
          </div>
        </div>

        {/* Nama & NIM (Dinamis dari Database) */}
        <h1 className="text-2xl font-bold text-white text-center px-4">
          {profile?.name || "User Name"}
        </h1>
        <p className="text-gray-400 text-sm mt-1">NIM: {profile?.nim || "-"}</p>
        
        <span className="inline-block mt-3 px-3 py-1 bg-gray-800 rounded-full text-xs text-primary font-bold tracking-wider uppercase">
          {profile?.bio || "Movie Fan"}
        </span>
      </div>

      {/* 2. ABOUT APP SECTION */}
      <div className="px-4 py-6 border-b border-gray-800 bg-white/5 mt-4 rounded-xl mx-4 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-2 text-white font-bold">
          <FiInfo />
          <h2>About Viewfinder</h2>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">
          Viewfinder adalah aplikasi jurnal film berbasis PWA. 
          Dibangun menggunakan React (Vite), Tailwind CSS, Express.js, dan Supabase.
        </p>
        
        <a 
          href="https://github.com/" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-2 text-sm text-white mt-4 hover:text-primary transition-colors"
        >
          <FiGithub />
          <span>Source Code on GitHub</span>
        </a>
      </div>

      {/* 3. FAVORITE MOVIES SECTION */}
      <div className="mt-8 px-2">
        <h2 className="text-xl font-bold text-white mb-4 pl-2 border-l-4 border-primary">
          All-Time Favorites
        </h2>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {favorites.length > 0 ? (
            favorites.map((item) => (
              <MovieCard key={item.id} movie={item.movies} />
            ))
          ) : (
            <div className="col-span-full text-center py-8 text-gray-500 bg-gray-900/50 rounded-xl border border-dashed border-gray-800">
              <p className="text-sm">Belum ada film favorit.</p>
            </div>
          )}
        </div>
      </div>

      {/* MODAL EDIT PROFILE */}
      <ModalEditProfile 
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        currentData={profile}
        onSuccess={fetchData} // Refresh halaman setelah edit
      />

    </div>
  );
};

export default Profile;