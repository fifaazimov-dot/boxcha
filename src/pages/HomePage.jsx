import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function HomePage({
  groups = [],
  staff = [],
  gallery = [],
  onAddLead,
}) {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '3 - 4 yosh',
    phone: '+998 ',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.parentName.trim() || !formData.phone.trim()) return;

    setSending(true);
    const newLead = {
      id: `lead-${Date.now()}`,
      parentName: formData.parentName.trim(),
      childName: formData.childName.trim() || 'Ko‘rsatilmagan',
      childAge: formData.childAge,
      phone: formData.phone.trim(),
      message: formData.message.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: 'Yangi',
    };

    if (onAddLead) {
      await onAddLead(newLead);
    }

    setSending(false);
    setSubmitted(true);
    setFormData({
      parentName: '',
      childName: '',
      childAge: '3 - 4 yosh',
      phone: '+998 ',
      message: '',
    });
  };

  const publicTeachers = staff.filter((person) => person.isPublic).slice(0, 3);
  const previewGallery = gallery.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <span>🌟</span>
              <span>2026–2027 o‘quv yili uchun qabul davom etmoqda</span>
            </div>

            <h1 className="hero-title">
              Farzandingiz kelajagi uchun <span>mehr va bilimga</span> boy maskan
            </h1>

            <p className="hero-desc">
              «Quyoshcha Kids» xususiy bog‘chasida 2 yoshdan 7 yoshgacha bo‘lgan bolalar
              zamonaviy Montessori metodikasi, ingliz tili, mental arifmetika va 4 mahal
              sog‘lom ovqatlanish muhitida tarbiyalanadi.
            </p>

            <div className="hero-buttons">
              <a href="#enroll-section" className="btn btn-primary">
                📝 Qabulga yozilish
              </a>
              <Link to="/about" className="btn btn-outline">
                Bog‘cha haqida batafsil →
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-box">
                <strong>4 ta</strong>
                <span>Yosh guruhlari</span>
              </div>
              <div className="stat-box">
                <strong>4 mahal</strong>
                <span>Halol va tabiiy taom</span>
              </div>
              <div className="stat-box">
                <strong>24/7</strong>
                <span>Xavfsiz kamera nazorati</span>
              </div>
            </div>
          </div>

          <div className="hero-image-card">
            <img
              src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1000&q=80"
              alt="Quyoshcha Kids xususiy bog‘cha mashg‘ulot xonasi"
            />
            <div className="hero-floating-card">
              <div style={{ fontSize: '2rem' }}>🎨</div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.98rem' }}>
                  Kichik guruhlarda individual yondashuv
                </strong>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Har bir guruhda tajribali tarbiyachi va enaga faoliyat yuritadi
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Nega aynan biz?</span>
            <h2 className="section-title">Ota-onalar ishonchini qozongan sharoitlar</h2>
            <p className="section-subtitle">
              Har bir bolaning jismoniy, aqliy va ijodiy salohiyatini ochish uchun barcha
              imkoniyatlar yaratilgan.
            </p>
          </div>

          <div className="grid-4">
            <div className="card">
              <div className="feature-icon">🇬🇧</div>
              <h3>Ingliz va rus tillari</h3>
              <p>
                Har kuni o‘yin, qo‘shiq va interaktiv kartochkalar orqali xorijiy tillar
                o‘rgatiladi.
              </p>
            </div>

            <div className="card">
              <div className="feature-icon">🥗</div>
              <h3>4 mahal sog‘lom menyu</h3>
              <p>
                Diyetolog nazoratida yangi go‘sht, sut mahsulotlari, meva va vitaminli
                sharbatlar.
              </p>
            </div>

            <div className="card">
              <div className="feature-icon">🧠</div>
              <h3>Maktabga kuchli tayyorlov</h3>
              <p>
                Mental arifmetika, mantiq, o‘qish-yozish ko‘nikmalari va logopedik
                mashg‘ulotlar.
              </p>
            </div>

            <div className="card">
              <div className="feature-icon">🛡️</div>
              <h3>Xavfsizlik va tibbiy nazorat</h3>
              <p>
                Har tong hamshira ko‘rigi, qo‘riqlanadigan yashil hovli va toza havo
                aylanish tizimi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Groups Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Yosh guruhlari</span>
            <h2 className="section-title">Farzandingiz yoshiga mos guruhlar</h2>
            <p className="section-subtitle">
              Har bir yosh toifasi uchun alohida o‘quv dasturi, o‘yin xonasi va kun tartibi
              ishlab chiqilgan.
            </p>
          </div>

          <div className="grid-4">
            {groups.map((grp) => (
              <div key={grp.id} className="card">
                <span className="badge badge-warning" style={{ marginBottom: '12px' }}>
                  {grp.ageRange}
                </span>
                <h3>{grp.name}</h3>
                <p style={{ marginBottom: '12px' }}>
                  Tarbiyachi: <b>{grp.teacher}</b>
                </p>
                <div
                  style={{
                    fontSize: '0.86rem',
                    color: 'var(--text-muted)',
                    borderTop: '1px solid var(--border)',
                    paddingTop: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span>🚪 {grp.room}</span>
                  <span>👥 Sig‘imi: {grp.capacity} nafar bola</span>
                  <strong style={{ color: 'var(--secondary)', marginTop: '6px' }}>
                    {Number(grp.monthlyFee).toLocaleString('uz-UZ')} so‘m / oy
                  </strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Preview */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Pedagoglar jamoasi</span>
            <h2 className="section-title">Tajribali va mehribon tarbiyachilar</h2>
            <p className="section-subtitle">
              Oliy ma’lumotli pedagoglar, bolalar psixologi va logoped mutaxassislarimiz.
            </p>
          </div>

          <div className="grid-3">
            {publicTeachers.map((teacher) => (
              <div key={teacher.id} className="teacher-card">
                <img
                  src={teacher.photo}
                  alt={teacher.fullName}
                  className="teacher-photo"
                />
                <div className="teacher-info">
                  <div className="teacher-role">{teacher.role}</div>
                  <h3>{teacher.fullName}</h3>
                  <p style={{ fontSize: '0.9rem', margin: '8px 0 12px' }}>
                    {teacher.bio}
                  </p>
                  <span className="badge badge-info">Tajriba: {teacher.experience}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link to="/teachers" className="btn btn-outline">
              Barcha pedagog va tarbiyachilarni ko‘rish →
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Galereya</span>
            <h2 className="section-title">Bog‘chamiz hayotidan lavhalar</h2>
          </div>

          <div className="grid-3">
            {previewGallery.map((item) => (
              <div key={item.id} className="gallery-item">
                <img src={item.imageUrl} alt={item.title} className="gallery-img" />
                <div className="gallery-caption">
                  <span className="badge badge-neutral" style={{ marginBottom: '6px' }}>
                    {item.category}
                  </span>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link to="/gallery" className="btn btn-outline">
              To‘liq galereyani ochish →
            </Link>
          </div>
        </div>
      </section>

      {/* Enrollment Form Section */}
      <section id="enroll-section" className="section section-alt">
        <div className="container">
          <div className="lead-box">
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <span className="section-badge">Bepul ekskursiya va konsultatsiya</span>
                <h2 className="section-title" style={{ marginBottom: '12px' }}>
                  Farzandingizni bog‘chamizga yozdiring
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '18px' }}>
                  Ariza qoldiring — administratorimiz 15 daqiqa ichida siz bilan
                  bog‘lanadi va bog‘chamiz bo‘ylab ekskursiya vaqtini belgilaydi.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontWeight: 700 }}>
                  <span>✅ Birinchi sinov kuni — bepul</span>
                  <span>✅ Ariza to‘g‘ridan-to‘g‘ri bog‘cha Telegram botiga tushadi</span>
                  <span>✅ Bir oiladan 2 va undan ortiq bolaga 10% chegirma</span>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                style={{
                  background: '#ffffff',
                  padding: '26px',
                  borderRadius: '18px',
                  border: '1px solid var(--border)',
                }}
              >
                {submitted && (
                  <div className="alert alert-success">
                    ✓ Arizangiz qabul qilindi va Telegram botga yuborildi! Tez orada
                    bog‘lanamiz.
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label">Ota-ona ismi *</label>
                  <input
                    type="text"
                    name="parentName"
                    className="form-input"
                    placeholder="Ismingizni kiriting"
                    value={formData.parentName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Bolaning ismi</label>
                    <input
                      type="text"
                      name="childName"
                      className="form-input"
                      placeholder="Farzandingiz ismi"
                      value={formData.childName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Bolaning yoshi</label>
                    <select
                      name="childAge"
                      className="form-select"
                      value={formData.childAge}
                      onChange={handleChange}
                    >
                      <option value="2 - 3 yosh">2 - 3 yosh (Kichkintoy)</option>
                      <option value="3 - 4 yosh">3 - 4 yosh (Quyoshcha)</option>
                      <option value="4 - 5 yosh">4 - 5 yosh (Yulduzcha)</option>
                      <option value="5 - 6 yosh">5 - 6 yosh (Bilimdon)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Telefon raqamingiz *</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-input"
                    placeholder="+998 90 123 45 67"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Qo‘shimcha savol yoki izoh</label>
                  <textarea
                    name="message"
                    rows="2"
                    className="form-textarea"
                    placeholder="Qaysi guruh yoki vaqt qulay?"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={sending}
                >
                  {sending ? 'Yuborilmoqda...' : '✈️ Arizani yuborish'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}