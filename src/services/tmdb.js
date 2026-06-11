const API_KEY = '8b095b4536afd5e2236cc3998d1f2601';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';

export async function fetchPopularMovies(page = 1) {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=ar&page=${page}`
  );
  if (!res.ok) throw new Error('فشل جلب الأفلام');
  const data = await res.json();
  return data.results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    overview: movie.overview || 'لا يوجد وصف متاح',
    posterPath: movie.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : null,
    backdropPath: movie.backdrop_path ? `${BACKDROP_BASE}${movie.backdrop_path}` : null,
    voteAverage: movie.vote_average,
    releaseDate: movie.release_date,
  }));
}

export async function fetchMovieDetails(movieId) {
  const res = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=ar&append_to_response=credits,videos`
  );
  if (!res.ok) throw new Error('فشل جلب تفاصيل الفيلم');
  const data = await res.json();

  const directors = data.credits?.crew?.filter((c) => c.job === 'Director').slice(0, 2) || [];
  const cast = data.credits?.cast?.slice(0, 8) || [];
  const trailer = data.videos?.results?.find((v) => v.type === 'Trailer' && v.site === 'YouTube');

  return {
    id: data.id,
    title: data.title,
    overview: data.overview || 'لا يوجد وصف متاح',
    posterPath: data.poster_path ? `${IMAGE_BASE}${data.poster_path}` : null,
    backdropPath: data.backdrop_path ? `${BACKDROP_BASE}${data.backdrop_path}` : null,
    voteAverage: data.vote_average,
    voteCount: data.vote_count,
    releaseDate: data.release_date,
    runtime: data.runtime,
    genres: data.genres?.map((g) => g.name) || [],
    tagline: data.tagline,
    budget: data.budget,
    revenue: data.revenue,
    status: data.status,
    originalLanguage: data.original_language,
    directors: directors.map((d) => d.name),
    cast: cast.map((c) => ({
      id: c.id,
      name: c.name,
      character: c.character,
      profilePath: c.profile_path ? `${IMAGE_BASE}${c.profile_path}` : null,
    })),
    trailerKey: trailer?.key,
  };
}

export function formatNumber(num) {
  if (!num) return 'غير متاح';
  if (num >= 1e9) return (num / 1e9).toFixed(1) + ' مليار $';
  if (num >= 1e6) return (num / 1e6).toFixed(1) + ' مليون $';
  return num.toLocaleString() + ' $';
}

export function formatRuntime(minutes) {
  if (!minutes) return 'غير متاح';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}س ${m}د` : `${m}د`;
}