import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    icon: '🧠',
    title: 'Montessori va mantiq',
    desc: 'Bolalarning mustaqil fikrlashi, diqqati va ijodiy qobiliyatini o‘yin orqali rivojlantiramiz.',
  },
  {
    icon: '🌍',
    title: 'Ingliz va rus tillari',
    desc: 'Har kuni interaktiv o‘yinlar, qo‘shiqlar va muloqot orqali til ko‘nikmalari shakllantiriladi.',
  },
  {
    icon: '🍲',
    title: '4 mahallik halol taom',
    desc: 'Diyetolog nazoratida yangi meva-sabzavotlar va vitaminlarga boy issiq ovqatlar.',
  },
  {
    icon: '🩺',
    title: 'Shifokor va logoped',
    desc: 'Har tong tibbiy ko‘rik, nutq o‘stirish mashg‘ulotlari va bolalar psixologi kuzatuvi.',
  },
  {
    icon: '📹',
    title: '24/7 xavfsiz hudud',
    desc: 'Qo‘riqlanadigan yopiq hovli, yumshoq o‘yin maydonchasi va to‘liq videokuzatuv.',
  },
  {
    icon: '🎓',
    title: 'Maktabga 100% tayyorlov',
    desc: 'O‘qish, yozish, mental arifmetika va shaxmat asoslari bilan maktabga puxta tayyorgarlik.',
  },
];

const FAQS = [
  {
    q: 'Bog‘chaga necha yoshdan qabul qilasizlar?',
    a: '2 yoshdan 6 yoshgacha bo‘lgan bolajonlarni yoshiga mos 4 ta alohida guruhga qabul qilamiz.',
  },
  {
    q: 'Bir oiladan ikki nafar farzand kelsa chegirma bormi?',
    a: 'Ha, ikkinchi va undan keyingi farzandlar uchun oylik to‘lovdan 10% doimiy chegirma taqdim etiladi.',
  },
  {
    q: 'Qabul uchun qanday hujjatlar kerak bo‘ladi?',
    a: 'Bolaning tug‘ilganlik haqidagi guvohnomasi nusxasi, ota-ona pasporti nusxasi va 026-shakldagi tibbiy ma’lumotnoma.',
  },
  {
    q: 'Sinov kuni (bepul tanishuv) bormi?',
    a: 'Albatta! Ota-ona va bola bog‘cha muhiti hamda tarbiyachilar bilan tanishishi uchun 1 kunlik bepul sinov tashrifi mavjud.',
  },
];

