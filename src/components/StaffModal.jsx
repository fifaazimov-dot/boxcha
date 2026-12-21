import React, { useState, useEffect, useRef } from 'react';

function compressImage(file, onSuccess, onError) {
  if (!file || !file.type.startsWith('image/')) {
    onError && onError('Faqat rasm faylini tanlang (JPG, PNG, WEBP).');
    return;
  }

  const reader = new FileReader();
  reader.onerror = () => onError && onError('Rasmni o‘qishda xatolik yuz berdi.');
  reader.onload = (event) => {
    const img = new Image();
    img.onerror = () => onError && onError('Bu faylni rasm sifatida ochib bo‘lmadi.');
    img.onload = () => {
      const maxSize = 600;
      let { width, height } = img;
      if (width > height && width > maxSize) {
        height = Math.round((height * maxSize) / width);
        width = maxSize;
      } else if (height >= width && height > maxSize) {
        width = Math.round((width * maxSize) / height);
        height = maxSize;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      onSuccess(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

function AvatarPreview({ src, name, size = 72 }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name || 'Tarbiyachi'}
        onError={() => setFailed(true)}
        className="portrait-img"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: '50%',
          border: '2px solid #fde68a',
          flexShrink: 0,
        }}
      />
    );
  }

  const initial = (name || '').trim().charAt(0).toUpperCase() || '?';

  return (
    <div
      className="avatar-circle"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        fontSize: `${Math.round(size * 0.4)}px`,
      }}
    >
      {initial}
    </div>
  );
}

const EMPTY_FORM = {
  fullName: '',
  age: '',
  role: '',
  experience: '',
  phone: '',
  salary: '',
  photo: '',
  bio: '',
  isPublic: true,
};

