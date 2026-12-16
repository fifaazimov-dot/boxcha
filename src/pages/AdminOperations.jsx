import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  getTelegramConfig,
  saveTelegramConfig,
  sendTelegramMessage,
} from '../data/telegram';

export default function AdminOperations({
  warehouse = [],
  onAddWarehouseItem,
  onUpdateWarehouseQty,
  onDeleteWarehouseItem,
  menu = [],
  onUpdateMenuDay,
  activities = [],
  groups = [],
  onAddActivity,
  onDeleteActivity,
  staff = [],
  onAddStaff,
  onDeleteStaff,
  leads = [],
  onUpdateLeadStatus,
  onDeleteLead,
  childrenList = [],
  payments = [],
  expenses = [],
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'warehouse';

  const setTab = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  // 1. SKLAD HOLATLARI
  const [whForm, setWhForm] = useState({
    name: '',
    category: 'Oziq-ovqat',
    quantity: '',
    unit: 'kg',
    minLimit: 5,
  });
  const [whSearch, setWhSearch] = useState('');

  // 2. MENYU TAHRIRLASH HOLATLARI
  const [editingDayId, setEditingDayId] = useState(null);
  const [dayForm, setDayForm] = useState({
    breakfast: '',
    snack1: '',
    lunch: '',
    snack2: '',
  });

  // 3. MASHG'ULOTLAR HOLATLARI
  const [actForm, setActForm] = useState({
    day: 'Dushanba',
    time: '09:30 - 10:15',
    groupName: groups[0]?.name || 'Quyoshcha',
    subject: '',
    teacher: staff[0]?.fullName || '',
    room: '1-xona',
  });

  // 4. ISHCHILAR HOLATLARI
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

  // 5. TELEGRAM BOT HOLATLARI
  const [tgConfig, setTgConfig] = useState(() => getTelegramConfig());
  const [tgStatus, setTgStatus] = useState('');
  const [tgSending, setTgSending] = useState(false);

  // Sklad amallari
  const handleAddWh = (e) => {
    e.preventDefault();
    if (!whForm.name.trim() || whForm.quantity === '') return;

    const newItem = {
      id: `wh-${Date.now()}`,
      name: whForm.name.trim(),
      category: whForm.category,
      quantity: Number(whForm.quantity) || 0,
      unit: whForm.unit,
      minLimit: Number(whForm.minLimit) || 5,
      lastUpdated: new Date().toISOString().slice(0, 10),
    };

    if (onAddWarehouseItem) onAddWarehouseItem(newItem);
    setWhForm({
      name: '',
      category: 'Oziq-ovqat',
      quantity: '',
      unit: 'kg',
      minLimit: 5,
    });
  };

  const filteredWarehouse = warehouse.filter(
    (item) =>
      item.name.toLowerCase().includes(whSearch.toLowerCase()) ||
      item.category.toLowerCase().includes(whSearch.toLowerCase())
  );

  // Menyu amallari
  const startEditDay = (dayItem) => {
    setEditingDayId(dayItem.id);
    setDayForm({
      breakfast: dayItem.breakfast,
      snack1: dayItem.snack1,
      lunch: dayItem.lunch,
      snack2: dayItem.snack2,
    });
  };

  const saveEditDay = (dayId) => {
    if (onUpdateMenuDay) {
      onUpdateMenuDay(dayId, dayForm);
    }
    setEditingDayId(null);
  };

  // Mashg'ulot amallari
  const handleAddAct = (e) => {
    e.preventDefault();
    if (!actForm.subject.trim()) return;

    const newAct = {
      id: `act-${Date.now()}`,
      day: actForm.day,
      time: actForm.time.trim() || '10:00 - 10:45',
      groupName: actForm.groupName,
      subject: actForm.subject.trim(),
      teacher: actForm.teacher.trim() || 'Tarbiyachi',
      room: actForm.room.trim() || '1-xona',
    };

    if (onAddActivity) onAddActivity(newAct);
    setActForm((prev) => ({
      ...prev,
      subject: '',
    }));
  };

  // Ishchilar amallari
  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!staffForm.fullName.trim() || !staffForm.role.trim()) return;

    const newPerson = {
      id: `stf-${Date.now()}`,
      fullName: staffForm.fullName.trim(),
      role: staffForm.role.trim(),
      specialty: staffForm.specialty.trim() || 'Mutaxassis',
      experience: staffForm.experience.trim() || '1 yil',
      phone: staffForm.phone.trim(),
      salary: Number(staffForm.salary) || 3500000,
      photo:
        staffForm.photo.trim() ||
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      bio:
        staffForm.bio.trim() ||
        'Bolalarga mehr va mas’uliyat bilan ta’lim-tarbiya beruvchi xodim.',
      isPublic: Boolean(staffForm.isPublic),
    };

    if (onAddStaff) onAddStaff(newPerson);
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
  };

  const totalSalaries = staff.reduce((sum, s) => sum + Number(s.salary || 0), 0);

  // Telegram bot amallari
  const handleSaveTelegram = (e) => {
    e.preventDefault();
    saveTelegramConfig(tgConfig);
    setTgStatus('✓ Telegram bot sozlamalari saqlandi!');
    setTimeout(() => setTgStatus(''), 3500);
  };

  const handleTestTelegram = async () => {
    setTgSending(true);
    setTgStatus('Test xabari yuborilmoqda...');
    const res = await sendTelegramMessage(
      '✅ <b>Quyoshcha Kids Admin Panel</b>: Telegram bot muvaffaqiyatli ulandi!',
      { ...tgConfig, enabled: true }
    );
    setTgSending(false);
    if (res && res.ok) {
      setTgStatus('✓ Test xabari Telegram botingizga yuborildi!');
    } else {
      setTgStatus(`⚠️ Xatolik: ${res?.description || 'Token yoki Chat ID noto‘g‘ri'}`);
    }
  };

  const handleSendDailyReport = async () => {
    setTgSending(true);
    setTgStatus('Kunlik hisobot tayyorlanmoqda...');

    const totalIncome = payments.reduce((s, p) => s + Number(p.amount || 0), 0);
    const totalExp = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const kassa = totalIncome - totalExp;
    const totalDebt = childrenList.reduce((s, c) => s + Number(c.debt || 0), 0);
    const presentCount = childrenList.filter((c) => c.attendanceToday === 'present').length;

    const reportText = [
      '📊 <b>QUYOSHCHA KIDS — KUNLIK HISOBOT</b>',
      '',
      `📅 <b>Sana:</b> ${new Date().toISOString().slice(0, 10)}`,
      `👶 <b>Jami bolalar:</b> ${childrenList.length} nafar`,
      `✅ <b>Bugun keldi:</b> ${presentCount} nafar`,
      `📈 <b>Jami tushum:</b> ${totalIncome.toLocaleString('uz-UZ')} so‘m`,
      `📉 <b>Jami chiqim:</b> ${totalExp.toLocaleString('uz-UZ')} so‘m`,
      `💰 <b>Kassa qoldig‘i:</b> ${kassa.toLocaleString('uz-UZ')} so‘m`,
      `⚠️ <b>Umumiy qarz:</b> ${totalDebt.toLocaleString('uz-UZ')} so‘m`,
    ].join('\n');

    const res = await sendTelegramMessage(reportText, { ...tgConfig, enabled: true });
    setTgSending(false);
    if (res && res.ok) {
      setTgStatus('✓ Kunlik moliyaviy va davomat hisoboti Telegramga yuborildi!');
    } else {
      setTgStatus(`⚠️ Yuborilmadi: ${res?.description || 'Xatolik yuz berdi'}`);
    }
  };

  return (
    <div>
      {/* Sarlavha */}
      <div className="panel-header">
        <div>
          <h1 style={{ fontSize: '1.55rem', fontWeight: 900 }}>
            {activeTab === 'warehouse' && '📦 Sklad (Omborxona boshqaruvi)'}
            {activeTab === 'menu' && '🍲 Haftalik menyu (Taomnoma)'}
            {activeTab === 'activities' && '🎨 Mashg‘ulotlar va dars jadvali'}
            {activeTab === 'staff' && '👩‍🏫 Ishchilar va pedagoglar'}
            {activeTab === 'telegram' && '✈️ Telegram bot va kelgan arizalar'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Ombor zaxirasi, ovqatlanish menyusi, mashg‘ulotlar jadvali, xodimlar va
            Telegram integratsiyasi
          </p>
        </div>
      </div>

      {/* Tablar */}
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
          ✈️ Telegram bot ({leads.length})
        </button>
      </div>

      {/* 1-TAB: SKLAD */}
      {activeTab === 'warehouse' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">➕ Skladga mahsulot qo‘shish</h3>
            </div>

            <form onSubmit={handleAddWh}>
              <div className="form-group">
                <label className="form-label">Mahsulot nomi *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Masalan: Sariyog‘ yoki A4 qog‘oz"
                  value={whForm.name}
                  onChange={(e) => setWhForm((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Kategoriya</label>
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
                    <option value="Mevalar">Mevalar va sabzavot</option>
                    <option value="Gigiyena">Gigiyena vositalari</option>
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
                    <option value="quti">quti</option>
                    <option value="to‘plam">to‘plam</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Miqdori *</label>
                  <input
                    type="number"
                    step="0.5"
                    className="form-input"
                    placeholder="10"
                    value={whForm.quantity}
                    onChange={(e) =>
                      setWhForm((p) => ({ ...p, quantity: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Minimal ogohlantirish chegarasi</label>
                  <input
                    type="number"
                    className="form-input"
                    value={whForm.minLimit}
                    onChange={(e) =>
                      setWhForm((p) => ({ ...p, minLimit: e.target.value }))
                    }
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                ✓ Skladga kirim qilish
              </button>
            </form>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">Ombordagi mahsulotlar</h3>
              <input
                type="text"
                className="search-input"
                placeholder="Mahsulot qidirish..."
                value={whSearch}
                onChange={(e) => setWhSearch(e.target.value)}
              />
            </div>

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Mahsulot</th>
                    <th>Qoldiq</th>
                    <th>Holat</th>
                    <th>Kirim / Sarf</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredWarehouse.map((item) => {
                    const isLow = Number(item.quantity) <= Number(item.minLimit);
                    return (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.name}</strong>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {item.category}
                          </div>
                        </td>
                        <td>
                          <strong>
                            {item.quantity} {item.unit}
                          </strong>
                        </td>
                        <td>
                          {isLow ? (
                            <span className="badge badge-danger">Kam qoldi!</span>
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
                              className="btn btn-secondary btn-sm"
                              onClick={() =>
                                onUpdateWarehouseQty && onUpdateWarehouseQty(item.id, 1)
                              }
                            >
                              +1
                            </button>
                          </div>
                        </td>
                        <td>
                          {onDeleteWarehouseItem && (
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => onDeleteWarehouseItem(item.id)}
                            >
                              🗑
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
        </div>
      )}

      {/* 2-TAB: MENYU */}
      {activeTab === 'menu' && (
        <div className="grid-3">
          {menu.map((dayItem) => {
            const isEditing = editingDayId === dayItem.id;
            return (
              <div key={dayItem.id} className="menu-day-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <span className="badge badge-warning" style={{ fontSize: '0.88rem' }}>
                    📅 {dayItem.day}
                  </span>
                  {!isEditing ? (
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => startEditDay(dayItem)}
                    >
                      ✏️ Tahrirlash
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-success btn-sm"
                      onClick={() => saveEditDay(dayItem.id)}
                    >
                      ✓ Saqlash
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">🍳 Nonushta</label>
                      <input
                        type="text"
                        className="form-input"
                        value={dayForm.breakfast}
                        onChange={(e) =>
                          setDayForm((p) => ({ ...p, breakfast: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">🍎 2-nonushta</label>
                      <input
                        type="text"
                        className="form-input"
                        value={dayForm.snack1}
                        onChange={(e) =>
                          setDayForm((p) => ({ ...p, snack1: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">🍲 Tushlik</label>
                      <input
                        type="text"
                        className="form-input"
                        value={dayForm.lunch}
                        onChange={(e) =>
                          setDayForm((p) => ({ ...p, lunch: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">🥛 Kechki tamaddi</label>
                      <input
                        type="text"
                        className="form-input"
                        value={dayForm.snack2}
                        onChange={(e) =>
                          setDayForm((p) => ({ ...p, snack2: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="meal-row">
                      <strong>🍳 Nonushta:</strong> {dayItem.breakfast}
                    </div>
                    <div className="meal-row">
                      <strong>🍎 2-nonushta:</strong> {dayItem.snack1}
                    </div>
                    <div className="meal-row">
                      <strong>🍲 Tushlik:</strong> {dayItem.lunch}
                    </div>
                    <div className="meal-row">
                      <strong>🥛 Kechki tamaddi:</strong> {dayItem.snack2}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 3-TAB: MASHG'ULOTLAR */}
      {activeTab === 'activities' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">➕ Yangi mashg‘ulot qo‘shish</h3>
            </div>

            <form onSubmit={handleAddAct}>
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

                <div className="form-group">
                  <label className="form-label">Guruh</label>
                  <select
                    className="form-select"
                    value={actForm.groupName}
                    onChange={(e) =>
                      setActForm((p) => ({ ...p, groupName: e.target.value }))
                    }
                  >
                    <option value="Barcha guruhlar">Barcha guruhlar</option>
                    {groups.map((g) => (
                      <option key={g.id} value={g.name}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Xona</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Musiqa zali / 2-xona"
                    value={actForm.room}
                    onChange={(e) => setActForm((p) => ({ ...p, room: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Mashg‘ulot nomi *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Masalan: Shaxmat va mantiqiy o‘yinlar"
                  value={actForm.subject}
                  onChange={(e) =>
                    setActForm((p) => ({ ...p, subject: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">O‘qituvchi / Tarbiyachi</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Pedagog F.I.Sh."
                  value={actForm.teacher}
                  onChange={(e) =>
                    setActForm((p) => ({ ...p, teacher: e.target.value }))
                  }
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                ✓ Jadvalga qo‘shish
              </button>
            </form>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">Haftalik mashg‘ulotlar jadvali</h3>
            </div>

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Kun va vaqt</th>
                    <th>Mashg‘ulot</th>
                    <th>Guruh</th>
                    <th>Pedagog</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map((act) => (
                    <tr key={act.id}>
                      <td>
                        <strong>{act.day}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--secondary)' }}>
                          {act.time}
                        </div>
                      </td>
                      <td>
                        <strong>{act.subject}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {act.room}
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-info">{act.groupName}</span>
                      </td>
                      <td>{act.teacher}</td>
                      <td>
                        {onDeleteActivity && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => onDeleteActivity(act.id)}
                          >
                            🗑
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4-TAB: ISHCHILAR */}
      {activeTab === 'staff' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">➕ Yangi xodim / tarbiyachi qo‘shish</h3>
            </div>

            <form onSubmit={handleAddEmployee}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Xodim F.I.Sh. *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Masalan: Dilfuza Karimova"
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
                    placeholder="Tarbiyachi / Logoped / Oshpaz"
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
                  <label className="form-label">Oylik maoshi (so‘m)</label>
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
              </div>

              <div className="form-group">
                <label className="form-label">Qisqacha ma’lumot</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Pedagogik yutuqlari yoki vazifasi"
                  value={staffForm.bio}
                  onChange={(e) => setStaffForm((p) => ({ ...p, bio: e.target.value }))}
                />
              </div>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  marginBottom: '14px',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={staffForm.isPublic}
                  onChange={(e) =>
                    setStaffForm((p) => ({ ...p, isPublic: e.target.checked }))
                  }
                />
                Landing Page («Tarbiyachilar» bo‘limi) da ko‘rsatilsin
              </label>

              <button type="submit" className="btn btn-primary btn-full">
                ✓ Xodimni saqlash
              </button>
            </form>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <div>
                <h3 className="panel-title">Xodimlar ro‘yxati ({staff.length} nafar)</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Umumiy oylik ish haqi fondi:{' '}
                  <b>{totalSalaries.toLocaleString('uz-UZ')} so‘m</b>
                </span>
              </div>
            </div>

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>F.I.Sh.</th>
                    <th>Lavozim</th>
                    <th>Telefon</th>
                    <th>Maosh</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map((person) => (
                    <tr key={person.id}>
                      <td>
                        <strong>{person.fullName}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          Tajriba: {person.experience}
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-info">{person.role}</span>
                      </td>
                      <td>{person.phone}</td>
                      <td>
                        <strong>
                          {Number(person.salary || 0).toLocaleString('uz-UZ')} so‘m
                        </strong>
                      </td>
                      <td>
                        {onDeleteStaff && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => onDeleteStaff(person.id)}
                          >
                            🗑
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 5-TAB: TELEGRAM BOT VA ARIZALAR */}
      {activeTab === 'telegram' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">✈️ Telegram Bot integratsiyasi</h3>
              <span
                className={`badge ${tgConfig.enabled ? 'badge-success' : 'badge-danger'}`}
              >
                {tgConfig.enabled ? '● Faol' : '○ O‘chirilgan'}
              </span>
            </div>

            {tgStatus && <div className="alert alert-info">{tgStatus}</div>}

            <form onSubmit={handleSaveTelegram}>
              <div className="form-group">
                <label className="form-label">Bot Token</label>
                <input
                  type="text"
                  className="form-input"
                  value={tgConfig.botToken}
                  onChange={(e) =>
                    setTgConfig((p) => ({ ...p, botToken: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Chat ID</label>
                <input
                  type="text"
                  className="form-input"
                  value={tgConfig.chatId}
                  onChange={(e) =>
                    setTgConfig((p) => ({ ...p, chatId: e.target.value }))
                  }
                  required
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  padding: '14px',
                  background: '#f8fafc',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  marginBottom: '16px',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                }}
              >
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={tgConfig.enabled}
                    onChange={(e) =>
                      setTgConfig((p) => ({ ...p, enabled: e.target.checked }))
                    }
                  />
                  Telegram bot bildirishnomalarini yoqish
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={tgConfig.notifyOnLead}
                    onChange={(e) =>
                      setTgConfig((p) => ({ ...p, notifyOnLead: e.target.checked }))
                    }
                  />
                  Saytdan yangi qabul arizasi tushganda xabar yuborish
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={tgConfig.notifyOnPayment}
                    onChange={(e) =>
                      setTgConfig((p) => ({ ...p, notifyOnPayment: e.target.checked }))
                    }
                  />
                  Yangi to‘lov qo‘shilganda chek yuborish
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={tgConfig.notifyOnExpense}
                    onChange={(e) =>
                      setTgConfig((p) => ({ ...p, notifyOnExpense: e.target.checked }))
                    }
                  />
                  Chiqim (rasxod) kiritilganda xabar yuborish
                </label>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <button type="submit" className="btn btn-primary">
                  ✓ Sozlamalarni saqlash
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={tgSending}
                  onClick={handleTestTelegram}
                >
                  🔔 Test xabar yuborish
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={tgSending}
                  onClick={handleSendDailyReport}
                >
                  📊 Kunlik hisobot yuborish
                </button>
              </div>
            </form>
          </div>

          {/* Saytdan kelgan arizalar */}
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">📩 Saytdan kelgan qabul arizalari</h3>
            </div>

            {leads.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>Hozircha arizalar yo‘q.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      border: '1px solid var(--border)',
                      background: lead.status === 'Yangi' ? '#fffbeb' : '#ffffff',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '6px',
                      }}
                    >
                      <strong>
                        {lead.parentName} • {lead.phone}
                      </strong>
                      <span
                        className={`badge ${
                          lead.status === 'Yangi' ? 'badge-warning' : 'badge-success'
                        }`}
                      >
                        {lead.status}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                      Bola: <b>{lead.childName}</b> ({lead.childAge}) • Sana: {lead.date}
                    </div>
                    {lead.message && (
                      <p style={{ fontSize: '0.88rem', marginTop: '6px' }}>
                        💬 {lead.message}
                      </p>
                    )}

                    <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                      {lead.status === 'Yangi' && onUpdateLeadStatus && (
                        <button
                          type="button"
                          className="btn btn-success btn-sm"
                          onClick={() => onUpdateLeadStatus(lead.id, 'Bog‘lanildi')}
                        >
                          ✓ Bog‘lanildi deb belgilash
                        </button>
                      )}
                      {onDeleteLead && (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => onDeleteLead(lead.id)}
                        >
                          🗑 O‘chirish
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}