import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

function ChildAvatar({ child }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [child.photo]);

  if (child.photo && !imgFailed) {
    return (
      <img
        src={child.photo}
        alt={child.fullName || 'Bola'}
        onError={() => setImgFailed(true)}
        className="portrait-img"
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          objectFit: 'cover',
          objectPosition: 'top center',
          border: '2px solid #fde68a',
          flexShrink: 0,
        }}
      />
    );
  }

  const initial = (child.fullName || '').trim().charAt(0).toUpperCase() || '?';

  return <div className="avatar-circle">{initial}</div>;
}

const BACKDROP_STYLE = {
  position: 'fixed',
  inset: 0,
  zIndex: 9999,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '16px',
  background: 'rgba(15, 23, 42, 0.62)',
};

const GROUP_MODAL_BOX_STYLE = {
  background: '#ffffff',
  color: '#0f172a',
  width: '100%',
  maxWidth: '640px',
  maxHeight: '90vh',
  borderRadius: '20px',
  overflowY: 'auto',
  boxShadow: '0 22px 55px rgba(0, 0, 0, 0.28)',
};

export default function AdminChildren({
  childrenList = [],
  groups = [],
  onSelectChild,
  onOpenAddChild,
  onEditChild,
  onDeleteChild,
  onAddGroup,
  onDeleteGroup,
  onToggleAttendance,
  onMarkAllAttendance,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab =
    rawTab === 'groups' || rawTab === 'attendance' ? rawTab : 'children';

  const setTab = (tabName) => {
    setConfirmDeleteChildId(null);
    setConfirmDeleteGroupId(null);
    setSearchParams({ tab: tabName });
  };

  // Bolalar qidiruvi va filtrlari
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState('all');
  const [debtFilter, setDebtFilter] = useState('all');
  const [confirmDeleteChildId, setConfirmDeleteChildId] = useState(null);

  // Davomat filtri
  const [attendanceGroup, setAttendanceGroup] = useState('all');

  // Guruh yaratish modali va o'chirish tasdig'i
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [groupError, setGroupError] = useState('');
  const [confirmDeleteGroupId, setConfirmDeleteGroupId] = useState(null);
  const [groupForm, setGroupForm] = useState({
    name: '',
    ageRange: '',
    teacher: '',
    assistant: '',
    room: '',
    capacity: '',
    monthlyFee: '',
  });

  const [notice, setNotice] = useState('');

  const showNotice = (text) => {
    setNotice(text);
    setTimeout(() => setNotice(''), 3000);
  };

  const triggerAddChild = () => {
    onOpenAddChild && onOpenAddChild();
  };

  // Filtrlangan guruh o'chirilsa, filtrni "all" ga qaytarish
  useEffect(() => {
    if (groupFilter !== 'all' && !groups.some((g) => g.id === groupFilter)) {
      setGroupFilter('all');
    }
    if (attendanceGroup !== 'all' && !groups.some((g) => g.id === attendanceGroup)) {
      setAttendanceGroup('all');
    }
  }, [groups, groupFilter, attendanceGroup]);

  // Esc tugmasi bilan guruh modalini yopish
  useEffect(() => {
    if (!groupModalOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setGroupModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [groupModalOpen]);

  // Filtrlangan bolalar ro'yxati
  const filteredChildren = childrenList.filter((child) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (child.fullName || '').toLowerCase().includes(q) ||
      (child.parentName || '').toLowerCase().includes(q) ||
      (child.parentPhone || '').toLowerCase().includes(q) ||
      (child.groupName || '').toLowerCase().includes(q);

    const matchesGroup =
      groupFilter === 'all' ||
      child.groupId === groupFilter ||
      child.groupName === groupFilter;

    const debt = Number(child.debt || 0);
    const matchesDebt =
      debtFilter === 'all' ||
      (debtFilter === 'debt' && debt > 0) ||
      (debtFilter === 'paid' && debt === 0);

    return matchesSearch && matchesGroup && matchesDebt;
  });

  // Davomat ro'yxati va foiz
  const attendanceList = childrenList.filter((child) => {
    return (
      attendanceGroup === 'all' ||
      child.groupId === attendanceGroup ||
      child.groupName === attendanceGroup
    );
  });

  const presentCount = attendanceList.filter((c) => c.attendanceToday === 'present').length;
  const absentCount = attendanceList.length - presentCount;
  const attendancePercent =
    attendanceList.length > 0
      ? Math.round((presentCount / attendanceList.length) * 100)
      : 0;

  // Guruh qo'shish
  const openGroupModal = () => {
    setGroupError('');
    setGroupForm({
      name: '',
      ageRange: '',
      teacher: '',
      assistant: '',
      room: '',
      capacity: '',
      monthlyFee: '',
    });
    setGroupModalOpen(true);
  };

  const handleCreateGroup = (e) => {
    e.preventDefault();
    setGroupError('');

    if (!groupForm.name.trim()) {
      setGroupError('Guruh nomini kiriting.');
      return;
    }

    const parsedCapacity =
      groupForm.capacity === '' ? 0 : Math.max(0, Number(groupForm.capacity) || 0);
    const parsedFee =
      groupForm.monthlyFee === '' ? 0 : Math.max(0, Number(groupForm.monthlyFee) || 0);

    onAddGroup &&
      onAddGroup({
        id: `grp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        name: groupForm.name.trim(),
        ageRange: groupForm.ageRange.trim(),
        teacher: groupForm.teacher.trim(),
        assistant: groupForm.assistant.trim(),
        room: groupForm.room.trim(),
        capacity: parsedCapacity,
        monthlyFee: parsedFee,
      });

    setGroupModalOpen(false);
    showNotice('✓ Yangi guruh yaratildi!');
  };

  const handleDeleteChildConfirm = (e, childId) => {
    e.stopPropagation();
    onDeleteChild && onDeleteChild(childId);
    setConfirmDeleteChildId(null);
    showNotice('✓ Bola barcha bo‘limlardan o‘chirildi.');
  };

  const handleDeleteGroupConfirm = (groupId) => {
    onDeleteGroup && onDeleteGroup(groupId);
    setConfirmDeleteGroupId(null);
    showNotice('✓ Guruh o‘chirildi.');
  };

  return (
    <div>
      <div className="panel-header">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>
          {activeTab === 'children' && '👶 Bolalar'}
          {activeTab === 'groups' && '🏫 Guruhlar'}
          {activeTab === 'attendance' && '📋 Davomat'}
        </h1>

        <div className="toolbar">
          {activeTab === 'groups' && (
            <button type="button" className="btn btn-primary btn-sm" onClick={openGroupModal}>
              ➕ Guruh yaratish
            </button>
          )}
          <button type="button" className="btn btn-primary btn-sm" onClick={triggerAddChild}>
            ➕ Bola qo‘shish
          </button>
        </div>
      </div>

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
          📋 Davomat ({presentCount}/{attendanceList.length})
        </button>
      </div>

      {notice && <div className="alert alert-success">{notice}</div>}

      {/* BOLALAR RO'YXATI */}
      {activeTab === 'children' && (
        <div className="panel-card">
          <div className="panel-header">
            <div className="toolbar" style={{ flex: 1, flexWrap: 'wrap' }}>
              <input
                type="text"
                className="search-input"
                style={{ maxWidth: '280px' }}
                placeholder="Ism, ota-ona yoki telefon..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                className="form-select"
                style={{ width: 'auto', minWidth: '160px' }}
                value={groupFilter}
                onChange={(e) => setGroupFilter(e.target.value)}
              >
                <option value="all">Barcha guruhlar</option>
                {groups.map((grp) => (
                  <option key={grp.id} value={grp.id}>
                    {grp.name}
                  </option>
                ))}
              </select>

              <select
                className="form-select"
                style={{ width: 'auto', minWidth: '150px' }}
                value={debtFilter}
                onChange={(e) => setDebtFilter(e.target.value)}
              >
                <option value="all">Barcha holatlar</option>
                <option value="debt">Qarzdorlar</option>
                <option value="paid">To‘langan</option>
              </select>
            </div>
          </div>

          {childrenList.length === 0 ? (
            <div
              className="empty-state"
              style={{ cursor: 'pointer' }}
              onClick={triggerAddChild}
            >
              <div className="empty-state-icon">👶</div>
              <div className="empty-state-title">Hozircha bolalar qo‘shilmagan</div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ marginTop: '12px' }}
                onClick={(e) => {
                  e.stopPropagation();
                  triggerAddChild();
                }}
              >
                ➕ Bola qo‘shish
              </button>
            </div>
          ) : filteredChildren.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">Filtr bo‘yicha bola topilmadi</div>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Bola</th>
                    <th>Guruh</th>
                    <th>Ota-ona</th>
                    <th>Telefon</th>
                    <th>Oylik to‘lov</th>
                    <th>Holat</th>
                    <th>Amal</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredChildren.map((child) => (
                    <tr
                      key={child.id}
                      className="clickable-row"
                      onClick={() => onSelectChild && onSelectChild(child)}
                    >
                      <td>
                        <div className="avatar-cell">
                          <ChildAvatar child={child} />
                          <div>
                            <strong>{child.fullName}</strong>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                              {child.age} yosh
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: '#0f172a', fontWeight: 600 }}>
                        {child.groupName || 'Biriktirilmagan'}
                      </td>
                      <td>{child.parentName || '—'}</td>
                      <td className="phone-cell" style={{ whiteSpace: 'nowrap' }}>
                        {child.parentPhone || '—'}
                      </td>
                      <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                        {Number(child.monthlyFee || 0).toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                        {Number(child.debt || 0) > 0 ? (
                          <span className="badge badge-danger">
                            Qarz: {Number(child.debt).toLocaleString('uz-UZ')} so‘m
                          </span>
                        ) : (
                          <span className="badge badge-success">To‘langan</span>
                        )}
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        {confirmDeleteChildId === child.id ? (
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={(e) => handleDeleteChildConfirm(e, child.id)}
                            >
                              Ha
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setConfirmDeleteChildId(null);
                              }}
                            >
                              Yo‘q
                            </button>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              title="Tahrirlash"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onEditChild) {
                                  onEditChild(child);
                                } else {
                                  onSelectChild && onSelectChild(child);
                                }
                              }}
                            >
                              ✏️
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              title="O‘chirish"
                              onClick={(e) => {
                                e.stopPropagation();
                                setConfirmDeleteChildId(child.id);
                              }}
                            >
                              🗑
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* GURUHLAR */}
      {activeTab === 'groups' && (
        <div className="panel-card">
          {groups.length === 0 ? (
            <div
              className="empty-state"
              style={{ cursor: 'pointer' }}
              onClick={openGroupModal}
            >
              <div className="empty-state-icon">🏫</div>
              <div className="empty-state-title">Hozircha guruhlar yaratilmagan</div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ marginTop: '12px' }}
                onClick={(e) => {
                  e.stopPropagation();
                  openGroupModal();
                }}
              >
                ➕ Guruh yaratish
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {groups.map((grp) => {
                const grpChildren = childrenList.filter(
                  (c) => c.groupId === grp.id || (grp.name && c.groupName === grp.name)
                );
                const capacity = Number(grp.capacity || 0);
                const fillPercent =
                  capacity > 0
                    ? Math.min(100, Math.round((grpChildren.length / capacity) * 100))
                    : 0;

                return (
                  <div
                    key={grp.id}
                    style={{
                      border: '1px solid #e2e8f0',
                      borderRadius: '14px',
                      padding: '18px',
                      background: '#f8fafc',
                    }}
                  >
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
                        <h3 style={{ fontSize: '1.08rem', fontWeight: 900, color: '#0f172a' }}>
                          {grp.name}
                        </h3>
                        {grp.ageRange && (
                          <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 700 }}>
                            {grp.ageRange}
                          </span>
                        )}
                      </div>

                      {confirmDeleteGroupId === grp.id ? (
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteGroupConfirm(grp.id)}
                          >
                            Ha
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setConfirmDeleteGroupId(null)}
                          >
                            Yo‘q
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          title="Guruhni o‘chirish"
                          onClick={() => setConfirmDeleteGroupId(grp.id)}
                        >
                          🗑
                        </button>
                      )}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        fontSize: '0.88rem',
                        color: '#334155',
                        marginBottom: '12px',
                      }}
                    >
                      <div>Tarbiyachi: {grp.teacher || '—'}</div>
                      {grp.assistant && <div>Yordamchi: {grp.assistant}</div>}
                      <div>Xona: {grp.room || '—'}</div>
                      <div className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                        Oylik to‘lov:{' '}
                        <strong>
                          {Number(grp.monthlyFee || 0).toLocaleString('uz-UZ')} so‘m
                        </strong>
                      </div>
                    </div>

                    <div className="bar-row" style={{ marginBottom: 0 }}>
                      <div className="bar-label-row">
                        <span>Bolalar soni</span>
                        <span className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                          {grpChildren.length}
                          {capacity > 0 ? ` / ${capacity} (${fillPercent}%)` : ' nafar'}
                        </span>
                      </div>
                      {capacity > 0 && (
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${fillPercent}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* DAVOMAT */}
      {activeTab === 'attendance' && (
        <>
          <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div className="kpi-card">
              <div className="kpi-label">Keldi</div>
              <div className="kpi-value" style={{ color: 'var(--success)' }}>
                {presentCount} nafar
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Kelmadi</div>
              <div className="kpi-value" style={{ color: 'var(--danger)' }}>
                {absentCount} nafar
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Davomat foizi</div>
              <div className="kpi-value">{attendancePercent}%</div>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <div className="toolbar">
                <select
                  className="form-select"
                  style={{ width: 'auto', minWidth: '170px' }}
                  value={attendanceGroup}
                  onChange={(e) => setAttendanceGroup(e.target.value)}
                >
                  <option value="all">Barcha guruhlar</option>
                  {groups.map((grp) => (
                    <option key={grp.id} value={grp.id}>
                      {grp.name}
                    </option>
                  ))}
                </select>
              </div>

              {attendanceList.length > 0 && (
                <div className="toolbar">
                  <button
                    type="button"
                    className="btn btn-success btn-sm"
                    onClick={() =>
                      onMarkAllAttendance && onMarkAllAttendance('present', attendanceGroup)
                    }
                  >
                    ✓ Barchasi keldi
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      onMarkAllAttendance && onMarkAllAttendance('absent', attendanceGroup)
                    }
                  >
                    ✕ Barchasi kelmadi
                  </button>
                </div>
              )}
            </div>

            {attendanceList.length === 0 ? (
              <div
                className="empty-state"
                style={{ cursor: 'pointer' }}
                onClick={triggerAddChild}
              >
                <div className="empty-state-icon">📋</div>
                <div className="empty-state-title">Davomat uchun bolalar yo‘q</div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: '12px' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerAddChild();
                  }}
                >
                  ➕ Bola qo‘shish
                </button>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Bola</th>
                      <th>Guruh</th>
                      <th>Telefon</th>
                      <th>Davomat</th>
                      <th>Amal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceList.map((child) => (
                      <tr key={child.id}>
                        <td
                          className="clickable-row"
                          onClick={() => onSelectChild && onSelectChild(child)}
                        >
                          <div className="avatar-cell">
                            <ChildAvatar child={child} />
                            <div>
                              <strong>{child.fullName}</strong>
                              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                {child.age} yosh
                              </div>
                            </div>
                          </div>
                        </td>
                        <td style={{ color: '#0f172a', fontWeight: 600 }}>
                          {child.groupName || 'Biriktirilmagan'}
                        </td>
                        <td className="phone-cell" style={{ whiteSpace: 'nowrap' }}>
                          {child.parentPhone || '—'}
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
                        <td>
                          {confirmDeleteChildId === child.id ? (
                            <div style={{ display: 'flex', gap: '6px' }}>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={(e) => handleDeleteChildConfirm(e, child.id)}
                              >
                                Ha
                              </button>
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setConfirmDeleteChildId(null);
                                }}
                              >
                                Yo‘q
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              title="Bolani o‘chirish"
                              onClick={(e) => {
                                e.stopPropagation();
                                setConfirmDeleteChildId(child.id);
                              }}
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
            )}
          </div>
        </>
      )}

      {/* GURUH YARATISH MODALI */}
      {groupModalOpen && (
        <div
          className="modal-backdrop"
          style={BACKDROP_STYLE}
          onClick={() => setGroupModalOpen(false)}
        >
          <div
            className="modal-box"
            style={GROUP_MODAL_BOX_STYLE}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3 style={{ fontWeight: 900, fontSize: '1.16rem', color: '#0f172a' }}>
                ➕ Yangi guruh yaratish
              </h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setGroupModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateGroup} noValidate>
              <div className="modal-body">
                {groupError && <div className="alert alert-danger">{groupError}</div>}

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Guruh nomi *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Guruh nomi"
                      value={groupForm.name}
                      onChange={(e) => {
                        setGroupForm((p) => ({ ...p, name: e.target.value }));
                        if (groupError) setGroupError('');
                      }}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Yosh oralig‘i</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Masalan: 3 - 4 yosh"
                      value={groupForm.ageRange}
                      onChange={(e) =>
                        setGroupForm((p) => ({ ...p, ageRange: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Tarbiyachi</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="F.I.Sh. (ixtiyoriy)"
                      value={groupForm.teacher}
                      onChange={(e) =>
                        setGroupForm((p) => ({ ...p, teacher: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Yordamchi (enaga)</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="F.I.Sh. (ixtiyoriy)"
                      value={groupForm.assistant}
                      onChange={(e) =>
                        setGroupForm((p) => ({ ...p, assistant: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Xona</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Masalan: 1-xona"
                      value={groupForm.room}
                      onChange={(e) => setGroupForm((p) => ({ ...p, room: e.target.value }))}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Sig‘imi (bola soni)</label>
                    <input
                      type="number"
                      min="1"
                      className="form-input"
                      placeholder="Masalan: 15"
                      value={groupForm.capacity}
                      onChange={(e) =>
                        setGroupForm((p) => ({ ...p, capacity: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Oylik to‘lov (so‘m)</label>
                  <input
                    type="number"
                    min="0"
                    step="50000"
                    className="form-input"
                    placeholder="0"
                    value={groupForm.monthlyFee}
                    onChange={(e) =>
                      setGroupForm((p) => ({ ...p, monthlyFee: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setGroupModalOpen(false)}
                >
                  Bekor qilish
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  ✓ Yaratish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}