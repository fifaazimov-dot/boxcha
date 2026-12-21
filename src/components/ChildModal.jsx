import React, { useState, useEffect } from 'react';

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
      const maxSize = 500;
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

function AvatarPreview({ src, name, size = 76 }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name || 'Bola'}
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

  return (
    <div
      className="avatar-circle"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        fontSize: `${Math.round(size * 0.4)}px`,
      }}
    >
      {(name || '?').trim().charAt(0).toUpperCase()}
    </div>
  );
}

export default function ChildModal({
  isOpen,
  mode = 'view',
  child = null,
  groups = [],
  payments = [],
  onClose,
  onSave,
  onDelete,
  onToggleAttendance,
}) {
  const [isEditing, setIsEditing] = useState(mode === 'add' || mode === 'edit');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    fullName: '',
    age: '',
    birthDate: '',
    groupId: '',
    groupName: '',
    parentName: '',
    parentPhone: '+998 ',
    monthlyFee: '',
    paidAmount: '',
    photo: '',
    notes: '',
  });

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setConfirmDelete(false);

    if (mode === 'add' || !child) {
      setIsEditing(true);
      setForm({
        fullName: '',
        age: '',
        birthDate: '',
        groupId: '',
        groupName: '',
        parentName: '',
        parentPhone: '+998 ',
        monthlyFee: '',
        paidAmount: '',
        photo: '',
        notes: '',
      });
    } else {
      setIsEditing(mode === 'edit');
      setForm({
        fullName: child.fullName || '',
        age: child.age ?? '',
        birthDate: child.birthDate || '',
        groupId: child.groupId || '',
        groupName: child.groupName || '',
        parentName: child.parentName || '',
        parentPhone: child.parentPhone || '+998 ',
        monthlyFee: child.monthlyFee ?? '',
        paidAmount: child.paidAmount ?? '',
        photo: child.photo || '',
        notes: child.notes || '',
      });
    }
  }, [isOpen, mode, child]);

  if (!isOpen) return null;

  const isAddMode = mode === 'add' || !child;
  const ageNum = form.age === '' ? null : Number(form.age);
  const ageTooOld = ageNum !== null && !Number.isNaN(ageNum) && ageNum > 7;
  const ageInvalidLow = ageNum !== null && !Number.isNaN(ageNum) && ageNum < 1;

  const handleGroupChange = (e) => {
    const selectedId = e.target.value;
    const found = groups.find((g) => g.id === selectedId);
    setForm((prev) => ({
      ...prev,
      groupId: selectedId,
      groupName: found ? found.name : '',
      monthlyFee: found && found.monthlyFee !== undefined ? String(found.monthlyFee) : prev.monthlyFee,
    }));
  };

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.fullName.trim()) {
      setError('Bolaning F.I.Sh. ni kiriting.');
      return;
    }

    const parsedAge = Number(form.age);
    if (form.age === '' || Number.isNaN(parsedAge) || !Number.isInteger(parsedAge)) {
      setError('Bolaning yoshini butun son qilib kiriting (1 – 7 yosh).');
      return;
    }
    if (parsedAge > 7) {
      setError('Xatolik: Bola yoshi 7 yoshdan oshmasligi kerak!');
      return;
    }
    if (parsedAge < 1) {
      setError('Xatolik: Bola yoshi kamida 1 yosh bo‘lishi kerak!');
      return;
    }

    if (!form.parentName.trim()) {
      setError('Ota-onaning ismini kiriting.');
      return;
    }

    const phoneDigits = form.parentPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setError('Telefon raqamini to‘liq kiriting.');
      return;
    }

    const fee = Math.max(0, Number(form.monthlyFee) || 0);
    const paid = Math.max(0, Number(form.paidAmount) || 0);
    const debt = Math.max(0, fee - paid);

    const payload = {
      id: isAddMode ? `ch-${Date.now()}` : child.id,
      fullName: form.fullName.trim(),
      age: parsedAge,
      birthDate: form.birthDate.trim(),
      groupId: form.groupId,
      groupName: form.groupName.trim() || 'Biriktirilmagan',
      parentName: form.parentName.trim(),
      parentPhone: form.parentPhone.trim(),
      monthlyFee: fee,
      paidAmount: paid,
      debt,
      photo: form.photo.trim(),
      notes: form.notes.trim(),
      attendanceToday: isAddMode ? 'present' : child.attendanceToday || 'present',
      createdAt: isAddMode ? new Date().toISOString().slice(0, 10) : child.createdAt || '',
    };

    onSave && onSave(payload, isAddMode);
    onClose();
  };

  const childPayments = !isAddMode
    ? payments.filter((p) => p.childId === child.id)
    : [];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ fontWeight: 900, fontSize: '1.16rem' }}>
            {isAddMode
              ? '➕ Yangi bola qo‘shish'
              : isEditing
              ? '✏️ Bola ma’lumotlarini tahrirlash'
              : '👶 Bola ma’lumotlari'}
          </h3>
          <button type="button" className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {isEditing ? (
          <form onSubmit={handleSubmit} noValidate>
            <div className="modal-body">
              {error && <div className="alert alert-danger">{error}</div>}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '16px',
                }}
              >
                <AvatarPreview src={form.photo} name={form.fullName} size={74} />
                <div style={{ flex: 1 }}>
                  <label className="form-label">Rasm yuklash (ixtiyoriy)</label>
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
                        O‘chirish
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Bola F.I.Sh. *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Familiya va ism"
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yoshi (maks. 7 yosh) *</label>
                  <input
                    type="number"
                    min="1"
                    max="7"
                    step="1"
                    className={`form-input ${ageTooOld || ageInvalidLow ? 'input-error' : ''}`}
                    placeholder="1 – 7"
                    value={form.age}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, age: e.target.value }));
                      if (error) setError('');
                    }}
                  />
                  {ageTooOld && (
                    <span className="field-error">
                      Bola yoshi 7 yoshdan oshmasligi kerak!
                    </span>
                  )}
                  {ageInvalidLow && (
                    <span className="field-error">
                      Bola yoshi kamida 1 yosh bo‘lishi kerak!
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Guruh</label>
                  {groups.length > 0 ? (
                    <select
                      className="form-select"
                      value={form.groupId}
                      onChange={handleGroupChange}
                    >
                      <option value="">Tanlanmagan</option>
                      {groups.map((grp) => (
                        <option key={grp.id} value={grp.id}>
                          {grp.name} ({grp.ageRange})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Guruh nomi (ixtiyoriy)"
                      value={form.groupName}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, groupName: e.target.value }))
                      }
                    />
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Tug‘ilgan sanasi</label>
                  <input
                    type="date"
                    className="form-input"
                    value={form.birthDate}
                    onChange={(e) => setForm((p) => ({ ...p, birthDate: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Ota-ona ismi *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="F.I.Sh."
                    value={form.parentName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, parentName: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Telefon raqami *</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+998 90 123 45 67"
                    value={form.parentPhone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, parentPhone: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Oylik to‘lov (so‘m)</label>
                  <input
                    type="number"
                    min="0"
                    step="50000"
                    className="form-input"
                    placeholder="0"
                    value={form.monthlyFee}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, monthlyFee: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    {isAddMode ? 'Boshlang‘ich to‘lov (so‘m)' : 'To‘langan summa (so‘m)'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="50000"
                    className="form-input"
                    placeholder="0"
                    value={form.paidAmount}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, paidAmount: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Rasm havolasi (URL, ixtiyoriy)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="https://..."
                  value={form.photo}
                  onChange={(e) => setForm((p) => ({ ...p, photo: e.target.value }))}
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Izoh (ixtiyoriy)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Allergiya yoki eslatma..."
                  value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => (isAddMode ? onClose() : setIsEditing(false))}
              >
                Bekor qilish
              </button>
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
                <AvatarPreview src={child.photo} name={child.fullName} size={84} />
                <div>
                  <h2 style={{ fontSize: '1.3rem', fontWeight: 900 }}>{child.fullName}</h2>
                  <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                    {child.age} yosh • {child.groupName || 'Biriktirilmagan'}
                  </p>
                  <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className={`att-btn ${
                        child.attendanceToday === 'present' ? 'present-active' : ''
                      }`}
                      onClick={() =>
                        onToggleAttendance && onToggleAttendance(child.id, 'present')
                      }
                    >
                      ✓ Keldi
                    </button>
                    <button
                      type="button"
                      className={`att-btn ${
                        child.attendanceToday === 'absent' ? 'absent-active' : ''
                      }`}
                      onClick={() =>
                        onToggleAttendance && onToggleAttendance(child.id, 'absent')
                      }
                    >
                      ✕ Kelmadi
                    </button>
                  </div>
                </div>
              </div>

              <div className="detail-grid">
                <div className="detail-item">
                  <span>Ota-ona</span>
                  <strong>{child.parentName}</strong>
                </div>
                <div className="detail-item">
                  <span>Telefon</span>
                  <strong className="phone-cell">{child.parentPhone}</strong>
                </div>
                <div className="detail-item">
                  <span>Oylik to‘lov</span>
                  <strong className="nowrap">
                    {Number(child.monthlyFee || 0).toLocaleString('uz-UZ')} so‘m
                  </strong>
                </div>
                <div className="detail-item">
                  <span>Qarzdorlik</span>
                  <strong
                    className="nowrap"
                    style={{ color: Number(child.debt || 0) > 0 ? '#dc2626' : '#059669' }}
                  >
                    {Number(child.debt || 0) > 0
                      ? `${Number(child.debt).toLocaleString('uz-UZ')} so‘m`
                      : 'Qarzi yo‘q'}
                  </strong>
                </div>
                {child.birthDate && (
                  <div className="detail-item">
                    <span>Tug‘ilgan sana</span>
                    <strong className="nowrap">{child.birthDate}</strong>
                  </div>
                )}
                <div className="detail-item">
                  <span>To‘langan summa</span>
                  <strong className="nowrap" style={{ color: '#059669' }}>
                    {Number(child.paidAmount || 0).toLocaleString('uz-UZ')} so‘m
                  </strong>
                </div>
              </div>

              {child.notes && (
                <div className="detail-item" style={{ marginBottom: '14px' }}>
                  <span>Izoh</span>
                  <strong>{child.notes}</strong>
                </div>
              )}

              {childPayments.length > 0 && (
                <div style={{ marginTop: '14px' }}>
                  <h4 style={{ fontWeight: 800, marginBottom: '8px', fontSize: '0.92rem' }}>
                    To‘lovlar tarixi ({childPayments.length})
                  </h4>
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Sana</th>
                          <th>Summa</th>
                          <th>Usul</th>
                        </tr>
                      </thead>
                      <tbody>
                        {childPayments.map((pay) => (
                          <tr key={pay.id}>
                            <td className="nowrap">{pay.date}</td>
                            <td className="nowrap" style={{ color: '#059669', fontWeight: 800 }}>
                              +{Number(pay.amount).toLocaleString('uz-UZ')} so‘m
                            </td>
                            <td>{pay.method}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {confirmDelete && (
                <div className="alert alert-warning" style={{ marginTop: '16px', marginBottom: 0 }}>
                  Bu bolani o‘chirsangiz, unga tegishli barcha to‘lovlar, davomat va guruhdagi
                  yozuvlari ham o‘chiriladi. Tasdiqlaysizmi?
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
                      onDelete(child.id);
                      onClose();
                    }}
                  >
                    Ha, butunlay o‘chirish
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setIsEditing(true)}
                  >
                    ✏️ Tahrirlash
                  </button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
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