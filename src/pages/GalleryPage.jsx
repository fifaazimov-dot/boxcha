import React, { useState } from 'react';

export default function GalleryPage({ gallery = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('Barchasi');
  const [activePhoto, setActivePhoto] = useState(null);

  const categories = ['Barchasi', ...new Set(gallery.map((item) => item.category))];

  const filteredGallery =
    selectedCategory === 'Barchasi'
      ? gallery
      : gallery.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Page Header */}
      <section className="hero" style={{ padding: '48px 0' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-badge">Foto galereya</span>
            <h1 className="section-title">Bog‘chamiz hayotidan yorqin lavhalar</h1>
            <p className="section-subtitle">
              Mashg‘ulot xonalari, ijodiy darslar, bayram tadbirlari va xavfsiz o‘yin
              maydonchamiz bilan tanishing.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid & Filters */}
      <section className="section section-alt">
        <div className="container">
          <div className="gallery-filters">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredGallery.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              Ushbu bo‘limda hozircha rasmlar mavjud emas.
            </p>
          ) : (
            <div className="grid-3">
              {filteredGallery.map((item) => (
                <div
                  key={item.id}
                  className="gallery-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActivePhoto(item)}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="gallery-img"
                  />
                  <div className="gallery-caption">
                    <span className="badge badge-warning" style={{ marginBottom: '8px' }}>
                      {item.category}
                    </span>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: '6px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="modal-backdrop" onClick={() => setActivePhoto(null)}>
          <div
            className="modal-box"
            style={{ maxWidth: '780px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>{activePhoto.title}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setActivePhoto(null)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                style={{
                  width: '100%',
                  maxHeight: '460px',
                  objectFit: 'cover',
                  borderRadius: '14px',
                  marginBottom: '14px',
                }}
              />
              <span className="badge badge-info" style={{ marginBottom: '8px' }}>
                {activePhoto.category}
              </span>
              <p style={{ color: 'var(--text-main)', fontSize: '0.96rem' }}>
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}