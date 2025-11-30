import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import Layout Utama (Wrapper Navigasi)
import Layout from './components/Layout/Layout';

// Import Halaman-Halaman Asli
import Home from './pages/Home';
import Search from './pages/Search';
import Journal from './pages/Journal';
import Profile from './pages/Profile';
import MovieDetail from './pages/MovieDetail'; // <--- IMPORT INI

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route Utama dengan Layout Wrapper */}
        <Route path="/" element={<Layout />}>
          
          {/* Index Route (Halaman Depan/Home) */}
          <Route index element={<Home />} />
          
          {/* Halaman Search/Explore Film */}
          <Route path="search" element={<Search />} />
          
          {/* Halaman Detail Film (Dynamic Route) */}
          <Route path="movie/:id" element={<MovieDetail />} /> 
          
          {/* Halaman Jurnal (Review & Wishlist) */}
          <Route path="journal" element={<Journal />} />
          
          {/* Halaman Profil User */}
          <Route path="profile" element={<Profile />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;