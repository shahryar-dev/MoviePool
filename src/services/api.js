const BASE_URL = 'https://www.omdbapi.com/?apikey=3da4d675';
const TMDB_KEY = 'af7535ce50b3015e0ba1692dd3d46ba0'; // Get from themoviedb.org
const WATCHMODE_KEY = '16Ci34eGqm7qz6g2nGxxFkF9jIBZbE1WtPxim3e2'; // Get from watchmode.com

export const fetchMovies = async (search) => {
  const response = await fetch(`${BASE_URL}&s=${search}`);
  const data = await response.json();
  return data.Search || [];
};

export const fetchMovieDetails = async (id) => {
  const response = await fetch(`${BASE_URL}&i=${id}&plot=full`);
  return await response.json();
};


export const fetchTrailer = async (imdbId) => {
  try {
    const findRes = await fetch(`https://api.themoviedb.org/3/find/${imdbId}?api_key=${TMDB_KEY}&external_source=imdb_id`);
    const findData = await findRes.json();
    const tmdbId = findData.movie_results[0]?.id;

    if (tmdbId) {
      const videoRes = await fetch(`https://api.themoviedb.org/3/movie/${tmdbId}/videos?api_key=${TMDB_KEY}`);
      const videoData = await videoRes.json();
      return videoData.results.find(v => v.type === 'Trailer' && v.site === 'YouTube')?.key;
    }
  } catch (e) { return null; }
};


export const fetchStreaming = async (imdbId) => {
  try {
    const res = await fetch(`https://api.watchmode.com/v1/title/${imdbId}/sources/?apiKey=${WATCHMODE_KEY}&regions=US`);
    const data = await res.json();
    return data.filter((v, i, a) => a.findIndex(t => t.name === v.name) === i).slice(0, 4);
  } catch (e) { return []; }
};