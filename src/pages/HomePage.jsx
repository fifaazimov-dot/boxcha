import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  translations,
  translateAgeRange,
  translateGroupName,
  translateExperience,
} from '../data/translations';

export default function HomePage({
  groups = [],
  staff = [],
  onAddLead,
  lang = 'uz',
}) {
  const t = (translations[lang] || translations.uz).home;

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
      message: `«${activeGroup.name}» (${finalMonthlyFee.toLocaleString('uz-UZ')} ${t.currency})`,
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
            <span className="section-pill">{t.heroPill}</span>
            <h1 className="hero-title">
              {t.heroTitleStart}
              <span>{t.heroTitleHighlight}</span>
              {t.heroTitleEnd}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.06rem', marginBottom: '26px' }}>
              {t.heroDesc}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a href="#qabul-formasi" className="btn btn-primary">
                {t.ctaTrial}
              </a>
              <Link to="/about" className="btn btn-outline">
                {t.ctaMenu}
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <strong>{t.statAge}</strong>
                <span>{t.statAgeSub}</span>
              </div>
              <div className="hero-stat-item">
                <strong>{t.statFood}</strong>
                <span>{t.statFoodSub}</span>
              </div>
              <div className="hero-stat-item">
                <strong>08:00–18:00</strong>
                <span>{t.statHoursSub}</span>
              </div>
            </div>
          </div>

          <div className="hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=85"
              alt="Quyoshcha Kids"
            />
            <div className="hero-float-card">
              <div style={{ fontSize: '1.8rem' }}>⭐</div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.96rem' }}>
                  {t.floatTitle}
                </strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {t.floatSub}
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
            <span className="section-pill">{t.featPill}</span>
            <h2 className="section-title">{t.featTitle}</h2>
            <p className="section-subtitle">{t.featSub}</p>
          </div>

          <div className="grid-3">
            {t.features.map((item) => (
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

      {/* GURUHLAR VA KALKULYATOR */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-pill">{t.calcPill}</span>
            <h2 className="section-title">{t.calcTitle}</h2>
            <p className="section-subtitle">{t.calcSub}</p>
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
                      <h3 style={{ fontSize: '1.12rem', fontWeight: 900 }}>
                        {translateGroupName(grp.name, lang)}
                      </h3>
                      <span className="section-pill" style={{ marginBottom: 0 }}>
                        {translateAgeRange(grp.ageRange, lang)}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--text-muted)',
                        marginBottom: '8px',
                      }}
                    >
                      {t.teacherLabel}: <b>{grp.teacher}</b> • {t.roomLabel}: {grp.room}
                    </p>
                    <strong style={{ color: 'var(--secondary)', fontSize: '1.05rem' }}>
                      {Number(grp.monthlyFee).toLocaleString('uz-UZ')} {t.perMonth}
                    </strong>
                  </div>
                );
              })}
            </div>

            <div className="card-box" style={{ position: 'sticky', top: '94px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 900, marginBottom: '14px' }}>
                {t.calcBoxTitle}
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
                  {t.selectedGroupLabel}
                </span>
                <strong style={{ display: 'block', fontSize: '1.15rem' }}>
                  {translateGroupName(activeGroup.name, lang)} (
                  {translateAgeRange(activeGroup.ageRange, lang)})
                </strong>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  marginBottom: '18px',
                }}
              >
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={hasSiblingDiscount}
                    onChange={(e) => setHasSiblingDiscount(e.target.checked)}
                  />
                  <span>{t.siblingDiscount}</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={hasQuarterDiscount}
                    onChange={(e) => setHasQuarterDiscount(e.target.checked)}
                  />
                  <span>{t.quarterDiscount}</span>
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
                    {t.totalDiscount}: -{discountPercent}% ({t.originalPrice}:{' '}
                    {baseFee.toLocaleString('uz-UZ')} {t.currency})
                  </div>
                )}
                <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--primary)' }}>
                  {finalMonthlyFee.toLocaleString('uz-UZ')} {t.currency}{' '}
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                    {t.perMonthShort}
                  </span>
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {t.calcNote}
                </span>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={handleChooseGroupForLead}
              >
                {t.chooseGroupBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* JAMOA */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-pill">{t.teamPill}</span>
            <h2 className="section-title">{t.teamTitle}</h2>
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
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--primary-dark)',
                    fontWeight: 700,
                    marginBottom: '6px',
                  }}
                >
                  {person.role}
                </p>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  {t.expLabel}: {translateExperience(person.experience, lang)}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '28px' }}>
            <Link to="/teachers" className="btn btn-outline">
              {t.allTeachersBtn} ({staff.length}) →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ VA QABUL FORMASI */}
      <section id="qabul-formasi" className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <span className="section-pill">{t.faqPill}</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>
              {t.faqTitle}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {t.faqs.map((item, idx) => {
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
            <span className="section-pill">{t.formPill}</span>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '8px' }}>
              {t.formTitle}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '18px' }}>
              {t.formSub}
            </p>

            {submitted && <div className="alert alert-success">{t.formSuccess}</div>}

            <form onSubmit={handleLeadSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">{t.parentNameLabel}</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder={t.parentNamePlaceholder}
                    value={leadForm.parentName}
                    onChange={(e) =>
                      setLeadForm((p) => ({ ...p, parentName: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.phoneLabel}</label>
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
                  <label className="form-label">{t.childNameLabel}</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder={t.childNamePlaceholder}
                    value={leadForm.childName}
                    onChange={(e) =>
                      setLeadForm((p) => ({ ...p, childName: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.childAgeLabel}</label>
                  <select
                    className="form-select"
                    value={leadForm.childAge}
                    onChange={(e) =>
                      setLeadForm((p) => ({ ...p, childAge: e.target.value }))
                    }
                  >
                    {t.ageOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">{t.noteLabel}</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={t.notePlaceholder}
                  value={leadForm.message}
                  onChange={(e) => setLeadForm((p) => ({ ...p, message: e.target.value }))}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                {t.submitBtn}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}