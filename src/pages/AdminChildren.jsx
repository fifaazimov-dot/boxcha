import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function AdminChildren({
  childrenList = [],
  groups = [],
  onSelectChild,
  onOpenAddChild,
  onDeleteChild,
  onAddGroup,
  onDeleteGroup,
  onToggleAttendance,
  onMarkAllAttendance,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'children';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState('all');

  // Yangi guruh yaratish formasi holati
  const [groupForm, setGroupForm] = useState({
    name: '',
    ageRange: '3 - 4 yosh',
    teacher: '',
    assistant: '',
    room: '',
    capacity: 18,
    monthlyFee: 1800000,
  });
  const [groupCreatedMsg, setGroupCreatedMsg] = useState('');

  const setTab = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  // Bolalarni qidiruv va guruh bo'yicha filtrlash
  const filteredChildren = childrenList.filter((child) => {
    const matchesSearch =
      child.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      child.parentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      child.parentPhone.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGroup =
      selectedGroupFilter === 'all' ||
      child.groupId === selectedGroupFilter ||
      child.groupName === selectedGroupFilter;

    return matchesSearch && matchesGroup;
  });

  const handleGroupInputChange = (e) => {
    const { name, value } = e.target;
    setGroupForm((prev) => ({
      ...prev,
      [name]:
        name === 'capacity' || name === 'monthlyFee' ? Number(value) : value,
    }));
  };

  const handleCreateGroup = (e) => {
    e.preventDefault();
    if (!groupForm.name.trim() || !groupForm.teacher.trim()) return;

    const newGroup = {
      id: `grp-${Date.now()}`,
      name: groupForm.name.trim(),
      ageRange: groupForm.ageRange.trim() || '3 - 4 yosh',
      teacher: groupForm.teacher.trim(),
      assistant: groupForm.assistant.trim() || 'Biriktirilmagan',
      room: groupForm.room.trim() || 'Yangi xona',
      capacity: Number(groupForm.capacity) || 18,
      monthlyFee: Number(groupForm.monthlyFee) || 1800000,
    };

    if (onAddGroup) {
      onAddGroup(newGroup);
    }

    setGroupForm({
      name: '',
      ageRange: '3 - 4 yosh',
      teacher: '',
      assistant: '',
      room: '',
      capacity: 18,
      monthlyFee: 1800000,
    });
    setGroupCreatedMsg(`✓ «${newGroup.name}» guruhi muvaffaqiyatli yaratildi!`);
    setTimeout(() => setGroupCreatedMsg(''), 3500);
  };

  const presentCount = filteredChildren.filter(
    (c) => c.attendanceToday === 'present'
  ).length;
  const absentCount = filteredChildren.length - presentCount;

  return (
    <div>
      {/* Sahifa sarlavhasi */}
      <div className="panel-header">
        <div>
          <h1 style={{ fontSize: '1.55rem', fontWeight: 900 }}>
            {activeTab === 'children' && '👶 Tarbiyalanuvchilar (Bolalar)'}
            {activeTab === 'groups' && '🏫 Guruhlar boshqaruvi'}
            {activeTab === 'attendance' && '📋 Kunlik davomat jurnali'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            O‘quvchi qo‘shish, guruh yaratish, bola ma’lumotlarini ko‘rish va davomat
            belgilash
          </p>
        </div>

        <div className="toolbar">
          <button type="button" className="btn btn-primary btn-sm" onClick={onOpenAddChild}>
            ➕ O‘quvchi qo‘shish
          </button>
          {activeTab !== 'groups' && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setTab('groups')}
            >
              🏫 Guruh yaratish
            </button>
          )}
        </div>
      </div>

      {/* Tablar */}
      <div className="admin-tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'children' ? 'active' : ''}`}
          onClick={() => setTab('children')}
        >
          👶 Bolalar ({childrenList.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'groups' ? 'active' : ''}`}
          onClick={() => setTab('groups')}
        >
          🏫 Guruhlar ({groups.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'attendance' ? 'active' : ''}`}
          onClick={() => setTab('attendance')}
        >
          📋 Davomat
        </button>
      </div>

      {/* 1-TAB: BOLALAR RO'YXATI */}
      {activeTab === 'children' && (
        <div className="panel-card">
          <div className="panel-header">
            <h3 className="panel-title">
              Barcha bolalar ro‘yxati ({filteredChildren.length} nafar)
            </h3>

            <div className="toolbar">
              <input
                type="text"
                className="search-input"
                placeholder="Bola, ota-ona yoki telefon qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <select
                className="form-select"
                style={{ width: 'auto', minWidth: '170px' }}
                value={selectedGroupFilter}
                onChange={(e) => setSelectedGroupFilter(e.target.value)}
              >
                <option value="all">Barcha guruhlar</option>
                {groups.map((grp) => (
                  <option key={grp.id} value={grp.id}>
                    {grp.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p
            style={{
              fontSize: '0.84rem',
              color: 'var(--text-muted)',
              marginBottom: '14px',
            }}
          >
            💡 Har bir bolaning ustiga bossangiz — <b>Bola haqida ma’lumot modali</b>{' '}
            ochiladi (to‘lov tarixi, ota-onasi, tibbiy ma’lumotlari va tahrirlash).
          </p>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Bola F.I.Sh.</th>
                  <th>Guruh</th>
                  <th>Ota-ona va telefon</th>
                  <th>Oylik to‘lov</th>
                  <th>Qarzdorlik</th>
                  <th>Davomat</th>
                  <th>Amal</th>
                </tr>
              </thead>
              <tbody>
                {filteredChildren.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '24px' }}>
                      Qidiruv bo‘yicha bola topilmadi.
                    </td>
                  </tr>
                ) : (
                  filteredChildren.map((child) => (
                    <tr
                      key={child.id}
                      className="clickable-row"
                      onClick={() => onSelectChild && onSelectChild(child)}
                    >
                      <td>
                        <div className="avatar-cell">
                          <div className="avatar-circle">{child.fullName.charAt(0)}</div>
                          <div>
                            <strong>{child.fullName}</strong>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                              {child.age} yosh • {child.birthDate}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-info">{child.groupName}</span>
                      </td>
                      <td>
                        <div>
                          <strong>{child.parentName}</strong>
                          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                            {child.parentPhone}
                          </div>
                        </div>
                      </td>
                      <td>{Number(child.monthlyFee).toLocaleString('uz-UZ')} so‘m</td>
                      <td>
                        {child.debt > 0 ? (
                          <span className="badge badge-danger">
                            {Number(child.debt).toLocaleString('uz-UZ')} so‘m
                          </span>
                        ) : (
                          <span className="badge badge-success">Qarzi yo‘q ✓</span>
                        )}
                      </td>
                      <td>
                        {child.attendanceToday === 'present' ? (
                          <span className="badge badge-success">✓ Keldi</span>
                        ) : (
                          <span className="badge badge-danger">✕ Kelmadi</span>
                        )}
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => onSelectChild && onSelectChild(child)}
                          >
                            👁 Batafsil
                          </button>
                          {onDeleteChild && (
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => onDeleteChild(child.id)}
                            >
                              🗑
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2-TAB: GURUHLAR VA YANGI GURUH YARATISH */}
      {activeTab === 'groups' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Yangi guruh yaratish formasi */}
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">➕ Yangi guruh yaratish</h3>
            </div>

            {groupCreatedMsg && (
              <div className="alert alert-success">{groupCreatedMsg}</div>
            )}

            <form onSubmit={handleCreateGroup}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Guruh nomi *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    placeholder="Masalan: Kapalak"
                    value={groupForm.name}
                    onChange={handleGroupInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yosh oralig‘i</label>
                  <input
                    type="text"
                    name="ageRange"
                    className="form-input"
                    placeholder="Masalan: 3 - 4 yosh"
                    value={groupForm.ageRange}
                    onChange={handleGroupInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Asosiy tarbiyachi *</label>
                  <input
                    type="text"
                    name="teacher"
                    className="form-input"
                    placeholder="Tarbiyachi F.I.Sh."
                    value={groupForm.teacher}
                    onChange={handleGroupInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Yordamchi tarbiyachi (enaga)</label>
                  <input
                    type="text"
                    name="assistant"
                    className="form-input"
                    placeholder="Enaga F.I.Sh."
                    value={groupForm.assistant}
                    onChange={handleGroupInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Xona raqami</label>
                  <input
                    type="text"
                    name="room"
                    className="form-input"
                    placeholder="Masalan: 5-xona (2-qavat)"
                    value={groupForm.room}
                    onChange={handleGroupInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Maksimal sig‘imi (bola)</label>
                  <input
                    type="number"
                    name="capacity"
                    min="5"
                    max="40"
                    className="form-input"
                    value={groupForm.capacity}
                    onChange={handleGroupInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Oylik to‘lov narxi (so‘m)</label>
                <input
                  type="number"
                  name="monthlyFee"
                  step="50000"
                  className="form-input"
                  value={groupForm.monthlyFee}
                  onChange={handleGroupInputChange}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                ✓ Guruhni yaratish
              </button>
            </form>
          </div>

          {/* Mavjud guruhlar ro'yxati */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {groups.map((grp) => {
              const members = childrenList.filter(
                (c) => c.groupId === grp.id || c.groupName === grp.name
              );
              const fillPercent =
                grp.capacity > 0
                  ? Math.min(100, Math.round((members.length / grp.capacity) * 100))
                  : 0;

              return (
                <div key={grp.id} className="panel-card" style={{ marginBottom: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '10px',
                      marginBottom: '10px',
                    }}
                  >
                    <div>
                      <span className="badge badge-warning" style={{ marginBottom: '6px' }}>
                        {grp.ageRange}
                      </span>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 900 }}>{grp.name}</h3>
                    </div>

                    {onDeleteGroup && (
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => onDeleteGroup(grp.id)}
                      >
                        🗑 O‘chirish
                      </button>
                    )}
                  </div>

                  <div
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--text-muted)',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '6px',
                      marginBottom: '12px',
                    }}
                  >
                    <span>👩‍🏫 Tarbiyachi: <b>{grp.teacher}</b></span>
                    <span>🤝 Enaga: <b>{grp.assistant}</b></span>
                    <span>🚪 Xona: <b>{grp.room}</b></span>
                    <span>
                      💳 Narx:{' '}
                      <b style={{ color: 'var(--secondary)' }}>
                        {Number(grp.monthlyFee).toLocaleString('uz-UZ')} so‘m
                      </b>
                    </span>
                  </div>

                  <div className="bar-label-row">
                    <span>Guruh to‘lganligi</span>
                    <span>
                      {members.length} / {grp.capacity} nafar ({fillPercent}%)
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${fillPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3-TAB: DAVOMAT */}
      {activeTab === 'attendance' && (
        <div className="panel-card">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">
                📋 Bugungi davomat ({new Date().toISOString().slice(0, 10)})
              </h3>
              <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Keldi: <b style={{ color: 'var(--success)' }}>{presentCount}</b> • Kelmadi:{' '}
                <b style={{ color: 'var(--danger)' }}>{absentCount}</b>
              </span>
            </div>

            <div className="toolbar">
              <select
                className="form-select"
                style={{ width: 'auto', minWidth: '170px' }}
                value={selectedGroupFilter}
                onChange={(e) => setSelectedGroupFilter(e.target.value)}
              >
                <option value="all">Barcha guruhlar</option>
                {groups.map((grp) => (
                  <option key={grp.id} value={grp.id}>
                    {grp.name}
                  </option>
                ))}
              </select>

              {onMarkAllAttendance && (
                <button
                  type="button"
                  className="btn btn-success btn-sm"
                  onClick={() => onMarkAllAttendance('present', selectedGroupFilter)}
                >
                  ✓ Hammasini «Keldi» qilish
                </button>
              )}
            </div>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Bola F.I.Sh.</th>
                  <th>Guruh</th>
                  <th>Ota-ona telefoni</th>
                  <th>Holati</th>
                  <th>Belgilash</th>
                </tr>
              </thead>
              <tbody>
                {filteredChildren.map((child) => (
                  <tr key={child.id}>
                    <td
                      style={{ cursor: 'pointer' }}
                      onClick={() => onSelectChild && onSelectChild(child)}
                    >
                      <strong>{child.fullName}</strong>
                    </td>
                    <td>
                      <span className="badge badge-info">{child.groupName}</span>
                    </td>
                    <td>{child.parentPhone}</td>
                    <td>
                      {child.attendanceToday === 'present' ? (
                        <span className="badge badge-success">✓ Bog‘chada</span>
                      ) : (
                        <span className="badge badge-danger">✕ Kelmadi</span>
                      )}
                    </td>
                    <td>
                      <div className="att-toggle">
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}