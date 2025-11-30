import axiosClient from './axiosClient';

// --- MOVIES (Katalog Film) ---
export const getMovies = () => axiosClient.get('/movies');
export const getMovieDetail = (id) => axiosClient.get(`/movies/${id}`);
export const addMovie = (data) => axiosClient.post('/movies', data);
// FUNGSI INI YANG TADI HILANG DAN MENYEBABKAN ERROR 👇
export const updateMovie = (id, data) => axiosClient.put(`/movies/${id}`, data); 

// --- REVIEWS / JOURNAL (CRUD User) ---
export const getWatchedReviews = () => axiosClient.get('/reviews/watched');
export const getWishlist = () => axiosClient.get('/reviews/wishlist');
export const getFavorites = () => axiosClient.get('/reviews/favorites');

export const addEntry = (data) => axiosClient.post('/reviews', data);
export const updateEntry = (id, data) => axiosClient.put(`/reviews/${id}`, data);
export const deleteEntry = (id) => axiosClient.delete(`/reviews/${id}`);

// --- PROFILE ---
export const getProfile = () => axiosClient.get('/profile');
export const updateProfile = (data) => axiosClient.put('/profile', data);