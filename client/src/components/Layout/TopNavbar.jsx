import { Link } from 'react-router-dom';
import { FiPlus, FiUser } from 'react-icons/fi';

const TopNavbar = ({ onAddClick }) => {
  return (
    // Class 'hidden md:flex' artinya: Tersembunyi di HP, tapi Muncul (Flex) di layar Medium ke atas (Desktop)
    <nav className="hidden md:flex fixed top-0 left-0 right-0 bg-dark/95 backdrop-blur-md border-b border-gray-800 h-16 z-50 px-8 items-center justify-between">
      
      {/* KIRI: Logo */}
      <Link to="/" className="text-2xl font-bold tracking-tighter text-white hover:text-primary transition-colors">
        Viewfinder
      </Link>

      {/* TENGAH: Menu Links */}
      <div className="flex items-center gap-8">
        <Link to="/" className="text-gray-300 hover:text-white text-sm font-medium uppercase tracking-wide">Home</Link>
        <Link to="/search" className="text-gray-300 hover:text-white text-sm font-medium uppercase tracking-wide">Films</Link>
        <Link to="/journal" className="text-gray-300 hover:text-white text-sm font-medium uppercase tracking-wide">Journal</Link>
      </div>

      {/* KANAN: Action & Profile */}
      <div className="flex items-center gap-4">
        {/* Tombol Add Review (+ LOG) */}
        <button 
          onClick={onAddClick}
          className="bg-primary hover:bg-red-700 text-white px-4 py-1.5 rounded text-sm font-bold uppercase tracking-wide transition-colors flex items-center gap-2"
        >
          <FiPlus />
          Log
        </button>

        {/* Profile Avatar */}
        <Link to="/profile" className="text-gray-300 hover:text-white">
          <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center border border-gray-600">
             <FiUser />
          </div>
        </Link>
      </div>

    </nav>
  );
};

export default TopNavbar;