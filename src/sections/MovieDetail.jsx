import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchMovieDetails, formatNumber, formatRuntime } from '../services/tmdb';

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        const data = await fetchMovieDetails(id);
        if (!cancelled) {
          setMovie(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="detail-skeleton" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="detail-error">
        <p>حدث خطأ: {error}</p>
        <Link to="/">العودة للرئيسية</Link>
      </div>
    );
  }

  if (!movie) return null;

  const {
    title, overview, posterPath, backdropPath,
    voteAverage, voteCount, releaseDate, runtime,
    genres, tagline, budget, revenue, status,
    originalLanguage, directors, cast, trailerKey,
  } = movie;

  const year = releaseDate ? new Date(releaseDate).getFullYear() : '';

  return (
    <>
      {/* Hero backdrop */}
      <div
        className="detail-hero"
        style={{ backgroundImage: backdropPath ? `url(${backdropPath})` : undefined }}
      >
        <div className="detail-hero__overlay" />
        <div className="detail-hero__content">
          <div className="detail-hero__poster">
            {posterPath ? (
              <img src={posterPath} alt={title} />
            ) : (
              <div className="detail-hero__no-poster">لا يوجد بوستر</div>
            )}
          </div>
          <div className="detail-hero__info">
            <h1 className="detail-hero__title">{title}</h1>
            {tagline && <p className="detail-hero__tagline">{tagline}</p>}
            <div className="detail-hero__meta">
              {year && <span>{year}</span>}
              {runtime && <span>{formatRuntime(runtime)}</span>}
              {status && <span>{status}</span>}
            </div>
            <div className="detail-hero__genres">
              {genres.map((g) => (
                <span key={g} className="detail-hero__genre">{g}</span>
              ))}
            </div>
            <div className="detail-hero__rating">
              <span className="detail-hero__star">★</span>
              <span className="detail-hero__score">{voteAverage.toFixed(1)}</span>
              <span className="detail-hero__votes">({voteCount.toLocaleString()} صوت)</span>
            </div>
            {trailerKey && (
              <a
                href={`https://www.youtube.com/watch?v=${trailerKey}`}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-hero__trailer"
              >
                ▶ مشاهدة المقطع الدعائي
              </a>
            )}
          </div>
        </div>
        <Link to="/" className="detail-back">← العودة</Link>
      </div>

      {/* Overview */}
      <div className="detail-body">
        <section className="detail-section">
          <h2>القصة</h2>
          <p>{overview}</p>
        </section>

        {/* Info grid */}
        <section className="detail-section">
          <h2>معلومات</h2>
          <div className="detail-info-grid">
            {directors.length > 0 && (
              <div className="detail-info-item">
                <span className="detail-info-label">إخراج</span>
                <span>{directors.join('، ')}</span>
              </div>
            )}
            <div className="detail-info-item">
              <span className="detail-info-label">الميزانية</span>
              <span>{formatNumber(budget)}</span>
            </div>
            <div className="detail-info-item">
              <span className="detail-info-label">الإيرادات</span>
              <span>{formatNumber(revenue)}</span>
            </div>
            <div className="detail-info-item">
              <span className="detail-info-label">اللغة الأصلية</span>
              <span>{originalLanguage === 'en' ? 'الإنجليزية' : originalLanguage}</span>
            </div>
          </div>
        </section>

        {/* Cast */}
        {cast.length > 0 && (
          <section className="detail-section">
            <h2>طاقم التمثيل</h2>
            <div className="detail-cast">
              {cast.map((person) => (
                <div key={person.id} className="detail-cast-card">
                  {person.profilePath ? (
                    <img src={person.profilePath} alt={person.name} className="detail-cast-img" />
                  ) : (
                    <div className="detail-cast-placeholder">?</div>
                  )}
                  <p className="detail-cast-name">{person.name}</p>
                  <p className="detail-cast-character">{person.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

export default MovieDetail;
