import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ isAdmin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('qk_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('qk_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <header className="site-navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <div className="brand-icon">🌞</div>
          <div>
            Quyoshcha <span>Kids</span>
          </div>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end className="nav-link" onClick={() => setMenuOpen(false)}>
            Bosh sahifa
          </NavLink>
          <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
            Biz haqimizda
          </NavLink>
          <NavLink to="/teachers" className="nav-link" onClick={() => setMenuOpen(false)}>
            Tarbiyachilar
          </NavLink>
          <NavLink to="/gallery" className="nav-link" onClick={() => setMenuOpen(false)}>
            Galereya
          </NavLink>
          <NavLink to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
            Aloqa
          </NavLink>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Tungi rejim (Dark)' : 'Kunduzgi rejim (Light)'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <Link
            to={isAdmin ? '/admin' : '/admin/login'}
            className="btn btn-outline btn-sm"
            onClick={() => setMenuOpen(false)}
          >
            {isAdmin ? '📊 Panel' : '🔐 Kirish'}
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}