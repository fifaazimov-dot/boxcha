import React, { useState } from 'react';

export default function ContactPage({ onAddLead }) {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '3 - 4 yosh',
    phone: '+998 ',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  return (
    <div>
      {/* Page Header */}
      <section className="hero" style={{ padding: '48px 0' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-badge">Bog‘lanish va manzil</span>
            <h1 className="section-title">Biz bilan bog‘laning yoki tashrif buyuring</h1>
            <p className="section-subtitle">
              Savollaringiz bormi yoki bog‘chamizni o‘z ko‘zingiz bilan ko‘rmoqchimisiz?
              Har kuni soat 08:00 dan 18:00 gacha kutib qolamiz.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="section section-alt">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <div className="grid-2" style={{ marginBottom: '22px' }}>
                <div className="card">
                  <div className="feature-icon">📍</div>
                  <h3>Manzilimiz</h3>
                  <p>
                    Toshkent sh., Chilonzor tumani, Bunyodkor shoh ko‘chasi 18-uy
                    (Mo‘ljal: Novza metro bekati yaqinida)
                  </p>
                </div>

                <div className="card">
                  <div className="feature-icon">📞</div>
                  <h3>Telefon raqamlar</h3>
                  <p>
                    +998 90 123 45 67
                    <br />
                    +998 91 765 43 21
                  </p>
                </div>

                <div className="card">
                  <div className="feature-icon">🕒</div>
                  <h3>Ish tartibi</h3>
                  <p>
                    Dushanba – Juma: 07:30 – 18:30
                    <br />
                    Shanba: 09:00 – 15:00 (Ekskursiya)
                  </p>
                </div>

                <div className="card">
                  <div className="feature-icon">✉️</div>
                  <h3>Elektron pochta</h3>
                  <p>
                    info@quyoshchakids.uz
                    <br />
                    Telegram: @quyoshchakids_admin
                  </p>
                </div>
              </div>

              <div className="map-box">
                <iframe
                  title="Quyoshcha Kids xaritasi"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=69.2100%2C41.2850%2C69.2380%2C41.3000&layer=mapnik&marker=41.2925%2C69.2240"
                  style={{ width: '100%', height: '100%', border: 0 }}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lead-box" style={{ padding: '30px' }}>
              <span className="section-badge">Tezkor ariza</span>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: '8px' }}>
                Qabulga yozilish yoki savol berish
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                Ma’lumotlaringizni qoldiring — xabar darhol bog‘cha Telegram botiga va
                Admin panelga yuboriladi.
              </p>

              {submitted && (
                <div className="alert alert-success">
                  ✓ Murojaatingiz muvaffaqiyatli yuborildi! Administratorimiz tez orada
                  qo‘ng‘iroq qiladi.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Ota-ona F.I.Sh. *</label>
                  <input
                    type="text"
                    name="parentName"
                    className="form-input"
                    placeholder="Masalan: Dilshod Karimov"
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
                    <label className="form-label">Yosh guruhi</label>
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
                  <label className="form-label">Xabar yoki savolingiz</label>
                  <textarea
                    name="message"
                    rows="4"
                    className="form-textarea"
                    placeholder="Qaysi vaqtda ekskursiyaga kelish qulay yoki qo‘shimcha savolingiz..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={sending}
                >
                  {sending ? 'Yuborilmoqda...' : '✈️ Xabarni yuborish'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}