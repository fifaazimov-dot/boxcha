import React, { useState } from 'react';

export default function ContactPage({ onAddLead }) {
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
          <span className="section-pill">📞 Bog‘lanish va manzil</span>
          <h1 className="section-title">Biz bilan bog‘laning</h1>
          <p className="section-subtitle">
            Savollaringiz bormi yoki bog‘chamizni ko‘rib ketmoqchimisiz? Biz har kuni sizni
            kutamiz.
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="card-box">
              <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>📍 Manzilimiz</h3>
              <p style={{ color: 'var(--text-muted)' }}>
                Toshkent shahri, Shayxontohur tumani, Labzak ko‘chasi
              </p>
            </div>

            <div className="card-box">
              <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>📞 Telefon va Telegram</h3>
              <p className="nowrap" style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                +998 90 123 45 67
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Telegram: @quyoshchakids_uz
              </p>
            </div>

            <div className="card-box">
              <h3 style={{ fontWeight: 900, marginBottom: '6px' }}>🕒 Ish tartibi</h3>
              <p style={{ color: 'var(--text-muted)' }}>
                Dushanba – Shanba: <b>08:00 dan 18:00 gacha</b>
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                Yakshanba — dam olish kuni
              </p>
            </div>
          </div>

          <div className="card-box">
            <h3 style={{ fontSize: '1.35rem', fontWeight: 900, marginBottom: '12px' }}>
              ✍️ Xabar yoki ariza qoldirish
            </h3>

            {sent && (
              <div className="alert alert-success">
                ✓ Xabaringiz yuborildi! Tez orada aloqaga chiqamiz.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Ismingiz *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ota-ona F.I.Sh."
                  value={form.parentName}
                  onChange={(e) => setForm((p) => ({ ...p, parentName: e.target.value }))}
                  required
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Telefon raqamingiz *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Bola yoshi</label>
                  <select
                    className="form-select"
                    value={form.childAge}
                    onChange={(e) => setForm((p) => ({ ...p, childAge: e.target.value }))}
                  >
                    <option value="2 - 3 yosh">2 - 3 yosh</option>
                    <option value="3 - 4 yosh">3 - 4 yosh</option>
                    <option value="4 - 5 yosh">4 - 5 yosh</option>
                    <option value="5 - 6 yosh">5 - 6 yosh</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Xabar matni</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Savolingizni yozing..."
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                📨 Yuborish
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}