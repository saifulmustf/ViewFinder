import { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import { getMovies, addEntry, updateEntry } from '../../api/endpoints'; 
import StarRating from '../Shared/StarRating';

const ModalAdd = ({ isOpen, onClose, editData = null, preSelectedMovieId = null }) => {
  // State Form
  const [movies, setMovies] = useState([]);
  const [selectedMovieId, setSelectedMovieId] = useState('');
  const [status, setStatus] = useState('watched'); 
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  // 1. Ambil List Film
  useEffect(() => {
    if (isOpen) {
      getMovies().then(res => setMovies(res.data));
    }
  }, [isOpen]);

  // 2. LOGIC BARU: Deteksi Mode Edit atau Pre-Selected
  useEffect(() => {
    if (editData) {
      // --- MODE EDIT ---
      setSelectedMovieId(editData.movie_id);
      setStatus(editData.status);
      setRating(editData.rating || 0);
      setReviewText(editData.review_text || '');
      setIsFavorite(editData.is_favorite || false);
    } else if (preSelectedMovieId) {
      // --- MODE BARU TAPI FILM SUDAH DIPILIH (DARI HALAMAN DETAIL) ---
      setSelectedMovieId(preSelectedMovieId);
      setStatus('watched');
      setRating(0);
      setReviewText('');
      setIsFavorite(false);
    } else {
      // --- MODE BARU KOSONG ---
      setSelectedMovieId('');
      setStatus('watched');
      setRating(0);
      setReviewText('');
      setIsFavorite(false);
    }
  }, [editData, preSelectedMovieId, isOpen]); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        movie_id: selectedMovieId,
        status,
        rating: status === 'watched' ? rating : null, 
        review_text: status === 'watched' ? reviewText : null,
        is_favorite: isFavorite
      };

      if (editData) {
        await updateEntry(editData.id, payload);
        alert('Perubahan berhasil disimpan! ✅');
      } else {
        await addEntry(payload);
        alert('Jurnal berhasil disimpan! ✅');
      }
      
      onClose();
      window.location.reload(); 
    } catch (error) {
      console.error(error);
      alert('Gagal menyimpan data ❌');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 bg-black/80 backdrop-blur-md border border-white/10">
        
        {/* Header Dinamis */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">
            {editData ? 'Edit Entry' : 'Log to Journal'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <FiX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Pilih Film (Disabled jika sedang Edit) */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider">Select Film</label>
            <select 
              className="w-full bg-white text-black rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none appearance-none cursor-pointer disabled:opacity-50"
              style={{ colorScheme: 'dark' }} 
              value={selectedMovieId}
              onChange={(e) => setSelectedMovieId(e.target.value)}
              required
              disabled={!!editData} 
            >
              <option value="" className="text-gray-400">-- Choose a movie --</option>
              {movies.map(movie => (
                <option key={movie.id} value={movie.id}>{movie.title}</option>
              ))}
            </select>
          </div>

          {/* Tab Status */}
          <div className="flex bg-white/5 p-1 rounded-lg border border-white/5">
            <button
              type="button"
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${status === 'watched' ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
              onClick={() => setStatus('watched')}
            >
              Watched
            </button>
            <button
              type="button"
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${status === 'wishlist' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
              onClick={() => setStatus('wishlist')}
            >
              Wishlist
            </button>
          </div>

          {status === 'watched' && (
            <>
              <div className="flex justify-center py-2 bg-white/5 rounded-lg border border-white/5">
                <StarRating rating={rating} setRating={setRating} />
              </div>

              <div>
                <textarea 
                  placeholder="Write your review here..." 
                  className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none h-24 resize-none placeholder-gray-500"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  required
                />
              </div>

              <label className="flex items-center space-x-3 cursor-pointer group p-2 hover:bg-white/5 rounded-lg transition-colors">
                <input 
                  type="checkbox" 
                  className="hidden"
                  checked={isFavorite}
                  onChange={(e) => setIsFavorite(e.target.checked)}
                />
                <div className={`w-5 h-5 border-2 rounded flex items-center justify-center transition-colors ${isFavorite ? 'bg-primary border-primary' : 'border-gray-500'}`}>
                   {isFavorite && <FiSave size={12} className="text-white" />}
                </div>
                <span className="text-sm text-gray-300 group-hover:text-white">Add to Favorites</span>
              </label>
            </>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors mt-4 shadow-lg active:scale-95 transform duration-100"
          >
            {loading ? 'Saving...' : (editData ? 'Update Entry' : 'Save Entry')}
          </button>

        </form>
      </div>
    </div>
  );
};

export default ModalAdd;