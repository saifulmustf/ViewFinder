import { useState } from 'react'; // Import useState
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import TopNavbar from './TopNavbar';
import ModalAdd from '../UI/ModalAdd'; // Import Modal

const Layout = () => {
  // State untuk buka/tutup Modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark text-white font-sans">
      
      {/* Oper fungsi setIsModalOpen ke Navbar */}
      <TopNavbar onAddClick={() => setIsModalOpen(true)} />

      <main className="pb-24 md:pb-0 md:pt-20 md:px-8 max-w-5xl mx-auto px-4 pt-6">
        <Outlet />
      </main>

      <BottomNav onAddClick={() => setIsModalOpen(true)} />
      
      {/* Pasang Modal di sini */}
      <ModalAdd 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
      
    </div>
  );
};

export default Layout;