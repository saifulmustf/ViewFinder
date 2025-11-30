import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import { updateProfile } from '../../api/endpoints';

const ModalEditProfile = ({ isOpen, onClose, currentData, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    nim: '',
    avatar_url: '',
    bio: ''
  });

  // Isi form dengan data lama saat modal dibuka
  useEffect(() => {
    if (currentData) {
      setFormData({
        name: currentData.name || '',
        nim: currentData.nim || '',
        avatar_url: currentData.avatar_url || '',
        bio: currentData.bio || ''
      });
    }
  }, [currentData, isOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateProfile(formData);
      alert('Profil berhasil diperbarui! 😎');
      onSuccess(); // Refresh data di halaman Profile
      onClose();
    } catch (error) {
      console.error(error);
      alert('Gagal update profil.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 bg-black/80 backdrop-blur-md border border-white/10">
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Edit Profile</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <FiX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Avatar URL */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase">Avatar Image URL</label>
            <input 
              type="url" name="avatar_url" required
              className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none"
              value={formData.avatar_url} onChange={handleChange}
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase">Full Name</label>
            <input 
              type="text" name="name" required
              className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none"
              value={formData.name} onChange={handleChange}
            />
          </div>

          {/* NIM */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase">NIM / ID</label>
            <input 
              type="text" name="nim" required
              className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none"
              value={formData.nim} onChange={handleChange}
            />
          </div>

          {/* Bio / Title */}
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase">Bio / Title</label>
            <input 
              type="text" name="bio" required
              className="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-primary focus:outline-none"
              value={formData.bio} onChange={handleChange}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors mt-4"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ModalEditProfile;