export default function StaffModal({
  isOpen,
  mode = 'add',
  person = null,
  onClose,
  onSave,
  onDelete,
}) {
  const isAddMode = mode === 'add' || !person;
  const [isEditing, setIsEditing] = useState(false);
  const [showExtra, setShowExtra] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');
  const [addedMsg, setAddedMsg] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);

  const nameInputRef = useRef(null);
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setAddedMsg('');
    setConfirmDelete(false);

    if (mode === 'add' || !person) {
      setIsEditing(true);
      setShowExtra(false);
      setForm(EMPTY_FORM);
      setTimeout(() => {
        if (nameInputRef.current) nameInputRef.current.focus();
      }, 30);
    } else {
      const editMode = mode === 'edit';
      setIsEditing(editMode);
      setShowExtra(editMode);
      setForm({
        fullName: person.fullName || '',
        age: person.age ?? '',
        role: person.role || '',
        experience: person.experience || '',
        phone: person.phone || '',
        salary: person.salary ?? '',
        photo: person.photo || '',
        bio: person.bio || '',
        isPublic: person.isPublic !== false,
      });
    }
  }, [isOpen, mode, person]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose && onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // person null bo'lganda view rejimiga tushib ketishini bloklaydi
  const showForm = isAddMode || isEditing;

  const ageStr = String(form.age ?? '').trim();
  const ageNum = ageStr === '' ? null : Number(ageStr);
  const ageTooOld = ageNum !== null && !Number.isNaN(ageNum) && ageNum > 35;
  const ageTooYoung = ageNum !== null && !Number.isNaN(ageNum) && ageNum < 18;

  const handlePhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    compressImage(
      file,
      (dataUrl) => {
        setError('');
        setForm((prev) => ({ ...prev, photo: dataUrl }));
      },
      (msg) => setError(msg)
    );
  };

  const saveStaff = (keepOpen = false) => {
    setError('');

    if (!form.fullName.trim()) {
      setError('Tarbiyachi / xodim F.I.Sh. ni kiriting.');
      if (nameInputRef.current) nameInputRef.current.focus();
      return;
    }

    const parsedAge = Number(ageStr);
    if (ageStr === '' || Number.isNaN(parsedAge) || !Number.isInteger(parsedAge)) {
      setError('Yoshini 18 dan 35 gacha butun son qilib kiriting.');
      return;
    }
    if (parsedAge > 35) {
      setError('Xatolik: Tarbiyachi yoshi 35 yoshdan oshmasligi kerak!');
      return;
    }
    if (parsedAge < 18) {
      setError('Xatolik: Tarbiyachi yoshi kamida 18 yosh bo‘lishi kerak!');
      return;
    }

    if (!form.role.trim()) {
      setError('Lavozimini kiriting (masalan: Tarbiyachi).');
      return;
    }

    const cleanPhone = form.phone.trim() === '+998' ? '' : form.phone.trim();

    const payload = {
      id: isAddMode ? `stf-${Date.now()}` : person.id,
      fullName: form.fullName.trim(),
      age: parsedAge,
      role: form.role.trim(),
      specialty: form.role.trim(),
      experience: form.experience.trim(),
      phone: cleanPhone,
      salary: form.salary === '' ? 0 : Math.max(0, Number(form.salary) || 0),
      photo: form.photo.trim(),
      bio: form.bio.trim(),
      isPublic: Boolean(form.isPublic),
      createdAt: isAddMode ? new Date().toISOString().slice(0, 10) : person.createdAt || '',
    };

    onSave && onSave(payload, isAddMode);

    if (keepOpen && isAddMode) {
      setForm({ ...EMPTY_FORM, isPublic: true });
      setAddedMsg(`✓ «${payload.fullName}» qo‘shildi! Keyingisini kiriting.`);
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = setTimeout(() => setAddedMsg(''), 2600);
      setTimeout(() => {
        if (nameInputRef.current) nameInputRef.current.focus();
      }, 20);
      return;
    }

    onClose && onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveStaff(false);
  };

  return (
    <div className="modal-backdrop" onClick={() => onClose && onClose()}>
      <div
        className="modal-box"
        style={{ maxWidth: showForm && !showExtra ? '520px' : '700px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 style={{ fontWeight: 900, fontSize: '1.15rem' }}>
            {isAddMode
              ? '➕ Yangi tarbiyachi qo‘shish'
              : showForm
              ? '✏️ Ma’lumotlarni tahrirlash'
              : '👩‍🏫 Tarbiyachi ma’lumotlari'}
          </h3>
          <button
            type="button"
            className="modal-close"
            onClick={() => onClose && onClose()}
          >
            ✕
          </button>
        </div>

        {showForm ? (
          <form onSubmit={handleSubmit} noValidate>
            <div className="modal-body">
              {addedMsg && <div className="alert alert-success">{addedMsg}</div>}
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">F.I.Sh. *</label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    className="form-input"
                    placeholder="Familiya va ism"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, fullName: e.target.value }));
                      if (error) setError('');
                    }}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yoshi (18 – 35) *</label>
                  <input
                    type="number"
                    min="18"
                    max="35"
                    step="1"
                    className={`form-input ${ageTooOld || ageTooYoung ? 'input-error' : ''}`}
                    placeholder="Masalan: 26"
                    value={form.age}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, age: e.target.value }));
                      if (error) setError('');
                    }}
                  />
                  {ageTooOld && (
                    <span className="field-error">
                      Tarbiyachi yoshi 35 yoshdan oshmasligi kerak!
                    </span>
                  )}
                  {ageTooYoung && (
                    <span className="field-error">
                      Tarbiyachi yoshi kamida 18 yosh bo‘lishi kerak!
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Lavozimi *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: Tarbiyachi"
                    value={form.role}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, role: e.target.value }));
                      if (error) setError('');
                    }}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Telefon (ixtiyoriy)</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+998 90 123 45 67"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                  />
                </div>
              </div>

              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ marginTop: '2px', marginBottom: showExtra ? '14px' : 0 }}
                onClick={() => setShowExtra((prev) => !prev)}
              >
                {showExtra
                  ? '▾ Qo‘shimcha ma’lumotlarni yopish'
                  : '▸ Qo‘shimcha ma’lumotlar (tajriba, maosh, rasm, izoh)'}
              </button>

              {showExtra && (
                <div
                  style={{
                    borderTop: '1px solid #e2e8f0',
                    paddingTop: '14px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      marginBottom: '14px',
                    }}
                  >
                    <AvatarPreview src={form.photo} name={form.fullName} size={62} />
                    <div style={{ flex: 1 }}>
                      <label className="form-label">Rasm yuklash</label>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <input
                          type="file"
                          accept="image/*"
                          className="form-input"
                          onChange={handlePhotoUpload}
                        />
                        {form.photo && (
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setForm((p) => ({ ...p, photo: '' }))}
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Ish tajribasi</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Masalan: 4 yil"
                        value={form.experience}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, experience: e.target.value }))
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Oylik maosh (so‘m)</label>
                      <input
                        type="number"
                        min="0"
                        step="100000"
                        className="form-input"
                        placeholder="0"
                        value={form.salary}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, salary: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Rasm havolasi (URL)</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="https://..."
                      value={form.photo}
                      onChange={(e) => setForm((p) => ({ ...p, photo: e.target.value }))}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Qisqacha ma’lumot</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Izoh..."
                      value={form.bio}
                      onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={form.isPublic}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, isPublic: e.target.checked }))
                        }
                      />
                      <span>Saytning «Tarbiyachilar» sahifasida ko‘rinsin</span>
                    </label>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => (isAddMode ? onClose && onClose() : setIsEditing(false))}
              >
                Bekor qilish
              </button>

              {isAddMode && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => saveStaff(true)}
                >
                  + Saqlash va yana
                </button>
              )}

              <button type="submit" className="btn btn-primary btn-sm">
                {isAddMode ? '✓ Qo‘shish' : '✓ Saqlash'}
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="modal-body">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '18px',
                }}
              >
                <AvatarPreview src={person.photo} name={person.fullName} size={84} />
                <div>
                  <h2 style={{ fontSize: '1.3rem', fontWeight: 900 }}>{person.fullName}</h2>
                  <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                    {person.role}
                    {person.age ? ` • ${person.age} yosh` : ''}
                  </p>
                  <p style={{ color: '#475569', fontSize: '0.82rem', marginTop: '4px' }}>
                    {person.isPublic !== false
                      ? 'Saytda ko‘rinadi'
                      : 'Faqat admin panelda ko‘rinadi'}
                  </p>
                </div>
              </div>

              <div className="detail-grid">
                <div className="detail-item">
                  <span>Lavozimi</span>
                  <strong>{person.role}</strong>
                </div>
                <div className="detail-item">
                  <span>Yoshi</span>
                  <strong>{person.age ? `${person.age} yosh` : '—'}</strong>
                </div>
                <div className="detail-item">
                  <span>Telefon</span>
                  <strong className="phone-cell">{person.phone || '—'}</strong>
                </div>
                <div className="detail-item">
                  <span>Oylik maosh</span>
                  <strong className="nowrap">
                    {Number(person.salary || 0).toLocaleString('uz-UZ')} so‘m
                  </strong>
                </div>
                {person.experience && (
                  <div className="detail-item">
                    <span>Tajribasi</span>
                    <strong>{person.experience}</strong>
                  </div>
                )}
              </div>

              {person.bio && (
                <div className="detail-item" style={{ marginBottom: '14px' }}>
                  <span>Qisqacha ma’lumot</span>
                  <strong>{person.bio}</strong>
                </div>
              )}

              {confirmDelete && (
                <div className="alert alert-warning" style={{ marginTop: '14px', marginBottom: 0 }}>
                  Bu tarbiyachi/xodimni o‘chirmoqchimisiz? Tasdiqlang.
                </div>
              )}
            </div>

            <div className="modal-footer">
              {onDelete && !confirmDelete && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  style={{ marginRight: 'auto' }}
                  onClick={() => setConfirmDelete(true)}
                >
                  🗑 O‘chirish
                </button>
              )}

              {onDelete && confirmDelete ? (
                <>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setConfirmDelete(false)}
                  >
                    Bekor qilish
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      onDelete(person.id);
                      onClose && onClose();
                    }}
                  >
                    Ha, o‘chirish
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setIsEditing(true);
                      setShowExtra(true);
                    }}
                  >
                    ✏️ Tahrirlash
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onClose && onClose()}
                  >
                    Yopish
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}