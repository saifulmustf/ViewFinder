import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiCalendar, FiUser, FiPlus, FiArrowLeft, FiEdit2, FiSettings } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { getMovieDetail, getWatchedReviews } from '../api/endpoints';
import ModalAdd from '../components/UI/ModalAdd';
import ModalAddMovie from '../components/UI/ModalAddMovie';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // State Data
  const [movie, setMovie] = useState(null);
  const [existingReview, setExistingReview] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // State Modal
  const [isModalOpen, setIsModalOpen] = useState(false); // Untuk Review
  const [isEditMovieOpen, setIsEditMovieOpen] = useState(false); // Untuk Edit Info Film

  // Fungsi Fetch Data
  const fetchData = async () => {
    try {
      const [movieRes, reviewsRes] = await Promise.all([
        getMovieDetail(id),
        getWatchedReviews()
      ]);

      setMovie(movieRes.data);
      
      // Cek apakah user sudah me-review film ini
      const foundReview = reviewsRes.data.find(r => Number(r.movie_id) === Number(id));
      setExistingReview(foundReview || null);
    } catch (error) {
      console.error("Gagal memuat data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  // Fungsi: Tangani Gambar Rusak/Error
  const handleImageError = (e) => {
    e.target.src = 'https://placehold.co/300x450/222222/ffffff?text=No+Image';
  };

  if (loading) return <div className="flex h-screen items-center justify-center text-gray-500">Loading...</div>;
  if (!movie) return <div className="flex h-screen items-center justify-center text-gray-500">Film tidak ditemukan.</div>;

  return (
    <div className="pb-24 animate-in fade-in duration-500 bg-dark min-h-screen">
      
      {/* --- 1. HEADER & HERO SECTION --- */}
      <div className="relative w-full h-[45vh] lg:h-[60vh]">
        
        {/* Tombol Back */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 z-20 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-md transition-all border border-white/10 group shadow-lg"
          title="Go Back"
        >
          <FiArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        </button>

        {/* Backdrop Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src={movie.poster_url} 
            alt="Backdrop" 
            onError={handleImageError} // Penanganan Error Gambar
            className="w-full h-full object-cover blur-xl opacity-50 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent" />
        </div>
      </div>

      {/* --- 2. MAIN CONTENT --- */}
      <div className="max-w-6xl mx-auto px-6 -mt-40 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
          
          {/* POSTER */}
          <div className="w-48 md:w-64 lg:w-72 flex-shrink-0 rounded-xl overflow-hidden shadow-2xl shadow-black/50 border-4 border-gray-800/50 mx-auto md:mx-0 transform transition-transform hover:scale-[1.02] relative group">
            <img 
              src={movie.poster_url} 
              alt={movie.title} 
              onError={handleImageError} // Penanganan Error Gambar
              className="w-full h-auto object-cover"
            />
          </div>

          {/* INFO & DETAILS */}
          <div className="flex-1 text-center md:text-left pt-2 md:pt-12">
            
            {/* Judul & Tombol Edit Info Film */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4 mb-3">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight drop-shadow-lg">
                {movie.title}
              </h1>
              
              {/* Tombol Edit Data Film */}
              <button 
                onClick={() => setIsEditMovieOpen(true)}
                className="text-gray-500 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors mt-2"
                title="Edit Movie Database Info"
              >
                <FiSettings size={18} />
              </button>
            </div>
            
            {/* Metadata */}
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-gray-300 text-sm md:text-base mb-8 font-medium">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/5">
                <FiCalendar className="text-primary" />
                <span>{movie.release_year}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/5">
                <FiUser className="text-primary" />
                <span>{movie.director}</span>
              </div>
            </div>

            {/* STATUS REVIEW */}
            {existingReview ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 mb-8 backdrop-blur-sm text-left relative group hover:bg-gray-800 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your Review</span>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} size={16} className={i < existingReview.rating ? "fill-current" : "text-gray-600"} />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">• {new Date(existingReview.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  {/* Tombol Edit Review User */}
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="text-gray-400 hover:text-white bg-white/10 hover:bg-primary p-2 rounded-lg transition-colors shadow-md"
                    title="Edit Your Review"
                  >
                    <FiEdit2 size={16} />
                  </button>
                </div>
                <p className="text-gray-200 italic leading-relaxed border-l-2 border-gray-600 pl-3">"{existingReview.review_text}"</p>
                {existingReview.is_favorite && (
                  <div className="mt-4 inline-flex items-center gap-1 text-xs text-pink-500 font-bold bg-pink-500/10 px-2 py-1 rounded border border-pink-500/20">❤️ Favorited</div>
                )}
              </div>
            ) : (
              // Tombol Log Review Baru
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-primary hover:bg-red-700 text-white px-8 py-3.5 rounded-full font-bold text-sm md:text-base shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto md:mx-0 mb-8"
              >
                <FiPlus size={20} />
                Log or Review
              </button>
            )}

            {/* Sinopsis */}
            <div>
              <h3 className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-3 border-b border-gray-800 pb-2 inline-block">Synopsis</h3>
              <p className="text-gray-300 leading-relaxed text-base md:text-lg font-light">{movie.synopsis}</p>
            </div>

          </div>
        </div>
      </div>

      {/* MODAL 1: ADD/EDIT REVIEW (Jurnal User) */}
      <ModalAdd 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        preSelectedMovieId={movie.id} 
        editData={existingReview}
      />

      {/* MODAL 2: EDIT MOVIE INFO (Database Fix) */}
      <ModalAddMovie
        isOpen={isEditMovieOpen}
        onClose={() => setIsEditMovieOpen(false)}
        onSuccess={fetchData} 
        editData={movie}
      />

    </div>
  );
};

export default MovieDetail;