import React from 'react';
import { Link } from 'react-router-dom';
import { translations } from '../data/translations';

export default function Footer({ lang = 'uz' }) {
  const t = (translations[lang] || translations.uz).footer;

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
              {t.desc}
            </p>
          </div>

          <div>
            <h4 style={{ fontWeight: 900, marginBottom: '12px' }}>{t.quickTitle}</h4>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                color: 'var(--text-muted)',
              }}
            >
              <Link to="/">{t.linkHome}</Link>
              <Link to="/about">{t.linkAbout}</Link>
              <Link to="/teachers">{t.linkTeachers}</Link>
              <Link to="/gallery">{t.linkGallery}</Link>
              <Link to="/contact">{t.linkContact}</Link>
            </div>
          </div>

          <div>
            <h4 style={{ fontWeight: 900, marginBottom: '12px' }}>{t.contactTitle}</h4>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                color: 'var(--text-muted)',
                fontSize: '0.93rem',
              }}
            >
              <span>{t.address}</span>
              <span className="nowrap">📞 +998 90 123 45 67</span>
              <span>{t.hours}</span>
              <span>✈️ Telegram: @quyoshchakids_uz</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.copyright}</span>
          <span>{t.madeWith}</span>
        </div>
      </div>
    </footer>
  );
}