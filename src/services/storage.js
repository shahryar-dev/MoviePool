import AsyncStorage from '@react-native-async-storage/async-storage';

const WATCHLIST_KEY = '@movie_pool_watchlist';


export const getWatchlist = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(WATCHLIST_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error("Error loading watchlist", e);
    return [];
  }
};


export const isMovieInWatchlist = async (movieId) => {
  try {
    const watchlist = await getWatchlist();
    
    return watchlist.some(movie => (movie.imdbID || movie.id) === movieId);
  } catch (e) {
    return false;
  }
};


export const toggleWatchlistStatus = async (movie) => {
  try {
    let watchlist = await getWatchlist();
    const movieId = movie.imdbID || movie.id;
    const isSaved = watchlist.some(m => (m.imdbID || m.id) === movieId);

    if (isSaved) {
      // Remove it
      watchlist = watchlist.filter(m => (m.imdbID || m.id) !== movieId);
    } else {
      // Add it
      watchlist.push(movie);
    }

    await AsyncStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    return !isSaved; 
  } catch (e) {
    console.error("Error toggling watchlist", e);
    return false;
  }
};