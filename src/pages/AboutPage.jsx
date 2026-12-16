import React, { useState } from 'react';
import { translations, translateDay } from '../data/translations';

export default function AboutPage({ menu = [], lang = 'uz' }) {
  const t = (translations[lang] || translations.uz).about;
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const currentMenu = menu[selectedDayIdx] || menu[0];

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
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>{val.desc}</p>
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
                  <strong style={{ color: 'var(--primary-dark)', fontSize: '0.92rem' }}>
                    {slot.time}
                  </strong>
                </div>
                <p style={{ fontWeight: 700, fontSize: '0.94rem' }}>{slot.title}</p>
              </div>
            ))}
          </div>

          {currentMenu && (
            <div className="card-box">
              <div style={{ textAlign: 'center', marginBottom: '22px' }}>
                <span className="section-pill">{t.menuPill}</span>
                <h2 className="section-title" style={{ fontSize: '1.75rem' }}>
                  {t.menuTitle}
                </h2>
              </div>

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
                    {translateDay(dayItem.day, lang)}
                  </button>
                ))}
              </div>

              <div className="grid-2">
                <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                  <strong>{t.mealBreakfast}</strong>
                  <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                    {currentMenu.breakfast}
                  </p>
                </div>
                <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                  <strong>{t.mealSnack1}</strong>
                  <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                    {currentMenu.snack1}
                  </p>
                </div>
                <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                  <strong>{t.mealLunch}</strong>
                  <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                    {currentMenu.lunch}
                  </p>
                </div>
                <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                  <strong>{t.mealSnack2}</strong>
                  <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                    {currentMenu.snack2}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}