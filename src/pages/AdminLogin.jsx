import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AdminLogin({ onLogin }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login.trim() === 'salom' && password === '321') {
      setError('');
      onLogin();
    } else {
      setError('Login yoki parol noto‘g‘ri kiritildi!');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8fafc',
        padding: '20px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '410px',
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '20px',
          padding: '32px 28px',
          boxShadow: '0 14px 35px rgba(15, 23, 42, 0.08)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <div style={{ fontSize: '2.4rem', marginBottom: '6px' }}>🌞</div>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a' }}>
            Boshqaruv paneliga kirish
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            «Quyoshcha Kids» ma’muriyati uchun
          </p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" style={{ color: '#0f172a' }}>
              Login
            </label>
            <input
              type="text"
              className="form-input"
              style={{ background: '#ffffff', color: '#0f172a' }}
              placeholder="Loginni kiriting"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" style={{ color: '#0f172a' }}>
              Parol
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPass ? 'text' : 'password'}
                className="form-input"
                style={{ background: '#ffffff', color: '#0f172a', paddingRight: '44px' }}
                placeholder="Parolni kiriting"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                }}
              >
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '6px' }}>
            Kirish
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '18px' }}>
          <Link to="/" style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 700 }}>
            ← Bosh sahifaga qaytish
          </Link>
        </div>
      </div>
    </div>
  );
}