import { useEffect, useState } from 'react';
import { FiSearch, FiPlusCircle } from 'react-icons/fi'; // Tambah icon PlusCircle
import { getMovies } from '../api/endpoints';
import MovieCard from '../components/UI/MovieCard';
import ModalAddMovie from '../components/UI/ModalAddMovie'; // Import Modal Baru

const Search = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // State untuk Modal Add Movie
  const [isAddMovieOpen, setIsAddMovieOpen] = useState(false);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await getMovies();
      setMovies(response.data);
    } catch (error) {
      console.error("Gagal ambil film:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pb-20 animate-in fade-in duration-500">
      
      {/* Header Sticky */}
      <div className="mb-6 sticky top-0 bg-dark/95 backdrop-blur-md py-4 z-10 border-b border-gray-800">
        <div className="flex justify-between items-center mb-4 px-1">
          <h1 className="text-2xl font-bold text-white">Explore</h1>
          
          {/* TOMBOL ADD MOVIE (BARU) */}
          <button 
            onClick={() => setIsAddMovieOpen(true)}
            className="flex items-center gap-2 text-xs font-bold text-primary border border-primary/30 bg-primary/10 px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-colors"
          >
            <FiPlusCircle size={16} />
            Add Movie
          </button>
        </div>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="Find movies, directors..." 
            className="w-full bg-gray-900 text-black border border-gray-700 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-primary transition-colors placeholder-gray-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FiSearch className="absolute left-4 top-3.5 text-gray-400 text-lg" />
        </div>
      </div>

      {loading && (
        <div className="text-center py-20 text-gray-500 animate-pulse">
          Loading library...
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* State Kosong (Kalau cari ga ketemu) */}
      {!loading && filteredMovies.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p className="mb-4">No movies found matching "{searchTerm}"</p>
          
          <button 
            onClick={() => setIsAddMovieOpen(true)}
            className="text-primary hover:underline font-bold"
          >
            + Add "{searchTerm}" to Database
          </button>
        </div>
      )}

      {/* MODAL ADD MOVIE */}
      <ModalAddMovie 
        isOpen={isAddMovieOpen} 
        onClose={() => setIsAddMovieOpen(false)}
        onSuccess={fetchMovies} // Refresh list setelah nambah
      />

    </div>
  );
};

export default Search;