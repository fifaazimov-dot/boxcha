import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ marginBottom: '12px' }}>
              <div className="brand-icon">🌞</div>
              <div>
                Quyoshcha <span>Kids</span>
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', maxWidth: '340px' }}>
              2 yoshdan 6 yoshgacha bo‘lgan bolajonlar uchun zamonaviy xususiy maktabgacha
              ta’lim maskani. Mehr, xavfsizlik va sifatli bilim bir joyda.
            </p>
          </div>

          <div>
            <h4 style={{ fontWeight: 900, marginBottom: '12px' }}>Tezkor sahifalar</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-muted)' }}>
              <Link to="/">Bosh sahifa</Link>
              <Link to="/about">Biz haqimizda va taomnoma</Link>
              <Link to="/teachers">Tarbiyachilar jamoasi</Link>
              <Link to="/gallery">Bog‘cha galereyasi</Link>
              <Link to="/contact">Qabulga yozilish</Link>
            </div>
          </div>

          <div>
            <h4 style={{ fontWeight: 900, marginBottom: '12px' }}>Bog‘lanish</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-muted)', fontSize: '0.93rem' }}>
              <span>📍 Toshkent sh., Shayxontohur tumani</span>
              <span className="nowrap">📞 +998 90 123 45 67</span>
              <span>🕒 Dushanba – Shanba: 08:00 – 18:00</span>
              <span>✈️ Telegram: @quyoshchakids_uz</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 «Quyoshcha Kids» xususiy bolalar bog‘chasi. Barcha huquqlar himoyalangan.</span>
          <span>Mehr va e’tibor bilan yaratilgan</span>
        </div>
      </div>
    </footer>
  );
}