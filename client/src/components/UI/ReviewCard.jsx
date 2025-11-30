import { FaStar } from 'react-icons/fa';
import { FiEdit2, FiTrash2 } from 'react-icons/fi'; // Import ikon Edit & Trash
import { Link } from 'react-router-dom';

const ReviewCard = ({ data, onEdit, onDelete }) => {
  const movie = data.movies;

  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 flex flex-col h-full group relative transition-all hover:border-gray-600">
      
      {/* --- ACTION BUTTONS (Muncul saat di-hover) --- */}
      <div className="absolute top-2 right-2 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        
        {/* Tombol Edit */}
        {onEdit && (
          <button 
            onClick={(e) => {
              e.preventDefault();
              onEdit(data);
            }}
            className="bg-black/60 hover:bg-primary text-white p-2 rounded-full backdrop-blur-sm transition-colors shadow-lg"
            title="Edit Review"
          >
            <FiEdit2 size={12} />
          </button>
        )}

        {/* Tombol Delete (BARU) */}
        {onDelete && (
          <button 
            onClick={(e) => {
              e.preventDefault();
              onDelete(data.id);
            }}
            className="bg-black/60 hover:bg-red-600 text-white p-2 rounded-full backdrop-blur-sm transition-colors shadow-lg"
            title="Delete Review"
          >
            <FiTrash2 size={12} />
          </button>
        )}

      </div>

      {/* --- GAMBAR POSTER (Link ke Detail) --- */}
      <Link to={`/movie/${movie.id}`} className="relative aspect-video overflow-hidden block">
        <img 
          src={movie.poster_url} 
          alt={movie.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
        
        {/* Rating Bintang (Overlay di gambar) */}
        <div className="absolute bottom-2 left-2 flex gap-1 drop-shadow-md">
          {[...Array(5)].map((_, i) => (
            <FaStar 
              key={i} 
              size={12} 
              className={i < data.rating ? "text-yellow-400" : "text-gray-400"} 
            />
          ))}
        </div>
      </Link>

      {/* --- KONTEN TEKS --- */}
      <div className="p-3 flex-1 flex flex-col">
        <h3 className="font-bold text-white text-sm mb-1 truncate">{movie.title}</h3>
        
        {/* Teks Review dengan pembatas baris (line-clamp) */}
        <p className="text-gray-400 text-xs line-clamp-3 italic mb-2">
          "{data.review_text}"
        </p>
        
        {/* Tanggal */}
        <span className="text-[10px] text-gray-600 mt-auto pt-2 border-t border-gray-800">
          Logged on {new Date(data.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
      </div>
    </div>
  );
};

export default ReviewCard;