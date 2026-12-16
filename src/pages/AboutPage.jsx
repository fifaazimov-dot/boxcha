import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutPage({ menu = [] }) {
  const dailySchedule = [
    {
      time: '07:30 – 08:30',
      title: 'Ertalabki qabul va tibbiy ko‘rik',
      desc: 'Hamshira ko‘rigi, iliq kutib olish va erkin o‘yinlar.',
    },
    {
      time: '08:30 – 09:15',
      title: 'Ertalabki badantarbiya va nonushta',
      desc: 'Quvnoq musiqa ostida mashqlar hamda issiq, vitaminli nonushta.',
    },
    {
      time: '09:30 – 11:15',
      title: 'Asosiy rivojlantiruvchi mashg‘ulotlar',
      desc: 'Ingliz tili, mental arifmetika, logopediya, rasm va musiqa darslari.',
    },
    {
      time: '11:15 – 12:30',
      title: 'Ikkinchi nonushta va toza havoda sayr',
      desc: 'Yangi meva-sharbatlar va xavfsiz yashil maydonchada harakatli o‘yinlar.',
    },
    {
      time: '12:30 – 15:00',
      title: 'Tushlik va shirin uyqu vaqti',
      desc: '3 xil issiq taomdan iborat tushlik hamda osoyishta dam olish.',
    },
    {
      time: '15:15 – 17:00',
      title: 'To‘garaklar va kechki tamaddi',
      desc: 'Shaxmat, konstruktor, ertak terapiyasi va pishiriqli kechki choy.',
    },
    {
      time: '17:00 – 18:30',
      title: 'Ota-onalar bilan uchrashuv',
      desc: 'Kun davomidagi yutuqlar bo‘yicha tarbiyachi hisoboti va uyga kuzatish.',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="hero" style={{ padding: '48px 0' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-badge">Bog‘cha haqida ma’lumot</span>
            <h1 className="section-title">
              «Quyoshcha Kids» — baxtli bolalik va sifatli poydevor
            </h1>
            <p className="section-subtitle">
              2019-yildan buyon bolajonlarga zamonaviy maktabgacha ta’lim, mehrli
              muhit va xavfsiz tarbiya berib kelmoqdamiz.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Environment */}
      <section className="section section-alt">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="section-badge">Ta’lim dasturimiz</span>
            <h2 className="section-title">
              O‘yin orqali chuqur bilim va mustaqil fikrlash
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
              Biz bolalarni zerikarli yodlashga emas, balki qiziqish va tajriba orqali
              o‘rganishga undaymiz. Har bir guruhda bolalar soni cheklangan bo‘lib,
              pedagog va yordamchi tarbiyachi har bir bolaga alohida e’tibor qaratadi.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="card" style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '1.02rem' }}>🧩 Montessori va STEAM yondashuvi</h3>
                <p style={{ fontSize: '0.9rem' }}>
                  Mantiqiy tafakkur, mayda motorika va ijodkorlikni rivojlantiruvchi
                  maxsus jihozlar.
                </p>
              </div>
              <div className="card" style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '1.02rem' }}>🗣️ Logoped va psixolog kuzatuvi</h3>
                <p style={{ fontSize: '0.9rem' }}>
                  Nutq ravonligi va emotsional barqarorlik uchun haftalik individual
                  mashg‘ulotlar.
                </p>
              </div>
              <div className="card" style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '1.02rem' }}>📹 Ota-onalar uchun onlayn aloqa</h3>
                <p style={{ fontSize: '0.9rem' }}>
                  Kunlik davomat, taomnoma va foto-hisobotlar doimiy nazorat ostida.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="hero-image-card">
              <img
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=80"
                alt="Bog‘cha mashg‘ulotlari"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Kun tartibi</span>
            <h2 className="section-title">Bolalarning bir kuni qanday o‘tadi?</h2>
            <p className="section-subtitle">
              Aqliy mashg‘ulotlar, jismoniy faollik, ovqatlanish va dam olish vaqtlari
              muvozanatli taqsimlangan.
            </p>
          </div>

          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            {dailySchedule.map((item) => (
              <div key={item.time} className="schedule-item">
                <div className="schedule-time">{item.time}</div>
                <div>
                  <strong style={{ display: 'block', fontSize: '1rem' }}>
                    {item.title}
                  </strong>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Menu Preview */}
      {menu.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="section-badge">4 mahal halol taomnoma</span>
              <h2 className="section-title">Haftalik menyu namunasi</h2>
              <p className="section-subtitle">
                Taomnoma Admin panel orqali yangilanganida ushbu bo‘limda ham avtomatik
                aks etadi.
              </p>
            </div>

            <div className="grid-3">
              {menu.map((dayItem) => (
                <div key={dayItem.id} className="menu-day-card">
                  <span className="badge badge-warning" style={{ marginBottom: '10px' }}>
                    {dayItem.day}
                  </span>
                  <div className="meal-row">
                    <strong>🍳 Nonushta:</strong> {dayItem.breakfast}
                  </div>
                  <div className="meal-row">
                    <strong>🍎 2-nonushta:</strong> {dayItem.snack1}
                  </div>
                  <div className="meal-row">
                    <strong>🍲 Tushlik:</strong> {dayItem.lunch}
                  </div>
                  <div className="meal-row">
                    <strong>🥛 Kechki tamaddi:</strong> {dayItem.snack2}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '34px' }}>
              <Link to="/contact" className="btn btn-primary">
                📝 Ekskursiya va qabulga yozilish
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}