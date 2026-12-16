import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

function StaffAvatar({ person }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (person.photo && !imgFailed) {
    return (
      <img
        src={person.photo}
        alt={person.fullName}
        onError={() => setImgFailed(true)}
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '2px solid #fde68a',
          flexShrink: 0,
        }}
      />
    );
  }

  return <div className="avatar-circle">{person.fullName.charAt(0)}</div>;
}

export default function AdminOperations({
  warehouse = [],
  onAddWarehouseItem,
  onUpdateWarehouseQty,
  onDeleteWarehouseItem,
  menu = [],
  onUpdateMenuDay,
  activities = [],
  onAddActivity,
  onDeleteActivity,
  staff = [],
  onAddStaff,
  onDeleteStaff,
  leads = [],
  onUpdateLeadStatus,
  onDeleteLead,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'warehouse';

  const setTab = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  const [whForm, setWhForm] = useState({
    name: '',
    category: 'Oziq-ovqat',
    quantity: 10,
    unit: 'kg',
    minLimit: 5,
  });

  const [editingDayId, setEditingDayId] = useState(null);
  const [menuDraft, setMenuDraft] = useState({
    breakfast: '',
    snack1: '',
    lunch: '',
    snack2: '',
  });

  const [actForm, setActForm] = useState({
    day: 'Dushanba',
    time: '10:00 - 10:45',
    subject: '',
    teacher: '',
    room: '1-xona',
  });

  const [staffForm, setStaffForm] = useState({
    fullName: '',
    role: '',
    specialty: '',
    experience: '3 yil',
    phone: '+998 ',
    salary: 4000000,
    photo: '',
    bio: '',
    isPublic: true,
  });

  const [savedAlert, setSavedAlert] = useState('');

  const showNotice = (text) => {
    setSavedAlert(text);
    setTimeout(() => setSavedAlert(''), 3000);
  };

  const handleCreateWarehouse = (e) => {
    e.preventDefault();
    if (!whForm.name.trim()) return;
    onAddWarehouseItem &&
      onAddWarehouseItem({
        id: `wh-${Date.now()}`,
        name: whForm.name.trim(),
        category: whForm.category,
        quantity: Number(whForm.quantity) || 0,
        unit: whForm.unit,
        minLimit: Number(whForm.minLimit) || 5,
        lastUpdated: new Date().toISOString().slice(0, 10),
      });
    setWhForm({
      name: '',
      category: 'Oziq-ovqat',
      quantity: 10,
      unit: 'kg',
      minLimit: 5,
    });
    showNotice('✓ Mahsulot omborga qo‘shildi!');
  };

  const startEditMenu = (dayItem) => {
    setEditingDayId(dayItem.id);
    setMenuDraft({
      breakfast: dayItem.breakfast,
      snack1: dayItem.snack1,
      lunch: dayItem.lunch,
      snack2: dayItem.snack2,
    });
  };

  const saveEditMenu = (dayId) => {
    onUpdateMenuDay && onUpdateMenuDay(dayId, menuDraft);
    setEditingDayId(null);
    showNotice('✓ Kunlik taomnoma yangilandi!');
  };

  const handleCreateActivity = (e) => {
    e.preventDefault();
    if (!actForm.subject.trim() || !actForm.teacher.trim()) return;
    onAddActivity &&
      onAddActivity({
        id: `act-${Date.now()}`,
        day: actForm.day,
        time: actForm.time.trim(),
        subject: actForm.subject.trim(),
        teacher: actForm.teacher.trim(),
        room: actForm.room.trim() || 'Asosiy zal',
      });
    setActForm({
      day: 'Dushanba',
      time: '10:00 - 10:45',
      subject: '',
      teacher: '',
      room: '1-xona',
    });
    showNotice('✓ Yangi mashg‘ulot jadvalga qo‘shildi!');
  };

  const handleStaffPhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setStaffForm((prev) => ({ ...prev, photo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!staffForm.fullName.trim() || !staffForm.role.trim()) return;
    onAddStaff &&
      onAddStaff({
        id: `stf-${Date.now()}`,
        fullName: staffForm.fullName.trim(),
        role: staffForm.role.trim(),
        specialty: staffForm.specialty.trim() || 'Pedagog',
        experience: staffForm.experience.trim() || '3 yil',
        phone: staffForm.phone.trim(),
        salary: Number(staffForm.salary) || 0,
        photo:
          staffForm.photo.trim() ||
          'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85',
        bio: staffForm.bio.trim() || '«Quyoshcha Kids» jamoasi mutaxassisi.',
        isPublic: Boolean(staffForm.isPublic),
      });
    setStaffForm({
      fullName: '',
      role: '',
      specialty: '',
      experience: '3 yil',
      phone: '+998 ',
      salary: 4000000,
      photo: '',
      bio: '',
      isPublic: true,
    });
    showNotice('✓ Yangi xodim qo‘shildi!');
  };

  const newLeadsCount = leads.filter((l) => l.status === 'Yangi').length;

  return (
    <div>
      <div className="panel-header">
        <div>
          <h1 style={{ fontSize: '1.55rem', fontWeight: 900 }}>
            {activeTab === 'warehouse' && '📦 Sklad (Omborxona) boshqaruvi'}
            {activeTab === 'menu' && '🍲 Haftalik menyu (Taomnoma)'}
            {activeTab === 'activities' && '🎨 Mashg‘ulotlar jadvali'}
            {activeTab === 'staff' && '👩‍🏫 Xodimlar va tarbiyachilar'}
            {activeTab === 'telegram' && '✈️ Telegram bot va kelgan arizalar'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Bog‘chaning kundalik xo‘jalik, oshxona, dars jadvali va xodimlar nazorati
          </p>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'warehouse' ? 'active' : ''}`}
          onClick={() => setTab('warehouse')}
        >
          📦 Sklad ({warehouse.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'menu' ? 'active' : ''}`}
          onClick={() => setTab('menu')}
        >
          🍲 Menyu
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'activities' ? 'active' : ''}`}
          onClick={() => setTab('activities')}
        >
          🎨 Mashg‘ulotlar ({activities.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'staff' ? 'active' : ''}`}
          onClick={() => setTab('staff')}
        >
          👩‍🏫 Ishchilar ({staff.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'telegram' ? 'active' : ''}`}
          onClick={() => setTab('telegram')}
        >
          ✈️ Telegram bot ({newLeadsCount})
        </button>
      </div>

      {savedAlert && <div className="alert alert-success">{savedAlert}</div>}

      {activeTab === 'warehouse' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="panel-card">
            <h3 className="panel-title" style={{ marginBottom: '14px' }}>
              ➕ Omborga mahsulot qo‘shish
            </h3>
            <form onSubmit={handleCreateWarehouse}>
              <div className="form-group">
                <label className="form-label">Mahsulot nomi *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Masalan: Sariyog‘"
                  value={whForm.name}
                  onChange={(e) => setWhForm((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Bo‘lim</label>
                  <select
                    className="form-select"
                    value={whForm.category}
                    onChange={(e) =>
                      setWhForm((p) => ({ ...p, category: e.target.value }))
                    }
                  >
                    <option value="Oziq-ovqat">Oziq-ovqat</option>
                    <option value="Sut mahsulotlari">Sut mahsulotlari</option>
                    <option value="Don mahsulotlari">Don mahsulotlari</option>
                    <option value="Mevalar">Mevalar</option>
                    <option value="Gigiyena">Gigiyena</option>
                    <option value="O‘quv qurollari">O‘quv qurollari</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">O‘lchov birligi</label>
                  <select
                    className="form-select"
                    value={whForm.unit}
                    onChange={(e) => setWhForm((p) => ({ ...p, unit: e.target.value }))}
                  >
                    <option value="kg">kg</option>
                    <option value="litr">litr</option>
                    <option value="dona">dona</option>
                    <option value="to‘plam">to‘plam</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Miqdori</label>
                  <input
                    type="number"
                    min="0"
                    className="form-input"
                    value={whForm.quantity}
                    onChange={(e) =>
                      setWhForm((p) => ({ ...p, quantity: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Minimal ogohlantirish chegarasi</label>
                  <input
                    type="number"
                    min="1"
                    className="form-input"
                    value={whForm.minLimit}
                    onChange={(e) =>
                      setWhForm((p) => ({ ...p, minLimit: e.target.value }))
                    }
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                ✓ Omborga saqlash
              </button>
            </form>
          </div>

          <div className="panel-card">
            <h3 className="panel-title" style={{ marginBottom: '14px' }}>
              📦 Ombor qoldig‘i
            </h3>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Mahsulot</th>
                    <th>Qoldiq</th>
                    <th>Holati</th>
                    <th>Boshqarish</th>
                  </tr>
                </thead>
                <tbody>
                  {warehouse.map((item) => {
                    const isLow = Number(item.quantity) <= Number(item.minLimit);
                    return (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.name}</strong>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {item.category} • {item.lastUpdated}
                          </div>
                        </td>
                        <td className="nowrap">
                          <strong>
                            {item.quantity} {item.unit}
                          </strong>
                        </td>
                        <td>
                          {isLow ? (
                            <span className="badge badge-danger">Kam qoldi</span>
                          ) : (
                            <span className="badge badge-success">Yetarli</span>
                          )}
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() =>
                                onUpdateWarehouseQty && onUpdateWarehouseQty(item.id, -1)
                              }
                            >
                              -1
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() =>
                                onUpdateWarehouseQty && onUpdateWarehouseQty(item.id, 1)
                              }
                            >
                              +1
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                onDeleteWarehouseItem && onDeleteWarehouseItem(item.id)
                              }
                            >
                              🗑
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'menu' && (
        <div className="panel-card">
          <h3 className="panel-title" style={{ marginBottom: '14px' }}>
            🍲 Haftalik 4 mahallik bolalar taomnomasi
          </h3>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Kun</th>
                  <th>Nonushta</th>
                  <th>2-nonushta</th>
                  <th>Tushlik</th>
                  <th>Tolma choy</th>
                  <th>Amal</th>
                </tr>
              </thead>
              <tbody>
                {menu.map((dayItem) => {
                  const isEditing = editingDayId === dayItem.id;
                  return (
                    <tr key={dayItem.id}>
                      <td>
                        <strong>{dayItem.day}</strong>
                      </td>
                      <td>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-input"
                            value={menuDraft.breakfast}
                            onChange={(e) =>
                              setMenuDraft((p) => ({ ...p, breakfast: e.target.value }))
                            }
                          />
                        ) : (
                          dayItem.breakfast
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-input"
                            value={menuDraft.snack1}
                            onChange={(e) =>
                              setMenuDraft((p) => ({ ...p, snack1: e.target.value }))
                            }
                          />
                        ) : (
                          dayItem.snack1
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-input"
                            value={menuDraft.lunch}
                            onChange={(e) =>
                              setMenuDraft((p) => ({ ...p, lunch: e.target.value }))
                            }
                          />
                        ) : (
                          dayItem.lunch
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-input"
                            value={menuDraft.snack2}
                            onChange={(e) =>
                              setMenuDraft((p) => ({ ...p, snack2: e.target.value }))
                            }
                          />
                        ) : (
                          dayItem.snack2
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <button
                            type="button"
                            className="btn btn-success btn-sm"
                            onClick={() => saveEditMenu(dayItem.id)}
                          >
                            ✓ Saqlash
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => startEditMenu(dayItem)}
                          >
                            ✏️ Tahrirlash
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'activities' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="panel-card">
            <h3 className="panel-title" style={{ marginBottom: '14px' }}>
              ➕ Yangi mashg‘ulot qo‘shish
            </h3>
            <form onSubmit={handleCreateActivity}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Hafta kuni</label>
                  <select
                    className="form-select"
                    value={actForm.day}
                    onChange={(e) => setActForm((p) => ({ ...p, day: e.target.value }))}
                  >
                    <option value="Dushanba">Dushanba</option>
                    <option value="Seshanba">Seshanba</option>
                    <option value="Chorshanba">Chorshanba</option>
                    <option value="Payshanba">Payshanba</option>
                    <option value="Juma">Juma</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Vaqti</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="09:30 - 10:15"
                    value={actForm.time}
                    onChange={(e) => setActForm((p) => ({ ...p, time: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Mashg‘ulot nomi *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Masalan: Ingliz tili (o‘yin shaklida)"
                  value={actForm.subject}
                  onChange={(e) => setActForm((p) => ({ ...p, subject: e.target.value }))}
                  required
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">O‘qituvchi / Tarbiyachi *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="O‘qituvchi F.I.Sh."
                    value={actForm.teacher}
                    onChange={(e) =>
                      setActForm((p) => ({ ...p, teacher: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Xona</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="3-xona"
                    value={actForm.room}
                    onChange={(e) => setActForm((p) => ({ ...p, room: e.target.value }))}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                ✓ Jadvalga qo‘shish
              </button>
            </form>
          </div>

          <div className="panel-card">
            <h3 className="panel-title" style={{ marginBottom: '14px' }}>
              🎨 Mashg‘ulotlar jadvali
            </h3>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Kun va vaqt</th>
                    <th>Mashg‘ulot</th>
                    <th>O‘qituvchi</th>
                    <th>Xona</th>
                    <th>Amal</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map((act) => (
                    <tr key={act.id}>
                      <td className="nowrap">
                        <strong>{act.day}</strong>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {act.time}
                        </div>
                      </td>
                      <td>
                        <strong>{act.subject}</strong>
                      </td>
                      <td>{act.teacher}</td>
                      <td className="nowrap">{act.room}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => onDeleteActivity && onDeleteActivity(act.id)}
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'staff' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="panel-card">
            <h3 className="panel-title" style={{ marginBottom: '14px' }}>
              ➕ Yangi xodim / tarbiyachi qo‘shish
            </h3>
            <form onSubmit={handleAddEmployee}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">F.I.Sh. *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: Kamola Yusupova"
                    value={staffForm.fullName}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, fullName: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Lavozimi *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: Katta tarbiyachi"
                    value={staffForm.role}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, role: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Mutaxassisligi</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Maktabgacha ta’lim"
                    value={staffForm.specialty}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, specialty: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Ish tajribasi</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="5 yil"
                    value={staffForm.experience}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, experience: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Telefon raqami</label>
                  <input
                    type="text"
                    className="form-input"
                    value={staffForm.phone}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, phone: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Oylik maosh (so‘m)</label>
                  <input
                    type="number"
                    step="100000"
                    className="form-input"
                    value={staffForm.salary}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, salary: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Rasm havolasi (URL)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="https://..."
                    value={staffForm.photo}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, photo: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yoki kompyuterdan rasm yuklang</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-input"
                    onChange={handleStaffPhotoUpload}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Qisqacha ma’lumot</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Pedagog haqida qisqacha izoh..."
                  value={staffForm.bio}
                  onChange={(e) => setStaffForm((p) => ({ ...p, bio: e.target.value }))}
                />
              </div>

              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={staffForm.isPublic}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, isPublic: e.target.checked }))
                    }
                  />
                  <span>Saytning «Tarbiyachilar» sahifasida ko‘rinsin</span>
                </label>
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                ✓ Xodimni qo‘shish
              </button>
            </form>
          </div>

          <div className="panel-card">
            <h3 className="panel-title" style={{ marginBottom: '14px' }}>
              👩‍🏫 Jamoa ro‘yxati ({staff.length} nafar)
            </h3>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Xodim</th>
                    <th>Lavozimi</th>
                    <th>Telefon</th>
                    <th>Maosh</th>
                    <th>Amal</th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map((person) => (
                    <tr key={person.id}>
                      <td>
                        <div className="avatar-cell">
                          <StaffAvatar person={person} />
                          <div>
                            <strong>{person.fullName}</strong>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                              Tajriba: {person.experience}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: '#0f172a', fontWeight: 600 }}>{person.role}</td>
                      <td className="phone-cell">{person.phone}</td>
                      <td className="nowrap">
                        {Number(person.salary).toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => onDeleteStaff && onDeleteStaff(person.id)}
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'telegram' && (
        <div className="panel-card">
          <h3 className="panel-title" style={{ marginBottom: '14px' }}>
            📩 Saytdan kelgan qabul arizalari ({leads.length} ta)
          </h3>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Ota-ona</th>
                  <th>Bola va yoshi</th>
                  <th>Telefon</th>
                  <th>Xabar</th>
                  <th>Holati</th>
                  <th>Amal</th>
                </tr>
              </thead>
              <tbody>
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '24px' }}>
                      Hozircha yangi arizalar yo‘q.
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead.id}>
                      <td>
                        <strong>{lead.parentName}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {lead.date}
                        </div>
                      </td>
                      <td className="nowrap">
                        {lead.childName} ({lead.childAge})
                      </td>
                      <td className="phone-cell">{lead.phone}</td>
                      <td>{lead.message}</td>
                      <td>
                        <select
                          className="form-select"
                          style={{ width: 'auto', padding: '4px 8px' }}
                          value={lead.status}
                          onChange={(e) =>
                            onUpdateLeadStatus &&
                            onUpdateLeadStatus(lead.id, e.target.value)
                          }
                        >
                          <option value="Yangi">Yangi</option>
                          <option value="Bog‘lanildi">Bog‘lanildi</option>
                          <option value="Qabul qilindi">Qabul qilindi</option>
                        </select>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => onDeleteLead && onDeleteLead(lead.id)}
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}