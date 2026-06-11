import { useRef, useEffect } from 'react';

function Header({ searchTerm, onSearchChange }) {
  const inputRef = useRef(null);
  const clearBtnRef = useRef(null);

  useEffect(() => {
    if (clearBtnRef.current) {
      if (searchTerm) {
        clearBtnRef.current.classList.add('visible');
      } else {
        clearBtnRef.current.classList.remove('visible');
      }
    }
  }, [searchTerm]);

  const handleClear = () => {
    onSearchChange('');
    inputRef.current?.focus();
  };

  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="header__title">أفلامي</h1>
        <div className="header__search">
          <svg
            className="header__search-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ابحث عن فيلم..."
            className="header__input"
            aria-label="البحث عن فيلم"
          />
          <button
            ref={clearBtnRef}
            className="header__clear"
            onClick={handleClear}
            aria-label="مسح البحث"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;