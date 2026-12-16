import React, { useState } from 'react';

const DAILY_SCHEDULE = [
  { time: '08:00 - 08:30', title: 'Bolalarni kutib olish va tibbiy ko‘rik', icon: '🩺' },
  { time: '08:30 - 09:10', title: 'Ertalabki badantarbiya va foydali nonushta', icon: '🥣' },
  { time: '09:15 - 10:30', title: 'Asosiy rivojlantiruvchi mashg‘ulotlar va ingliz tili', icon: '📚' },
  { time: '10:30 - 11:00', title: 'Vitaminli 2-nonushta (mevalar va sharbat)', icon: '🍎' },
  { time: '11:00 - 12:15', title: 'Toza havoda sayr va harakatli o‘yinlar', icon: '🌳' },
  { time: '12:30 - 13:15', title: 'Issiq tushlik', icon: '🍲' },
  { time: '13:15 - 15:15', title: 'Shirin uyqu (dam olish vaqti)', icon: '😴' },
  { time: '15:30 - 16:15', title: 'Tolma choy va ijodiy to‘garaklar (rasm, musiqa)', icon: '🎨' },
  { time: '16:30 - 18:00', title: 'Erkin o‘yinlar va ota-onalarga topshirish', icon: '👨‍👩‍👧' },
];

export default function AboutPage({ menu = [] }) {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const currentMenu = menu[selectedDayIdx] || menu[0];

  return (
    <div>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-pill">🏫 Bog‘chamiz haqida</span>
            <h1 className="section-title">Har bir bola o‘zini uyidagidek his qiladigan maskan</h1>
            <p className="section-subtitle">
              «Quyoshcha Kids» da xavfsizlik, gigiyena, muvozanatli ovqatlanish va zamonaviy
              ta’lim standartlari birinchi o‘rinda turadi.
            </p>
          </div>

          <div className="grid-3" style={{ marginBottom: '48px' }}>
            <div className="card-box">
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🌿</div>
              <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>Ekologik toza muhit</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Xonalar har kuni shamollatiladi, nam tozalash va havo namlagichlar ishlaydi.
              </p>
            </div>
            <div className="card-box">
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>👩‍🏫</div>
              <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>Kichik guruhlar</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Har bir guruhda tarbiyachi va yordamchi enaga har bir bolaga individual e’tibor beradi.
              </p>
            </div>
            <div className="card-box">
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🍎</div>
              <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>Sog‘lom taomnoma</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Shakar va zararli qo‘shimchalarsiz, faqat tabiiy va halol mahsulotlardan tayyorlangan ovqatlar.
              </p>
            </div>
          </div>

          {/* KUN TARTIBI */}
          <div className="section-head" style={{ marginTop: '20px' }}>
            <span className="section-pill">🕒 Kun tartibi</span>
            <h2 className="section-title">Bolajonlarning bir kuni qanday o‘tadi?</h2>
          </div>

          <div className="grid-3" style={{ marginBottom: '56px' }}>
            {DAILY_SCHEDULE.map((slot) => (
              <div key={slot.time} className="card-box" style={{ padding: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '1.4rem' }}>{slot.icon}</span>
                  <strong style={{ color: 'var(--primary-dark)', fontSize: '0.92rem' }}>
                    {slot.time}
                  </strong>
                </div>
                <p style={{ fontWeight: 700, fontSize: '0.94rem' }}>{slot.title}</p>
              </div>
            ))}
          </div>

          {/* HAFTALIK MENYU */}
          {currentMenu && (
            <div className="card-box">
              <div style={{ textAlign: 'center', marginBottom: '22px' }}>
                <span className="section-pill">🍲 Haftalik taomnoma</span>
                <h2 className="section-title" style={{ fontSize: '1.75rem' }}>
                  4 mahallik bolalar menyusi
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
                    {dayItem.day}
                  </button>
                ))}
              </div>

              <div className="grid-2">
                <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                  <strong>🥣 Nonushta (08:30)</strong>
                  <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                    {currentMenu.breakfast}
                  </p>
                </div>
                <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                  <strong>🍎 2-nonushta (10:30)</strong>
                  <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                    {currentMenu.snack1}
                  </p>
                </div>
                <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                  <strong>🍲 Tushlik (12:30)</strong>
                  <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                    {currentMenu.lunch}
                  </p>
                </div>
                <div className="card-box" style={{ background: 'var(--surface-alt)' }}>
                  <strong>🥛 Tolma choy (15:30)</strong>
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