import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import { getWatchedReviews } from '../api/endpoints';
import ReviewCard from '../components/UI/ReviewCard';

const Home = () => {
  const [recentReviews, setRecentReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await getWatchedReviews();
      // Ambil 4 review terbaru saja untuk Home
      setRecentReviews(response.data.slice(0, 4));
    } catch (error) {
      console.error("Error fetching home data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      
      {/* 1. HERO SECTION (Banner Atas) */}
      <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-8 group">
        {/* Background Image (Collage Film) */}
        <img 
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000&auto=format&fit=crop" 
          alt="Cinema Hero" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />
        
        {/* Text Content */}
        <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">
            Viewfinder
          </h1>
          <p className="text-gray-300 text-sm md:text-lg max-w-lg mb-4">
            Track films you’ve watched. Save those you want to see. 
            Tell your friends what’s good.
          </p>
          
          {/* Tombol CTA (Call to Action) */}
          <Link 
            to="/search" 
            className="inline-flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-colors"
          >
            <FiPlus />
            Start Logging
          </Link>
        </div>
      </div>

      {/* 2. RECENT REVIEWS SECTION */}
      <div className="px-2">
        <div className="flex justify-between items-end mb-4 px-2">
          <h2 className="text-xl font-bold text-white border-l-4 border-primary pl-3">
            Recent Activity
          </h2>
          <Link to="/journal" className="text-xs text-primary hover:underline">
            View All Logs →
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-600">Loading feed...</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recentReviews.length > 0 ? (
              recentReviews.map((item) => (
                <ReviewCard key={item.id} data={item} />
              ))
            ) : (
              // State Kosong (Empty State)
              <div className="col-span-full bg-gray-900/50 border border-dashed border-gray-800 rounded-xl p-8 text-center">
                <p className="text-gray-400 mb-2">Belum ada aktivitas.</p>
                <Link to="/search" className="text-primary text-sm font-bold hover:underline">
                  + Log film pertamamu sekarang
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
};

export default Home;