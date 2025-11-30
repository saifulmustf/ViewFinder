import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import { addMovie, updateMovie } from '../../api/endpoints'; // Import updateMovie

const ModalAddMovie = ({ isOpen, onClose, onSuccess, editData = null }) => {
  const [loading, setLoading] = useState(false);
  
  // State Data Film
  const [formData, setFormData] = useState({
    title: '',
    poster_url: '',
    release_year: new Date().getFullYear().toString(),
    director: '',
    synopsis: ''
  });

  // LOGIC: Jika ada editData, isi form dengan data lama
  useEffect(() => {
    if (editData) {
      setFormData({
        title: editData.title || '',
        poster_url: editData.poster_url || '',
        release_year: editData.release_year || '',
        director: editData.director || '',
        synopsis: editData.synopsis || ''
      });
    } else {
      // Reset jika mode Add
      setFormData({
        title: '',
        poster_url: '',
        release_year: new Date().getFullYear().toString(),
        director: '',
        synopsis: ''
      });
    }
  }, [editData, isOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editData) {
        // --- MODE EDIT ---
        await updateMovie(editData.id, formData);
        alert('Data film berhasil diperbarui! 📝');
      } else {
        // --- MODE ADD ---
        await addMovie(formData);
        alert('Film berhasil ditambahkan! 🎬');
      }
      
      onSuccess(); // Refresh halaman
      onClose();   // Tutup modal
    } catch (error) {
      console.error(error);
      alert('Gagal menyimpan data.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 bg-black/80 backdrop-blur-md border border-white/10 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">
            {editData ? 'Edit Movie Details' : 'Add New Movie'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <FiX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Title */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase">Movie Title</label>
            <input 
              type="text" name="title" required
              className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none"
              value={formData.title} onChange={handleChange}
            />
          </div>

          {/* Poster URL */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase">Poster Image URL</label>
            <input 
              type="url" name="poster_url" required
              className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none"
              value={formData.poster_url} onChange={handleChange}
            />
          </div>

          <div className="flex gap-4">
            {/* Year */}
            <div className="flex-1">
              <label className="block text-xs text-gray-400 mb-1 uppercase">Year</label>
              <input 
                type="text" name="release_year" required
                className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none"
                value={formData.release_year} onChange={handleChange}
              />
            </div>
            {/* Director */}
            <div className="flex-1">
              <label className="block text-xs text-gray-400 mb-1 uppercase">Director</label>
              <input 
                type="text" name="director" required
                className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none"
                value={formData.director} onChange={handleChange}
              />
            </div>
          </div>

          {/* Synopsis */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase">Synopsis</label>
            <textarea 
              name="synopsis" required
              className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none h-24 resize-none"
              value={formData.synopsis} onChange={handleChange}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors mt-4"
          >
            {loading ? 'Saving...' : (editData ? 'Update Movie Data' : 'Add to Database')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ModalAddMovie;