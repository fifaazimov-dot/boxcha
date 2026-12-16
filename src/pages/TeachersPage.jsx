import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function TeachersPage({ staff = [] }) {
  const [filterType, setFilterType] = useState('pedagog');

  const displayedStaff =
    filterType === 'pedagog'
      ? staff.filter((person) => person.isPublic !== false)
      : staff;

  return (
    <div>
      {/* Page Header */}
      <section className="hero" style={{ padding: '48px 0' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-badge">Bizning jamoa</span>
            <h1 className="section-title">Ishchilar, pedagog va tarbiyachilar</h1>
            <p className="section-subtitle">
              Farzandingiz ta’lim-tarbiyasi, nutq rivoji va sog‘lom ovqatlanishiga
              mas’ul bo‘lgan oliy toifali mutaxassislarimiz.
            </p>
          </div>
        </div>
      </section>

      {/* Staff List */}
      <section className="section section-alt">
        <div className="container">
          <div className="gallery-filters">
            <button
              type="button"
              className={`filter-btn ${filterType === 'pedagog' ? 'active' : ''}`}
              onClick={() => setFilterType('pedagog')}
            >
              👩‍🏫 Pedagog va tarbiyachilar
            </button>
            <button
              type="button"
              className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => setFilterType('all')}
            >
              🤝 Barcha xodimlar ({staff.length})
            </button>
          </div>

          <div className="grid-3">
            {displayedStaff.map((person) => (
              <div key={person.id} className="teacher-card">
                <img
                  src={
                    person.photo ||
                    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'
                  }
                  alt={person.fullName}
                  className="teacher-photo"
                />
                <div className="teacher-info">
                  <div className="teacher-role">{person.role}</div>
                  <h3 style={{ marginBottom: '4px' }}>{person.fullName}</h3>
                  <p
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--secondary)',
                      fontWeight: 700,
                      marginBottom: '10px',
                    }}
                  >
                    {person.specialty}
                  </p>
                  <p style={{ fontSize: '0.9rem', marginBottom: '14px' }}>
                    {person.bio ||
                      'Bolalar bilan mehr va mas’uliyat bilan ishlaydigan malakali mutaxassis.'}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="badge badge-info">
                      Tajriba: {person.experience}
                    </span>
                    <span className="badge badge-neutral">Oliy malaka</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="lead-box"
            style={{
              marginTop: '48px',
              textAlign: 'center',
              padding: '30px 24px',
            }}
          >
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '8px' }}>
              Tarbiyachilarimiz bilan yaqindan tanishmoqchimisiz?
            </h2>
            <p
              style={{
                color: 'var(--text-muted)',
                maxWidth: '580px',
                margin: '0 auto 20px',
              }}
            >
              Bog‘chamizga tashrif buyuring, guruh xonalarini ko‘ring va farzandingiz
              bo‘lajak tarbiyachisi bilan suhbatlashing.
            </p>
            <Link to="/contact" className="btn btn-primary">
              📅 Uchrashuvga yozilish
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}