export default function HomePage({
  groups = [],
  staff = [],
  onAddLead,
}) {
  const [selectedGroupId, setSelectedGroupId] = useState(groups[1]?.id || groups[0]?.id || '');
  const [hasSiblingDiscount, setHasSiblingDiscount] = useState(false);
  const [hasQuarterDiscount, setHasQuarterDiscount] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const [leadForm, setLeadForm] = useState({
    parentName: '',
    childName: '',
    childAge: '3 - 4 yosh',
    phone: '+998 ',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const activeGroup =
    groups.find((g) => g.id === selectedGroupId) ||
    groups[0] || { name: 'Quyoshcha', ageRange: '3 - 4 yosh', monthlyFee: 1800000 };

  const baseFee = Number(activeGroup.monthlyFee || 1800000);
  const discountPercent = (hasSiblingDiscount ? 10 : 0) + (hasQuarterDiscount ? 5 : 0);
  const finalMonthlyFee = Math.round(baseFee * (1 - discountPercent / 100));

  const publicTeachers = staff.filter((s) => s.isPublic !== false).slice(0, 4);

  const handleChooseGroupForLead = () => {
    setLeadForm((prev) => ({
      ...prev,
      childAge: activeGroup.ageRange,
      message: `«${activeGroup.name}» guruhiga yozilmoqchimiz (${finalMonthlyFee.toLocaleString('uz-UZ')} so‘m/oy).`,
    }));
    const el = document.getElementById('qabul-formasi');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadForm.parentName.trim() || !leadForm.phone.trim()) return;

    if (onAddLead) {
      await onAddLead({
        id: `lead-${Date.now()}`,
        parentName: leadForm.parentName.trim(),
        childName: leadForm.childName.trim() || 'Ko‘rsatilmagan',
        childAge: leadForm.childAge,
        phone: leadForm.phone.trim(),
        message: leadForm.message.trim() || 'Sayt bosh sahifasidan ariza',
        date: new Date().toISOString().slice(0, 10),
        status: 'Yangi',
      });
    }

    setLeadForm({
      parentName: '',
      childName: '',
      childAge: '3 - 4 yosh',
      phone: '+998 ',
      message: '',
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div>
      {/* HERO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="section-pill">🌞 Toshkentdagi zamonaviy xususiy bog‘cha</span>
            <h1 className="hero-title">
              Farzandingizning <span>baxtli bolaligi</span> va yorqin kelajagi shu yerdan
              boshlanadi
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.06rem', marginBottom: '26px' }}>
              «Quyoshcha Kids» — bu mehrli tarbiyachilar, Montessori rivojlantiruvchi
              muhiti, ingliz tili va 4 mahallik sog‘lom ovqatlanish uyg‘unlashgan maskan.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a href="#qabul-formasi" className="btn btn-primary">
                ✍️ Bepul sinov kuniga yozilish
              </a>
              <Link to="/about" className="btn btn-outline">
                🍲 Haftalik menyuni ko‘rish
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <strong>2–6 yosh</strong>
                <span>4 ta yosh guruhi</span>
              </div>
              <div className="hero-stat-item">
                <strong>4 mahal</strong>
                <span>Yangi halol taomlar</span>
              </div>
              <div className="hero-stat-item">
                <strong>08:00–18:00</strong>
                <span>Qulay ish vaqti</span>
              </div>
            </div>
          </div>

          <div className="hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=85"
              alt="Quyoshcha Kids bog‘chasi"
            />
            <div className="hero-float-card">
              <div style={{ fontSize: '1.8rem' }}>⭐</div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.96rem' }}>
                  150+ mamnun ota-onalar
                </strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Shayxontohur, Toshkent
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AFZALLIKLAR */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-pill">✨ Bizning ustunliklarimiz</span>
            <h2 className="section-title">Nega ota-onalar «Quyoshcha Kids»ni tanlaydi?</h2>
            <p className="section-subtitle">
              Har bir bolaning qiziqishi va qobiliyatini ochishga qaratilgan zamonaviy
              yondashuv.
            </p>
          </div>

          <div className="grid-3">
            {FEATURES.map((item) => (
              <div key={item.title} className="card-box">
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.14rem', fontWeight: 900, marginBottom: '8px' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GURUHLAR VA OYLIK TO'LOV KALKULYATORI */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-pill">🧮 Guruhlar va narx kalkulyatori</span>
            <h2 className="section-title">Farzandingiz yoshiga mos guruhni tanlang</h2>
            <p className="section-subtitle">
              Guruhni tanlang va chegirmalar bilan oylik to‘lovni darhol hisoblang.
            </p>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {groups.map((grp) => {
                const isSelected = grp.id === activeGroup.id;
                return (
                  <div
                    key={grp.id}
                    className="card-box"
                    onClick={() => setSelectedGroupId(grp.id)}
                    style={{
                      cursor: 'pointer',
                      borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
                      borderWidth: isSelected ? '2px' : '1px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '6px',
                      }}
                    >
                      <h3 style={{ fontSize: '1.12rem', fontWeight: 900 }}>{grp.name}</h3>
                      <span className="section-pill" style={{ marginBottom: 0 }}>
                        {grp.ageRange}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      Tarbiyachi: <b>{grp.teacher}</b> • Xona: {grp.room}
                    </p>
                    <strong style={{ color: 'var(--secondary)', fontSize: '1.05rem' }}>
                      {Number(grp.monthlyFee).toLocaleString('uz-UZ')} so‘m / oy
                    </strong>
                  </div>
                );
              })}
            </div>

            <div className="card-box" style={{ position: 'sticky', top: '94px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 900, marginBottom: '14px' }}>
                💰 Oylik to‘lov hisob-kitobi
              </h3>

              <div
                style={{
                  background: 'var(--surface-alt)',
                  padding: '16px',
                  borderRadius: '14px',
                  marginBottom: '16px',
                }}
              >
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Tanlangan guruh:
                </span>
                <strong style={{ display: 'block', fontSize: '1.15rem' }}>
                  {activeGroup.name} ({activeGroup.ageRange})
                </strong>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={hasSiblingDiscount}
                    onChange={(e) => setHasSiblingDiscount(e.target.checked)}
                  />
                  <span>Bir oiladan 2-farzand uchun chegirma (-10%)</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={hasQuarterDiscount}
                    onChange={(e) => setHasQuarterDiscount(e.target.checked)}
                  />
                  <span>3 oylik oldindan to‘lov chegirmasi (-5%)</span>
                </label>
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--border)',
                  paddingTop: '16px',
                  marginBottom: '18px',
                }}
              >
                {discountPercent > 0 && (
                  <div style={{ fontSize: '0.88rem', color: 'var(--secondary)', fontWeight: 800 }}>
                    Umumiy chegirma: -{discountPercent}% (Asl narx:{' '}
                    {baseFee.toLocaleString('uz-UZ')} so‘m)
                  </div>
                )}
                <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--primary)' }}>
                  {finalMonthlyFee.toLocaleString('uz-UZ')} so‘m{' '}
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>/ oyiga</span>
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Narx ichiga 4 mahal ovqat, barcha mashg‘ulotlar va logoped kiradi.
                </span>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={handleChooseGroupForLead}
              >
                ✍️ Shu guruhga ariza qoldirish
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* JAMOA */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-pill">👩‍🏫 Tajribali pedagoglar</span>
            <h2 className="section-title">Farzandingizga mehr beruvchi jamoa</h2>
          </div>

          <div className="grid-4">
            {publicTeachers.map((person) => (
              <div key={person.id} className="card-box" style={{ padding: '16px' }}>
                <img
                  src={person.photo}
                  alt={person.fullName}
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85';
                  }}
                  style={{
                    width: '100%',
                    height: '220px',
                    objectFit: 'cover',
                    borderRadius: '14px',
                    marginBottom: '12px',
                  }}
                />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 900 }}>{person.fullName}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--primary-dark)', fontWeight: 700, marginBottom: '6px' }}>
                  {person.role}
                </p>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  Tajriba: {person.experience}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '28px' }}>
            <Link to="/teachers" className="btn btn-outline">
              Barcha mutaxassislarni ko‘rish ({staff.length}) →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ VA QABUL FORMASI */}
      <section id="qabul-formasi" className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <span className="section-pill">❓ Ko‘p beriladigan savollar</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>
              Ota-onalarni qiziqtirgan savollar
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="card-box"
                    style={{ padding: '16px 20px', cursor: 'pointer' }}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontWeight: 800,
                      }}
                    >
                      <span>{item.q}</span>
                      <span>{isOpen ? '−' : '+'}</span>
                    </div>
                    {isOpen && (
                      <p style={{ marginTop: '10px', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card-box">
            <span className="section-pill">📩 Onlayn ariza</span>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '8px' }}>
              Bepul ekskursiya va sinov kuniga yoziling
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '18px' }}>
              Ma’lumotlaringizni qoldiring — administratorimiz 15 daqiqa ichida bog‘lanadi.
            </p>

            {submitted && (
              <div className="alert alert-success">
                ✓ Arizangiz qabul qilindi! Tez orada siz bilan bog‘lanamiz.
              </div>
            )}

            <form onSubmit={handleLeadSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Ota-ona ismi *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ismingiz"
                    value={leadForm.parentName}
                    onChange={(e) =>
                      setLeadForm((p) => ({ ...p, parentName: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Telefon raqamingiz *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="+998 90 123 45 67"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm((p) => ({ ...p, phone: e.target.value }))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Farzandingiz ismi</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: Azizbek"
                    value={leadForm.childName}
                    onChange={(e) =>
                      setLeadForm((p) => ({ ...p, childName: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yoshi</label>
                  <select
                    className="form-select"
                    value={leadForm.childAge}
                    onChange={(e) =>
                      setLeadForm((p) => ({ ...p, childAge: e.target.value }))
                    }
                  >
                    <option value="2 - 3 yosh">2 - 3 yosh</option>
                    <option value="3 - 4 yosh">3 - 4 yosh</option>
                    <option value="4 - 5 yosh">4 - 5 yosh</option>
                    <option value="5 - 6 yosh">5 - 6 yosh</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Qo‘shimcha izoh</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Savolingiz yoki qulay vaqt..."
                  value={leadForm.message}
                  onChange={(e) => setLeadForm((p) => ({ ...p, message: e.target.value }))}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                🚀 Arizani yuborish
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}