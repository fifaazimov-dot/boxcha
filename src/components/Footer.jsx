import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="navbar-logo" style={{ color: '#ffffff', marginBottom: '14px' }}>
              <div className="logo-icon">🌞</div>
              <div className="logo-text">
                Quyoshcha <span>Kids</span>
              </div>
            </Link>
            <p style={{ fontSize: '0.92rem', lineHeight: '1.7', color: '#94a3b8' }}>
              2 yoshdan 7 yoshgacha bo‘lgan bolajonlar uchun zamonaviy xususiy bog‘cha.
              Ingliz tili, mental arifmetika, logopediya va 4 mahal halol ovqatlanish.
            </p>
          </div>

          <div>
            <h4>Sahifalar</h4>
            <div className="footer-links">
              <Link to="/">Bosh sahifa</Link>
              <Link to="/about">Bog‘cha haqida ma’lumot</Link>
              <Link to="/gallery">Galereya</Link>
              <Link to="/teachers">Pedagog va tarbiyachilar</Link>
              <Link to="/contact">Bog‘lanish va manzil</Link>
            </div>
          </div>

          <div>
            <h4>Guruhlarimiz</h4>
            <div className="footer-links">
              <span>🐣 Kichkintoy (2 – 3 yosh)</span>
              <span>🌞 Quyoshcha (3 – 4 yosh)</span>
              <span>⭐ Yulduzcha (4 – 5 yosh)</span>
              <span>🎓 Bilimdon (5 – 6 yosh)</span>
              <Link to="/admin" style={{ color: '#fbbf24', fontWeight: 700 }}>
                🔐 Admin panelga kirish
              </Link>
            </div>
          </div>

          <div>
            <h4>Aloqa va manzil</h4>
            <div className="footer-links">
              <span>📍 Toshkent sh., Chilonzor tumani, Bunyodkor shoh ko‘chasi 18-uy</span>
              <span>📞 +998 90 123 45 67</span>
              <span>📞 +998 91 765 43 21</span>
              <span>🕒 Dushanba – Juma: 07:30 – 18:30</span>
              <span>✉️ info@quyoshchakids.uz</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Quyoshcha Kids Xususiy Bog‘chasi. Barcha huquqlar himoyalangan.</span>
          <span>Ota-onalar mehr-muhabbati va ishonchi bilan 💛</span>
        </div>
      </div>
    </footer>
  );
}