import React, { useState, useEffect } from 'react';
import { translations, translateExperience } from '../data/translations';

const EXTRA_TEXT = {
  uz: {
    noStaffTitle: 'Hozircha tarbiyachilar qo‘shilmagan',
    noStaffText: 'Tarbiyachilar Admin paneldan qo‘shilgach, bu yerda ko‘rinadi.',
    expLabel: 'Tajriba',
  },
  ru: {
    noStaffTitle: 'Воспитатели пока не добавлены',
    noStaffText: 'Воспитатели появятся здесь после добавления в админ-панели.',
    expLabel: 'Опыт',
  },
  en: {
    noStaffTitle: 'No teachers added yet',
    noStaffText: 'Teachers will appear here once added in the admin panel.',
    expLabel: 'Experience',
  },
};

function TeacherCardPhoto({ src, name }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name || 'Tarbiyachi'}
        onError={() => setFailed(true)}
        className="portrait-card-img"
        style={{
          width: '100%',
          height: '280px',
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
        height: '280px',
        borderRadius: '14px',
        marginBottom: '14px',
        background: 'var(--primary-soft)',
        color: 'var(--primary-dark)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '3.6rem',
        fontWeight: 900,
      }}
    >
      {(name || '?').trim().charAt(0).toUpperCase()}
    </div>
  );
}

export default function TeachersPage({ staff = [], lang = 'uz' }) {
  const t = (translations[lang] || translations.uz).teachers;
  const extra = EXTRA_TEXT[lang] || EXTRA_TEXT.uz;

  const [search, setSearch] = useState('');
  const publicStaff = staff.filter((person) => person.isPublic !== false);

  const q = search.trim().toLowerCase();
  const filtered = publicStaff.filter((person) => {
    if (!q) return true;
    return (
      (person.fullName || '').toLowerCase().includes(q) ||
      (person.role || '').toLowerCase().includes(q) ||
      (person.specialty || '').toLowerCase().includes(q) ||
      (person.bio || '').toLowerCase().includes(q)
    );
  });

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-pill">{t.pill}</span>
          <h1 className="section-title">{t.title}</h1>
          <p className="section-subtitle">{t.sub}</p>
        </div>

        {publicStaff.length === 0 ? (
          <div className="empty-state" style={{ maxWidth: '620px', margin: '0 auto' }}>
            <div className="empty-state-icon">👩‍🏫</div>
            <div className="empty-state-title">{extra.noStaffTitle}</div>
            <p className="empty-state-text">{extra.noStaffText}</p>
          </div>
        ) : (
          <>
            <div style={{ maxWidth: '420px', margin: '0 auto 32px' }}>
              <input
                type="text"
                className="search-input"
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {filtered.length === 0 ? (
              <div className="empty-state" style={{ maxWidth: '520px', margin: '0 auto' }}>
                <div className="empty-state-icon">🔍</div>
                <div className="empty-state-title">{t.emptyText}</div>
              </div>
            ) : (
              <div className="grid-3">
                {filtered.map((person) => (
                  <div
                    key={person.id}
                    className="card-box"
                    style={{ padding: '18px', display: 'flex', flexDirection: 'column' }}
                  >
                    <TeacherCardPhoto src={person.photo} name={person.fullName} />

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '8px',
                        marginBottom: '6px',
                      }}
                    >
                      <h3 style={{ fontSize: '1.14rem', fontWeight: 900 }}>
                        {person.fullName}
                      </h3>
                      {person.experience && (
                        <span className="section-pill" style={{ marginBottom: 0 }}>
                          {extra.expLabel}: {translateExperience(person.experience, lang)}
                        </span>
                      )}
                    </div>

                    <p
                      style={{
                        fontWeight: 800,
                        fontSize: '0.92rem',
                        color: 'var(--text)',
                        marginBottom: person.bio ? '8px' : 0,
                      }}
                    >
                      {person.role}
                    </p>

                    {person.bio && (
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                        {person.bio}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}