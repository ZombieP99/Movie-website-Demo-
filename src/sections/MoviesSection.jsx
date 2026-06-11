import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import MovieCard from '../components/MovieCard';
import { fetchPopularMovies } from '../services/tmdb';

function MoviesSection() {
  const navigate = useNavigate();

  const handleCardClick = (id) => {
    navigate(`/movie/${id}`);
  };
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadMovies() {
      try {
        setLoading(true);
        const data = await fetchPopularMovies();
        if (!cancelled) {
          setMovies(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMovies();

    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.overview.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <section className="movies-section" aria-label="جاري تحميل الأفلام">
        <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <div className="movies-grid movies-grid--loading" aria-busy="true">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="skeleton-card" />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="movies-section" aria-label="خطأ في التحميل">
        <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <div className="movies-error">
          <p>حدث خطأ: {error}</p>
          <button onClick={() => window.location.reload()}>إعادة المحاولة</button>
        </div>
      </section>
    );
  }

  return (
    <section className="movies-section" aria-label="قائمة الأفلام">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <div className="movies-grid">
        {filtered.length === 0 ? (
          <p className="movies-empty">لا توجد أفلام مطابقة للبحث</p>
        ) : (
          filtered.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onClick={() => handleCardClick(movie.id)} />
          ))
        )}
      </div>
    </section>
  );
}

export default MoviesSection;