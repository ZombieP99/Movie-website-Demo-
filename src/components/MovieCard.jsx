function MovieCard({ movie, onClick }) {
  const { title, overview, posterPath, voteAverage, releaseDate } = movie;

  return (
    <article className="movie-card" aria-label={title} onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <img
        className="movie-card__image"
        src={posterPath}
        alt={`${title} poster`}
        loading="lazy"
      />
      <div className="movie-card__overlay">
        <div className="movie-card__content">
          <h3 className="movie-card__title">{title}</h3>
          {releaseDate && (
            <span className="movie-card__year">
              {new Date(releaseDate).getFullYear()}
            </span>
          )}
          <p className="movie-card__overview">{overview}</p>
          {voteAverage && (
            <div className="movie-card__rating">
              <span className="movie-card__star">★</span>
              <span>{voteAverage.toFixed(1)}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default MovieCard;