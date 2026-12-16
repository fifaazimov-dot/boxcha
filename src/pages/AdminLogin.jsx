import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminLogin({ onLogin }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (login.trim() === 'salom' && password.trim() === '321') {
      if (onLogin) {
        onLogin();
      }
      navigate('/admin');
    } else {
      setError('Login yoki parol noto‘g‘ri! Qaytadan urinib ko‘ring.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <div
            className="logo-icon"
            style={{ margin: '0 auto 12px', width: '54px', height: '54px', fontSize: '1.7rem' }}
          >
            🔐
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900 }}>Admin Panelga kirish</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
            «Quyoshcha Kids» boshqaruv tizimi
          </p>
        </div>

        <div className="login-hint">
          💡 Kirish uchun login: <b>salom</b> • parol: <b>321</b>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Login</label>
            <input
              type="text"
              className="form-input"
              placeholder="Loginni kiriting"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Parol</label>
            <input
              type="password"
              className="form-input"
              placeholder="Parolni kiriting"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '6px' }}>
            Kirish →
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '18px' }}>
          <Link
            to="/"
            style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 700 }}
          >
            ← Asosiy saytga qaytish
          </Link>
        </div>
      </div>
    </div>
  );
}