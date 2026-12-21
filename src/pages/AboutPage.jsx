import React, { useState, useEffect } from 'react';
import { translations, translateDay } from '../data/translations';

const EXTRA_TEXT = {
  uz: {
    noMenuTitle: 'Haftalik menyu hali kiritilmagan',
    noMenuText: 'Taomnoma Admin paneldan qo‘shilgach, bu yerda ko‘rinadi.',
  },
  ru: {
    noMenuTitle: 'Меню на неделю пока не добавлено',
    noMenuText: 'Меню появится здесь после добавления в админ-панели.',
  },
  en: {
    noMenuTitle: 'Weekly menu has not been added yet',
    noMenuText: 'The menu will appear here once added in the admin panel.',
  },
};

function formatDay(day, lang) {
  if (day === 'Shanba') {
    if (lang === 'ru') return 'Суббота';
    if (lang === 'en') return 'Saturday';
  }
  return translateDay(day, lang);
}

export default function AboutPage({ menu = [], lang = 'uz' }) {
  const t = (translations[lang] || translations.uz).about;
  const extra = EXTRA_TEXT[lang] || EXTRA_TEXT.uz;

  const [selectedDayIdx, setSelectedDayIdx] = useState(0);

  useEffect(() => {
    if (selectedDayIdx >= menu.length) {
      setSelectedDayIdx(0);
    }
  }, [menu.length, selectedDayIdx]);

  const currentMenu = menu[selectedDayIdx] || menu[0] || null;

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-pill">{t.pill}</span>
            <h1 className="section-title">{t.title}</h1>
            <p className="section-subtitle">{t.sub}</p>
          </div>

          <div className="grid-3" style={{ marginBottom: '48px' }}>
            {t.values.map((val) => (
              <div key={val.title} className="card-box">
                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{val.icon}</div>
                <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>{val.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="section-head" style={{ marginTop: '20px' }}>
            <span className="section-pill">{t.schedulePill}</span>
            <h2 className="section-title">{t.scheduleTitle}</h2>
          </div>

          <div className="grid-3" style={{ marginBottom: '56px' }}>
            {t.schedule.map((slot) => (
              <div key={slot.time} className="card-box" style={{ padding: '18px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '6px',
                  }}
                >
                  <span style={{ fontSize: '1.4rem' }}>{slot.icon}</span>
                  <strong
                    className="nowrap"
                    style={{ color: 'var(--primary-dark)', fontSize: '0.92rem' }}
                  >
                    {slot.time}
                  </strong>
                </div>
                <p style={{ fontWeight: 700, fontSize: '0.94rem' }}>{slot.title}</p>
              </div>
            ))}
          </div>

          <div className="card-box">
            <div style={{ textAlign: 'center', marginBottom: '22px' }}>
              <span className="section-pill">{t.menuPill}</span>
              <h2 className="section-title" style={{ fontSize: '1.75rem' }}>
                {t.menuTitle}
              </h2>
            </div>

            {!currentMenu ? (
              <div className="empty-state">
                <div className="empty-state-icon">🍲</div>
                <div className="empty-state-title">{extra.noMenuTitle}</div>
                <p className="empty-state-text">{extra.noMenuText}</p>
              </div>
            ) : (
              <>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '24px',
                  }}
                >
                  {menu.map((dayItem, index) => (
                    <button
                      key={dayItem.id}
                      type="button"
                      className={`btn btn-sm ${
                        selectedDayIdx === index ? 'btn-primary' : 'btn-outline'
                      }`}
                      onClick={() => setSelectedDayIdx(index)}
                    >
                      {formatDay(dayItem.day, lang)}
                    </button>
                  ))}
                </div>

                <div className="grid-2">
                  <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                    <strong>{t.mealBreakfast}</strong>
                    <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                      {currentMenu.breakfast || '—'}
                    </p>
                  </div>
                  <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                    <strong>{t.mealSnack1}</strong>
                    <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                      {currentMenu.snack1 || '—'}
                    </p>
                  </div>
                  <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                    <strong>{t.mealLunch}</strong>
                    <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                      {currentMenu.lunch || '—'}
                    </p>
                  </div>
                  <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                    <strong>{t.mealSnack2}</strong>
                    <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                      {currentMenu.snack2 || '—'}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}