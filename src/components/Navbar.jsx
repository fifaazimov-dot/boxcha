import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Navbar({ isAdmin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { path: '/', label: 'Bosh sahifa' },
    { path: '/about', label: 'Bog‘cha haqida' },
    { path: '/gallery', label: 'Galereya' },
    { path: '/teachers', label: 'Tarbiyachilar' },
    { path: '/contact', label: 'Bog‘lanish va manzil' },
  ];

  const handleEnrollClick = () => {
    setMenuOpen(false);
    navigate('/contact');
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <div className="logo-icon">🌞</div>
          <div className="logo-text">
            Quyoshcha <span>Kids</span>
          </div>
        </Link>

        <nav className="navbar-links">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm hide-mobile"
            onClick={handleEnrollClick}
          >
            Qabulga yozilish
          </button>

          <Link to="/admin" className="btn btn-outline btn-sm hide-mobile">
            {isAdmin ? '📊 Admin Panel' : '🔐 Admin'}
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Menyuni ochish"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}

        <button
          type="button"
          className="btn btn-primary btn-full"
          onClick={handleEnrollClick}
        >
          Qabulga yozilish
        </button>

        <Link
          to="/admin"
          className="btn btn-outline btn-full"
          onClick={() => setMenuOpen(false)}
        >
          {isAdmin ? '📊 Admin Panelga o‘tish' : '🔐 Admin Panel'}
        </Link>
      </div>
    </header>
  );
}