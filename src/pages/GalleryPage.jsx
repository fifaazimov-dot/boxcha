import React, { useState } from 'react';
import { translations, translateCategory } from '../data/translations';

export default function GalleryPage({ gallery = [], lang = 'uz' }) {
  const t = (translations[lang] || translations.uz).gallery;
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activePhoto, setActivePhoto] = useState(null);

  const rawCategories = [...new Set(gallery.map((item) => item.category))];

  const filtered =
    selectedCategory === 'ALL'
      ? gallery
      : gallery.filter((item) => item.category === selectedCategory);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-pill">{t.pill}</span>
          <h1 className="section-title">{t.title}</h1>
          <p className="section-subtitle">{t.sub}</p>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '32px',
          }}
        >
          <button
            type="button"
            className={`btn btn-sm ${selectedCategory === 'ALL' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSelectedCategory('ALL')}
          >
            {t.allFilter}
          </button>

          {rawCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`btn btn-sm ${
                selectedCategory === cat ? 'btn-primary' : 'btn-outline'
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {translateCategory(cat, lang)}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="card-box"
              style={{ padding: '14px', cursor: 'pointer' }}
              onClick={() => setActivePhoto(item)}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80';
                }}
                style={{
                  width: '100%',
                  height: '230px',
                  objectFit: 'cover',
                  borderRadius: '14px',
                  marginBottom: '12px',
                }}
              />
              <span className="section-pill" style={{ fontSize: '0.78rem' }}>
                {translateCategory(item.category, lang)}
              </span>
              <h3 style={{ fontSize: '1.08rem', fontWeight: 900, marginBottom: '4px' }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {activePhoto && (
          <div className="modal-backdrop" onClick={() => setActivePhoto(null)}>
            <div
              className="modal-box"
              style={{ maxWidth: '820px', padding: '16px' }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                style={{
                  width: '100%',
                  maxHeight: '70vh',
                  objectFit: 'cover',
                  borderRadius: '14px',
                  marginBottom: '12px',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontWeight: 900 }}>{activePhoto.title}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{activePhoto.description}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setActivePhoto(null)}
                >
                  {t.closeBtn}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}