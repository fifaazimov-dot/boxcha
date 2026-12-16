import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { translations } from '../data/translations';

export default function Navbar({ isAdmin, lang = 'uz', setLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('qk_theme') || 'light';
  });

  const t = (translations[lang] || translations.uz).nav;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('qk_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const languages = [
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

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
            {t.home}
          </NavLink>
          <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
            {t.about}
          </NavLink>
          <NavLink to="/teachers" className="nav-link" onClick={() => setMenuOpen(false)}>
            {t.teachers}
          </NavLink>
          <NavLink to="/gallery" className="nav-link" onClick={() => setMenuOpen(false)}>
            {t.gallery}
          </NavLink>
          <NavLink to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
            {t.contact}
          </NavLink>
        </nav>

        <div className="nav-actions">
          {/* UZ / RU / EN til tanlash */}
          <div
            style={{
              display: 'inline-flex',
              background: 'var(--surface-alt)',
              border: '1px solid var(--border)',
              borderRadius: '11px',
              padding: '3px',
              gap: '2px',
            }}
          >
            {languages.map((item) => {
              const isActive = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang && setLang(item.code)}
                  style={{
                    padding: '5px 9px',
                    borderRadius: '8px',
                    border: 'none',
                    fontFamily: 'inherit',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    background: isActive ? 'var(--primary)' : 'transparent',
                    color: isActive ? '#ffffff' : 'var(--text-muted)',
                    transition: '0.2s',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={theme === 'light' ? t.darkTip : t.lightTip}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <Link
            to={isAdmin ? '/admin' : '/admin/login'}
            className="btn btn-outline btn-sm"
            onClick={() => setMenuOpen(false)}
          >
            {isAdmin ? t.panel : t.login}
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