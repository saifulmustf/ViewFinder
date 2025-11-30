import { Link } from 'react-router-dom';
import { FiCalendar } from 'react-icons/fi';

const MovieCard = ({ movie }) => {
  
  // Fungsi penanganan jika gambar error (rusak/tidak muncul)
  const handleImageError = (e) => {
    // Kita ganti provider ke placehold.co yang lebih stabil
    // Format: https://placehold.co/{lebar}x{tinggi}/{warna_bg}/{warna_text}?text={tulisan}
    e.target.src = 'https://placehold.co/300x450/222222/ffffff?text=No+Image';
  };

  return (
    <Link to={`/movie/${movie.id}`} className="block group">
      <div className="relative overflow-hidden rounded-xl bg-gray-800 aspect-[2/3] border border-gray-700">
        
        {/* Poster Image */}
        <img 
          src={movie.poster_url} 
          alt={movie.title} 
          onError={handleImageError} // <--- Panggil fungsi error di sini
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />
        
        {/* Info di Bawah Card */}
        <div className="absolute bottom-0 left-0 p-3 w-full">
          <h3 className="text-white font-bold text-sm truncate">{movie.title}</h3>
          <div className="flex items-center text-gray-400 text-xs mt-1">
            <FiCalendar className="mr-1" />
            <span>{movie.release_year}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;