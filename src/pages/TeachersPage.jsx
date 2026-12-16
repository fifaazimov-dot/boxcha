import React, { useState } from 'react';

export default function TeachersPage({ staff = [] }) {
  const [search, setSearch] = useState('');
  const publicStaff = staff.filter((person) => person.isPublic !== false);

  const filtered = publicStaff.filter(
    (p) =>
      p.fullName.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase()) ||
      (p.specialty || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-pill">👩‍🏫 Bizning jamoa</span>
          <h1 className="section-title">Tajribali tarbiyachilar va mutaxassislar</h1>
          <p className="section-subtitle">
            Farzandingiz ta’lim-tarbiyasi va rivojlanishi uchun mas’ul bo‘lgan malakali
            pedagoglarimiz.
          </p>
        </div>

        <div style={{ maxWidth: '420px', margin: '0 auto 32px' }}>
          <input
            type="text"
            className="search-input"
            placeholder="Ism yoki mutaxassislik bo‘yicha qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="grid-3">
          {filtered.map((person) => (
            <div key={person.id} className="card-box" style={{ padding: '18px' }}>
              <img
                src={person.photo}
                alt={person.fullName}
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85';
                }}
                style={{
                  width: '100%',
                  height: '260px',
                  objectFit: 'cover',
                  borderRadius: '14px',
                  marginBottom: '14px',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '6px',
                }}
              >
                <h3 style={{ fontSize: '1.15rem', fontWeight: 900 }}>{person.fullName}</h3>
                <span className="section-pill" style={{ marginBottom: 0 }}>
                  {person.experience}
                </span>
              </div>
              <p style={{ fontWeight: 800, fontSize: '0.92rem', marginBottom: '6px' }}>
                {person.role}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{person.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}