import { useEffect, useState } from 'react';
import { getWatchedReviews, getWishlist, deleteEntry } from '../api/endpoints'; // Import deleteEntry
import ReviewCard from '../components/UI/ReviewCard';
import MovieCard from '../components/UI/MovieCard';
import ModalAdd from '../components/UI/ModalAdd';

const Journal = () => {
  // State Data
  const [activeTab, setActiveTab] = useState('reviews'); // 'reviews' | 'wishlist'
  const [reviews, setReviews] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  // State Edit Modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // 1. Fetch Data saat pertama kali load
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Ambil data Reviews dan Wishlist secara bersamaan
      const [reviewsRes, wishlistRes] = await Promise.all([
        getWatchedReviews(),
        getWishlist()
      ]);
      setReviews(reviewsRes.data);
      setWishlist(wishlistRes.data);
    } catch (error) {
      console.error("Gagal mengambil data jurnal:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. Handler: Klik Tombol Edit
  const handleEditClick = (item) => {
    setEditingItem(item); // Simpan data yang mau diedit
    setIsEditModalOpen(true); // Buka modal
  };

  // 3. Handler: Klik Tombol Delete (BARU)
  const handleDelete = async (id) => {
    // Konfirmasi browser standar
    if (window.confirm("Apakah Anda yakin ingin menghapus review ini secara permanen?")) {
      try {
        // Panggil API Backend
        await deleteEntry(id);
        
        // Update State Lokal (Hapus item dari layar tanpa reload)
        if (activeTab === 'reviews') {
          setReviews((prev) => prev.filter((item) => item.id !== id));
        } else {
          setWishlist((prev) => prev.filter((item) => item.id !== id));
        }
        
        // Alert sukses (opsional, bisa dihapus jika mengganggu)
        // alert("Data berhasil dihapus");
      } catch (error) {
        console.error(error);
        alert("Gagal menghapus data. Coba lagi nanti.");
      }
    }
  };

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      
      {/* Header Halaman */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2 text-white">My Journal</h1>
        <p className="text-gray-400 text-sm">Rekaman perjalanan sinematik Anda.</p>
      </div>

      {/* Tab Switcher (Reviews / Wishlist) */}
      <div className="flex bg-gray-900 p-1 rounded-lg mb-8 border border-gray-800 max-w-xs">
        <button
          className={`flex-1 py-2 px-4 rounded-md text-sm font-bold transition-all ${
            activeTab === 'reviews' ? 'bg-gray-700 text-white shadow' : 'text-gray-500 hover:text-gray-300'
          }`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews <span className="ml-1 text-xs opacity-60">({reviews.length})</span>
        </button>
        <button
          className={`flex-1 py-2 px-4 rounded-md text-sm font-bold transition-all ${
            activeTab === 'wishlist' ? 'bg-indigo-900 text-white shadow' : 'text-gray-500 hover:text-gray-300'
          }`}
          onClick={() => setActiveTab('wishlist')}
        >
          Wishlist <span className="ml-1 text-xs opacity-60">({wishlist.length})</span>
        </button>
      </div>

      {/* Konten Utama */}
      {loading ? (
        <div className="text-center py-20 text-gray-500 animate-pulse">
          Memuat jurnal...
        </div>
      ) : (
        <>
          {/* TAMPILAN TAB REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {reviews.length > 0 ? (
                reviews.map((item) => (
                  <ReviewCard 
                    key={item.id} 
                    data={item} 
                    onEdit={handleEditClick} 
                    onDelete={handleDelete} // <-- Pass fungsi delete
                  />
                ))
              ) : (
                <div className="col-span-full text-center py-12 text-gray-500 border border-dashed border-gray-800 rounded-xl bg-gray-900/30">
                  <p>Belum ada review yang ditulis.</p>
                </div>
              )}
            </div>
          )}

          {/* TAMPILAN TAB WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {wishlist.length > 0 ? (
                wishlist.map((item) => (
                  <div key={item.id} className="relative group">
                     {/* Wishlist pakai MovieCard biasa */}
                     <MovieCard movie={item.movies} />
                     
                     {/* Tombol Hapus Cepat untuk Wishlist (Opsional, muncul saat hover) */}
                     <button 
                        onClick={() => handleDelete(item.id)}
                        className="absolute top-1 right-1 bg-red-600 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                        title="Remove from Wishlist"
                     >
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                     </button>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12 text-gray-500 border border-dashed border-gray-800 rounded-xl bg-gray-900/30">
                  <p>Wishlist kosong.</p>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* MODAL EDIT (Hidden by default) */}
      <ModalAdd 
        isOpen={isEditModalOpen} 
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingItem(null);
        }}
        editData={editingItem} // Kirim data review yang mau diedit
      />

    </div>
  );
};

export default Journal;