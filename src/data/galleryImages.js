import React, { useState, useEffect } from 'react';
import { translations, translateCategory } from '../data/translations';

const EXTRA_TEXT = {
  uz: {
    noGalleryTitle: 'Galereyada hozircha rasmlar yo‘q',
    noGalleryText: 'Rasmlar Admin paneldan yoki galleryImages.js faylidan qo‘shilgach, bu yerda ko‘rinadi.',
    emptyFilterText: 'Bu bo‘limda hozircha rasmlar yo‘q.',
  },
  ru: {
    noGalleryTitle: 'В галерее пока нет фотографий',
    noGalleryText: 'Фотографии появятся здесь после добавления в админ-панели.',
    emptyFilterText: 'В этой категории пока нет фотографий.',
  },
  en: {
    noGalleryTitle: 'No photos in the gallery yet',
    noGalleryText: 'Photos will appear here once added in the admin panel.',
    emptyFilterText: 'There are no photos in this category yet.',
  },
};

function GalleryCardPhoto({ src, title }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={title || 'Rasm'}
        onError={() => setFailed(true)}
        className="portrait-card-img"
        style={{
          width: '100%',
          height: '230px',
          objectFit: 'cover',
          borderRadius: '14px',
          marginBottom: '12px',
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: '100%',
        height: '230px',
        borderRadius: '14px',
        marginBottom: '12px',
        background: 'var(--surface-alt)',
        border: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2.6rem',
        color: 'var(--text-muted)',
      }}
    >
      🖼️
    </div>
  );
}

function LightboxPhoto({ src, title }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={title || 'Rasm'}
        onError={() => setFailed(true)}
        style={{
          width: '100%',
          maxHeight: '70vh',
          objectFit: 'contain',
          background: 'var(--surface-alt)',
          borderRadius: '14px',
          marginBottom: '14px',
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: '100%',
        height: '320px',
        borderRadius: '14px',
        marginBottom: '14px',
        background: 'var(--surface-alt)',
        border: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '3.5rem',
        color: 'var(--text-muted)',
      }}
    >
      🖼️
    </div>
  );
}

export default function GalleryPage({ gallery = [], lang = 'uz' }) {
  const t = (translations[lang] || translations.uz).gallery || {};
  const extra = EXTRA_TEXT[lang] || EXTRA_TEXT.uz;
  const safeGallery = Array.isArray(gallery) ? gallery : [];

  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activePhoto, setActivePhoto] = useState(null);

  const rawCategories = [
    ...new Set(safeGallery.map((item) => item.category).filter(Boolean)),
  ];

  useEffect(() => {
    if (
      selectedCategory !== 'ALL' &&
      !safeGallery.some((item) => item.category === selectedCategory)
    ) {
      setSelectedCategory('ALL');
    }
  }, [safeGallery, selectedCategory]);

  useEffect(() => {
    if (!activePhoto) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto]);

  const filtered =
    selectedCategory === 'ALL'
      ? safeGallery
      : safeGallery.filter((item) => item.category === selectedCategory);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-pill">{t.pill || '📸 Fotogalereya'}</span>
          <h1 className="section-title">{t.title || '«Quyoshcha Kids» hayotidan lavhalar'}</h1>
          <p className="section-subtitle">
            {t.sub || 'Yorug‘ mashg‘ulot xonalari, ijodiy darslar va xavfsiz o‘yin maydonchalarimiz.'}
          </p>
        </div>

        {safeGallery.length === 0 ? (
          <div className="empty-state" style={{ maxWidth: '620px', margin: '0 auto' }}>
            <div className="empty-state-icon">📸</div>
            <div className="empty-state-title">{extra.noGalleryTitle}</div>
            <p className="empty-state-text">{extra.noGalleryText}</p>
          </div>
        ) : (
          <>
            {rawCategories.length > 0 && (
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
                  className={`btn btn-sm ${
                    selectedCategory === 'ALL' ? 'btn-primary' : 'btn-outline'
                  }`}
                  onClick={() => setSelectedCategory('ALL')}
                >
                  {t.allFilter || 'Barchasi'}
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
            )}

            {filtered.length === 0 ? (
              <div className="empty-state" style={{ maxWidth: '520px', margin: '0 auto' }}>
                <div className="empty-state-icon">🖼️</div>
                <div className="empty-state-title">{extra.emptyFilterText}</div>
              </div>
            ) : (
              <div className="grid-3">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    className="card-box"
                    style={{
                      padding: '14px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                    onClick={() => setActivePhoto(item)}
                  >
                    <GalleryCardPhoto src={item.imageUrl} title={item.title} />

                    {item.category && (
                      <div>
                        <span className="section-pill" style={{ fontSize: '0.78rem' }}>
                          {translateCategory(item.category, lang)}
                        </span>
                      </div>
                    )}

                    <h3
                      style={{
                        fontSize: '1.08rem',
                        fontWeight: 900,
                        marginBottom: item.description ? '4px' : 0,
                      }}
                    >
                      {item.title}
                    </h3>

                    {item.description && (
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activePhoto && (
          <div className="modal-backdrop" onClick={() => setActivePhoto(null)}>
            <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
              <LightboxPhoto src={activePhoto.imageUrl} title={activePhoto.title} />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  {activePhoto.category && (
                    <span
                      className="section-pill"
                      style={{ fontSize: '0.76rem', marginBottom: '6px' }}
                    >
                      {translateCategory(activePhoto.category, lang)}
                    </span>
                  )}
                  <h3 style={{ fontWeight: 900, color: 'var(--text)' }}>
                    {activePhoto.title}
                  </h3>
                  {activePhoto.description && (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {activePhoto.description}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setActivePhoto(null)}
                >
                  {t.closeBtn || 'Yopish'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}