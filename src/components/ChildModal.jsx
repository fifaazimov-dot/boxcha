import React, { useState, useEffect } from 'react';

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
  const [currentMode, setCurrentMode] = useState(mode);
  const [formData, setFormData] = useState({
    fullName: '',
    birthDate: '2022-01-15',
    age: 4,
    groupId: '',
    groupName: '',
    parentName: '',
    parentPhone: '+998 ',
    address: '',
    medicalNotes: 'Sog‘lom',
    allergies: 'Yo‘q',
    monthlyFee: 1800000,
    paidAmount: 0,
    attendanceToday: 'present',
    joinDate: new Date().toISOString().slice(0, 10),
    photo: '',
  });

  useEffect(() => {
    setCurrentMode(mode);
    if ((mode === 'edit' || mode === 'view') && child) {
      setFormData({
        ...child,
      });
    } else if (mode === 'add') {
      const defaultGroup = groups[0] || {
        id: 'grp-1',
        name: 'Kichkintoy',
        monthlyFee: 1700000,
      };
      setFormData({
        fullName: '',
        birthDate: '2022-05-10',
        age: 4,
        groupId: defaultGroup.id,
        groupName: defaultGroup.name,
        parentName: '',
        parentPhone: '+998 ',
        address: '',
        medicalNotes: 'Sog‘lom',
        allergies: 'Yo‘q',
        monthlyFee: defaultGroup.monthlyFee || 1800000,
        paidAmount: 0,
        attendanceToday: 'present',
        joinDate: new Date().toISOString().slice(0, 10),
        photo: 'https://images.pexels.com/photos/3913426/pexels-photo-3913426.jpeg?auto=compress&cs=tinysrgb&w=600',
      });
    }
  }, [mode, child, groups, isOpen]);

  if (!isOpen) return null;

  const handleGroupChange = (e) => {
    const selectedId = e.target.value;
    const foundGroup = groups.find((g) => g.id === selectedId);
    setFormData((prev) => ({
      ...prev,
      groupId: selectedId,
      groupName: foundGroup ? foundGroup.name : prev.groupName,
      monthlyFee: foundGroup ? foundGroup.monthlyFee : prev.monthlyFee,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'age' || name === 'monthlyFee' || name === 'paidAmount'
          ? Number(value)
          : value,
    }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, photo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.parentName.trim()) return;

    const fee = Number(formData.monthlyFee) || 0;
    const paid = Number(formData.paidAmount) || 0;
    const debt = Math.max(0, fee - paid);

    const payload = {
      ...formData,
      id: currentMode === 'edit' && child ? child.id : `ch-${Date.now()}`,
      monthlyFee: fee,
      paidAmount: paid,
      debt,
    };

    onSave(payload, currentMode === 'add');
    onClose();
  };

  const childPayments = child
    ? payments.filter((p) => p.childId === child.id)
    : [];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>
            {currentMode === 'add' && '➕ Yangi tarbiyalanuvchi qo‘shish'}
            {currentMode === 'edit' && '✏️ Bola ma’lumotlarini tahrirlash'}
            {currentMode === 'view' && `👶 ${child?.fullName || 'Bola ma’lumoti'}`}
          </h3>
          <button type="button" className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {currentMode === 'view' && child ? (
          <>
            <div className="modal-body">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '14px',
                  padding: '16px',
                  background: '#fffbeb',
                  borderRadius: '16px',
                  border: '1px solid #fde68a',
                  marginBottom: '18px',
                }}
              >
                <div className="avatar-cell" style={{ gap: '14px' }}>
                  {child.photo ? (
                    <img
                      src={child.photo}
                      alt={child.fullName}
                      style={{
                        width: '74px',
                        height: '74px',
                        borderRadius: '16px',
                        objectFit: 'cover',
                        border: '3px solid #ffffff',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      }}
                    />
                  ) : (
                    <div
                      className="avatar-circle"
                      style={{ width: '64px', height: '64px', fontSize: '1.4rem' }}
                    >
                      {child.fullName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <strong style={{ fontSize: '1.18rem', display: 'block' }}>
                      {child.fullName}
                    </strong>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      Guruh: <b>{child.groupName}</b> • {child.age} yosh
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  {child.debt > 0 ? (
                    <span className="badge badge-danger">
                      Qarzdor: {child.debt.toLocaleString('uz-UZ')} so‘m
                    </span>
                  ) : (
                    <span className="badge badge-success">To‘lov to‘liq ✓</span>
                  )}
                </div>
              </div>

              <div className="detail-grid">
                <div className="detail-item">
                  <span>Tug‘ilgan sanasi</span>
                  <strong>{child.birthDate}</strong>
                </div>
                <div className="detail-item">
                  <span>Bog‘chaga qabul sanasi</span>
                  <strong>{child.joinDate || '2026-09-01'}</strong>
                </div>
                <div className="detail-item">
                  <span>Ota-ona F.I.Sh.</span>
                  <strong>{child.parentName}</strong>
                </div>
                <div className="detail-item">
                  <span>Telefon raqami</span>
                  <strong>{child.parentPhone}</strong>
                </div>
                <div className="detail-item">
                  <span>Oylik to‘lov summasi</span>
                  <strong>{Number(child.monthlyFee).toLocaleString('uz-UZ')} so‘m</strong>
                </div>
                <div className="detail-item">
                  <span>To‘langan summa</span>
                  <strong style={{ color: 'var(--success)' }}>
                    {Number(child.paidAmount).toLocaleString('uz-UZ')} so‘m
                  </strong>
                </div>
                <div className="detail-item">
                  <span>Tibbiy holati</span>
                  <strong>{child.medicalNotes || 'Sog‘lom'}</strong>
                </div>
                <div className="detail-item">
                  <span>Allergiya ma’lumoti</span>
                  <strong>{child.allergies || 'Yo‘q'}</strong>
                </div>
              </div>

              <div className="detail-item" style={{ marginBottom: '18px' }}>
                <span>Yashash manzili</span>
                <strong>{child.address || 'Ko‘rsatilmagan'}</strong>
              </div>

              {onToggleAttendance && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    background: '#f8fafc',
                    borderRadius: '10px',
                    border: '1px solid var(--border)',
                    marginBottom: '18px',
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                    Bugungi davomat holati:
                  </span>
                  <div className="att-toggle">
                    <button
                      type="button"
                      className={`att-btn ${
                        child.attendanceToday === 'present' ? 'present-active' : ''
                      }`}
                      onClick={() => onToggleAttendance(child.id, 'present')}
                    >
                      ✓ Keldi
                    </button>
                    <button
                      type="button"
                      className={`att-btn ${
                        child.attendanceToday === 'absent' ? 'absent-active' : ''
                      }`}
                      onClick={() => onToggleAttendance(child.id, 'absent')}
                    >
                      ✕ Kelmadi
                    </button>
                  </div>
                </div>
              )}

              <div>
                <h4 style={{ fontSize: '0.95rem', marginBottom: '10px' }}>
                  💳 To‘lovlar tarixi ({childPayments.length} ta)
                </h4>
                {childPayments.length === 0 ? (
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    Hozircha alohida to‘lov qaydnomasi mavjud emas.
                  </p>
                ) : (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Sana</th>
                          <th>Oy</th>
                          <th>Summa</th>
                          <th>Usul</th>
                        </tr>
                      </thead>
                      <tbody>
                        {childPayments.map((pay) => (
                          <tr key={pay.id}>
                            <td>{pay.date}</td>
                            <td>{pay.month}</td>
                            <td>
                              <b>{Number(pay.amount).toLocaleString('uz-UZ')} so‘m</b>
                            </td>
                            <td>
                              <span className="badge badge-info">{pay.method}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              {onDelete && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    onDelete(child.id);
                    onClose();
                  }}
                >
                  🗑 O‘chirish
                </button>
              )}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setCurrentMode('edit')}
              >
                ✏️ Tahrirlash
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>
                Yopish
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Bolaning F.I.Sh. *</label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-input"
                    placeholder="Masalan: Sardorbek Aliyev"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Guruhni tanlang *</label>
                  <select
                    name="groupId"
                    className="form-select"
                    value={formData.groupId}
                    onChange={handleGroupChange}
                    required
                  >
                    {groups.map((grp) => (
                      <option key={grp.id} value={grp.id}>
                        {grp.name} ({grp.ageRange})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Tug‘ilgan sanasi</label>
                  <input
                    type="date"
                    name="birthDate"
                    className="form-input"
                    value={formData.birthDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yoshi</label>
                  <input
                    type="number"
                    name="age"
                    min="1"
                    max="7"
                    className="form-input"
                    value={formData.age}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Ota-ona F.I.Sh. *</label>
                  <input
                    type="text"
                    name="parentName"
                    className="form-input"
                    placeholder="Masalan: Dilshod Aliyev"
                    value={formData.parentName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Telefon raqami *</label>
                  <input
                    type="text"
                    name="parentPhone"
                    className="form-input"
                    placeholder="+998 90 123 45 67"
                    value={formData.parentPhone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Oylik to‘lov (so‘m)</label>
                  <input
                    type="number"
                    name="monthlyFee"
                    step="50000"
                    className="form-input"
                    value={formData.monthlyFee}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Boshlang‘ich to‘langan (so‘m)</label>
                  <input
                    type="number"
                    name="paidAmount"
                    step="50000"
                    className="form-input"
                    value={formData.paidAmount}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Bolaning rasmi (URL)</label>
                  <input
                    type="text"
                    name="photo"
                    className="form-input"
                    placeholder="https://..."
                    value={formData.photo || ''}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yoki kompyuterdan rasm yuklash</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-input"
                    onChange={handlePhotoUpload}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Tibbiy eslatma</label>
                  <input
                    type="text"
                    name="medicalNotes"
                    className="form-input"
                    value={formData.medicalNotes}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Allergiya</label>
                  <input
                    type="text"
                    name="allergies"
                    className="form-input"
                    value={formData.allergies}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Yashash manzili</label>
                <input
                  type="text"
                  name="address"
                  className="form-input"
                  placeholder="Tuman, ko‘cha, uy raqami"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Bekor qilish
              </button>
              <button type="submit" className="btn btn-primary">
                {currentMode === 'add' ? '✓ O‘quvchini qo‘shish' : '✓ Saqlash'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}