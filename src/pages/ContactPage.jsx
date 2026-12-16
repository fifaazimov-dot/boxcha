import React, { useState } from 'react';
import { translations } from '../data/translations';

export default function ContactPage({ onAddLead, lang = 'uz' }) {
  const t = (translations[lang] || translations.uz).contact;
  const ageOptions = (translations[lang] || translations.uz).home.ageOptions;

  const [form, setForm] = useState({
    parentName: '',
    childName: '',
    childAge: '3 - 4 yosh',
    phone: '+998 ',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.parentName.trim() || !form.phone.trim()) return;

    if (onAddLead) {
      await onAddLead({
        id: `lead-${Date.now()}`,
        parentName: form.parentName.trim(),
        childName: form.childName.trim() || 'Ko‘rsatilmagan',
        childAge: form.childAge,
        phone: form.phone.trim(),
        message: form.message.trim() || 'Aloqa sahifasidan yuborildi',
        date: new Date().toISOString().slice(0, 10),
        status: 'Yangi',
      });
    }

    setForm({
      parentName: '',
      childName: '',
      childAge: '3 - 4 yosh',
      phone: '+998 ',
      message: '',
    });
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-pill">{t.pill}</span>
          <h1 className="section-title">{t.title}</h1>
          <p className="section-subtitle">{t.sub}</p>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="card-box">
              <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>{t.addrTitle}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{t.addrText}</p>
            </div>

            <div className="card-box">
              <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>{t.phoneTitle}</h3>
              <p className="nowrap" style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                +998 90 123 45 67
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Telegram: @quyoshchakids_uz
              </p>
            </div>

            <div className="card-box">
              <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>{t.hoursTitle}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{t.hoursText}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{t.sundayText}</p>
            </div>
          </div>

          <div className="card-box">
            <h3 style={{ fontSize: '1.35rem', fontWeight: 900, marginBottom: '12px' }}>
              {t.formTitle}
            </h3>

            {sent && <div className="alert alert-success">{t.formSuccess}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">{t.nameLabel}</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={t.namePlaceholder}
                  value={form.parentName}
                  onChange={(e) => setForm((p) => ({ ...p, parentName: e.target.value }))}
                  required
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">{t.phoneLabel}</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.ageLabel}</label>
                  <select
                    className="form-select"
                    value={form.childAge}
                    onChange={(e) => setForm((p) => ({ ...p, childAge: e.target.value }))}
                  >
                    {ageOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">{t.msgLabel}</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={t.msgPlaceholder}
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                {t.sendBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}