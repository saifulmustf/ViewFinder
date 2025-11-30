import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiSearch, FiPlus, FiBook, FiUser } from 'react-icons/fi';

const BottomNav = ({ onAddClick }) => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path 
    ? "text-primary" 
    : "text-gray-400 hover:text-white";

  return (
    // PENJELASAN CLASS:
    // fixed bottom-0  : Menempel di bawah layar
    // left-0 right-0  : Lebar penuh
    // z-50            : Paling depan (di atas konten lain)
    // bg-black/90     : Background hitam agak transparan (jaga-jaga kalau bg-darker gagal)
    // backdrop-blur   : Efek blur keren
    // md:hidden       : HILANG jika layar lebar (Desktop) -> INI KUNCINYA
    
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black border-t border-gray-800 px-6 py-2 md:hidden">
      <div className="flex justify-between items-center max-w-md mx-auto">
        
        {/* 1. HOME */}
        <Link to="/" className={`flex flex-col items-center p-2 ${isActive('/')}`}>
          <FiHome size={20} />
          <span className="text-[10px] mt-1">Home</span>
        </Link>

        {/* 2. SEARCH */}
        <Link to="/search" className={`flex flex-col items-center p-2 ${isActive('/search')}`}>
          <FiSearch size={20} />
          <span className="text-[10px] mt-1">Explore</span>
        </Link>

        {/* 3. ADD BUTTON (Tengah) */}
        <div className="relative -top-5">
          <button 
            onClick={onAddClick}
            className="bg-primary text-white p-3 rounded-full shadow-lg shadow-primary/40 hover:scale-105 transition-transform"
          >
            <FiPlus size={24} />
          </button>
        </div>

        {/* 4. JOURNAL */}
        <Link to="/journal" className={`flex flex-col items-center p-2 ${isActive('/journal')}`}>
          <FiBook size={20} />
          <span className="text-[10px] mt-1">Journal</span>
        </Link>

        {/* 5. PROFILE */}
        <Link to="/profile" className={`flex flex-col items-center p-2 ${isActive('/profile')}`}>
          <FiUser size={20} />
          <span className="text-[10px] mt-1">Profile</span>
        </Link>

      </div>
    </div>
  );
};

export default BottomNav;