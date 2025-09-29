import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';

interface HeaderProps {}

export default function Header({}: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const isSearchPage = location.pathname === '/search';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="header">
      <div className="header-logo">
        <Link to="/" className="logo-link">last.fm</Link>
      </div>
      <div className="header-search">
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            placeholder={isSearchPage ? "Search again..." : "Search artist or track..."}
          />
          <button type="submit" className="search-btn">🔍</button>
        </form>
      </div>
    </header>
  );
}