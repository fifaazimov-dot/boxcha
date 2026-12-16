import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

function ChildAvatar({ child }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (child.photo && !imgFailed) {
    return (
      <img
        src={child.photo}
        alt={child.fullName}
        onError={() => setImgFailed(true)}
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '2px solid #fde68a',
          flexShrink: 0,
        }}
      />
    );
  }

  return <div className="avatar-circle">{child.fullName.charAt(0)}</div>;
}

export default function AdminDashboard({
  childrenList = [],
  groups = [],
  payments = [],
  expenses = [],
  warehouse = [],
  staff = [],
  leads = [],
  onSelectChild,
  onOpenAddChild,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeTab = searchParams.get('tab') === 'stats' ? 'stats' : 'overview';

  const setTab = (tabName) => {
    if (tabName === 'overview') {
      setSearchParams({});
    } else {
      setSearchParams({ tab: tabName });
    }
  };

  const totalIncome = payments.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const kassaBalance = totalIncome - totalExpenses;
  const totalDebt = childrenList.reduce((sum, c) => sum + Number(c.debt || 0), 0);
  const debtors = childrenList.filter((c) => Number(c.debt || 0) > 0);

  const presentCount = childrenList.filter((c) => c.attendanceToday === 'present').length;
  const absentCount = childrenList.length - presentCount;
  const attendancePercent =
    childrenList.length > 0 ? Math.round((presentCount / childrenList.length) * 100) : 0;

  const lowStockItems = warehouse.filter(
    (item) => Number(item.quantity) <= Number(item.minLimit)
  );
  const newLeads = leads.filter((lead) => lead.status === 'Yangi');

  const paymentMethods = ['Naqd', 'Click', 'Payme', 'Karta'];
  const paymentByMethod = paymentMethods.map((method) => {
    const sum = payments
      .filter((p) => p.method === method)
      .reduce((acc, p) => acc + Number(p.amount || 0), 0);
    const percent = totalIncome > 0 ? Math.round((sum / totalIncome) * 100) : 0;
    return { method, sum, percent };
  });

  const expenseCategories = [...new Set(expenses.map((e) => e.category))];
  const expenseByCategory = expenseCategories.map((cat) => {
    const sum = expenses
      .filter((e) => e.category === cat)
      .reduce((acc, e) => acc + Number(e.amount || 0), 0);
    const percent = totalExpenses > 0 ? Math.round((sum / totalExpenses) * 100) : 0;
    return { category: cat, sum, percent };
  });

  const groupStats = groups.map((grp) => {
    const grpChildren = childrenList.filter(
      (c) => c.groupId === grp.id || c.groupName === grp.name
    );
    const grpExpected = grpChildren.reduce((s, c) => s + Number(c.monthlyFee || 0), 0);
    const grpPaid = grpChildren.reduce((s, c) => s + Number(c.paidAmount || 0), 0);
    const grpDebt = grpChildren.reduce((s, c) => s + Number(c.debt || 0), 0);
    const fillPercent =
      grp.capacity > 0 ? Math.min(100, Math.round((grpChildren.length / grp.capacity) * 100)) : 0;

    return {
      ...grp,
      count: grpChildren.length,
      grpExpected,
      grpPaid,
      grpDebt,
      fillPercent,
    };
  });

  return (
    <div>
      <div className="panel-header">
        <div>
          <h1 style={{ fontSize: '1.55rem', fontWeight: 900 }}>
            {activeTab === 'overview'
              ? '🏠 Admin Bosh sahifa'
              : '📊 Bog‘cha statistikasi va tahlil'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            «Quyoshcha Kids» kunlik faoliyat, moliya va guruhlar ko‘rsatkichlari
          </p>
        </div>

        <div className="toolbar">
          <button type="button" className="btn btn-primary btn-sm" onClick={onOpenAddChild}>
            ➕ O‘quvchi qo‘shish
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => navigate('/admin/finance?tab=payments')}
          >
            💳 To‘lov qo‘shish
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => navigate('/admin/children?tab=groups')}
          >
            🏫 Guruh yaratish
          </button>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setTab('overview')}
        >
          🏠 Bosh sahifa
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setTab('stats')}
        >
          📊 Statistika
        </button>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Jami tarbiyalanuvchilar</span>
            <div className="kpi-icon">👶</div>
          </div>
          <div className="kpi-value">{childrenList.length} nafar</div>
          <span style={{ fontSize: '0.82rem', color: 'var(--success)', fontWeight: 700 }}>
            Bugun keldi: {presentCount} ta ({attendancePercent}%)
          </span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Joriy kassa balansi</span>
            <div className="kpi-icon">💰</div>
          </div>
          <div className="kpi-value" style={{ color: 'var(--secondary)' }}>
            {kassaBalance.toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            Tushum: {totalIncome.toLocaleString('uz-UZ')} so‘m
          </span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Umumiy qarzdorlik</span>
            <div className="kpi-icon">⚠️</div>
          </div>
          <div className="kpi-value" style={{ color: 'var(--danger)' }}>
            {totalDebt.toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--danger)', fontWeight: 700 }}>
            {debtors.length} nafar qarzdor bola
          </span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Chiqim (Rasxodlar)</span>
            <div className="kpi-icon">📉</div>
          </div>
          <div className="kpi-value">{totalExpenses.toLocaleString('uz-UZ')} so‘m</div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            Xodimlar soni: {staff.length} nafar
          </span>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <>
          <div className="grid-2" style={{ marginBottom: '22px' }}>
            <div className="panel-card" style={{ marginBottom: 0 }}>
              <div className="panel-header">
                <h3 className="panel-title">🏫 Guruhlar to‘lganligi</h3>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => navigate('/admin/children?tab=groups')}
                >
                  Barchasi →
                </button>
              </div>

              {groupStats.map((grp) => (
                <div key={grp.id} className="bar-row">
                  <div className="bar-label-row">
                    <span>
                      {grp.name} ({grp.ageRange})
                    </span>
                    <span>
                      {grp.count} / {grp.capacity} bola ({grp.fillPercent}%)
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${grp.fillPercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="panel-card" style={{ marginBottom: 0 }}>
              <div className="panel-header">
                <h3 className="panel-title">🔔 Tezkor bildirishnomalar</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: newLeads.length > 0 ? 'var(--warning-bg)' : '#f8fafc',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                      📩 Yangi qabul arizalari: {newLeads.length} ta
                    </strong>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Saytdan yuborilgan ota-onalar so‘rovlari
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => navigate('/admin/operations?tab=telegram')}
                  >
                    Ko‘rish
                  </button>
                </div>

                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: lowStockItems.length > 0 ? 'var(--danger-bg)' : '#f8fafc',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                      📦 Skladda kam qolgan mahsulotlar: {lowStockItems.length} ta
                    </strong>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {lowStockItems.length > 0
                        ? lowStockItems.map((i) => i.name).join(', ')
                        : 'Barcha mahsulotlar zaxirasi yetarli'}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => navigate('/admin/operations?tab=warehouse')}
                  >
                    Sklad
                  </button>
                </div>

                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'var(--info-bg)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                      📋 Bugungi davomat: {presentCount} keldi / {absentCount} kelmadi
                    </strong>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Davomatni guruhlar kesimida belgilash
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => navigate('/admin/children?tab=attendance')}
                  >
                    Davomat
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">
                👶 Tarbiyalanuvchilar (batafsil ma’lumot uchun bola ustiga bosing)
              </h3>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => navigate('/admin/children?tab=children')}
              >
                To‘liq ro‘yxat ({childrenList.length}) →
              </button>
            </div>

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Bola F.I.Sh.</th>
                    <th>Guruh</th>
                    <th>Ota-ona</th>
                    <th>Telefon</th>
                    <th>To‘lov holati</th>
                    <th>Bugun</th>
                  </tr>
                </thead>
                <tbody>
                  {childrenList.slice(0, 8).map((child) => (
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
                      <td>
                        <span className="badge badge-info">{child.groupName}</span>
                      </td>
                      <td>{child.parentName}</td>
                      <td>{child.parentPhone}</td>
                      <td>
                        {child.debt > 0 ? (
                          <span className="badge badge-danger">
                            Qarz: {Number(child.debt).toLocaleString('uz-UZ')} so‘m
                          </span>
                        ) : (
                          <span className="badge badge-success">To‘langan</span>
                        )}
                      </td>
                      <td>
                        {child.attendanceToday === 'present' ? (
                          <span className="badge badge-success">✓ Keldi</span>
                        ) : (
                          <span className="badge badge-danger">✕ Kelmadi</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">💳 So‘nggi qabul qilingan to‘lovlar</h3>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => navigate('/admin/finance?tab=payments')}
              >
                Barcha to‘lovlar →
              </button>
            </div>

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Tarbiyalanuvchi</th>
                    <th>Guruh</th>
                    <th>Summa</th>
                    <th>To‘lov usuli</th>
                    <th>Sana</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.slice(0, 5).map((pay) => (
                    <tr key={pay.id}>
                      <td>
                        <strong>{pay.childName}</strong>
                      </td>
                      <td>{pay.groupName}</td>
                      <td>
                        <strong style={{ color: 'var(--success)' }}>
                          +{Number(pay.amount).toLocaleString('uz-UZ')} so‘m
                        </strong>
                      </td>
                      <td>
                        <span className="badge badge-neutral">{pay.method}</span>
                      </td>
                      <td>{pay.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid-2" style={{ marginBottom: '22px' }}>
            <div className="panel-card" style={{ marginBottom: 0 }}>
              <div className="panel-header">
                <h3 className="panel-title">💳 To‘lov turlari bo‘yicha tushum</h3>
              </div>

              {paymentByMethod.map((item) => (
                <div key={item.method} className="bar-row">
                  <div className="bar-label-row">
                    <span>{item.method}</span>
                    <span>
                      {item.sum.toLocaleString('uz-UZ')} so‘m ({item.percent}%)
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${item.percent}%`, background: 'var(--primary)' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="panel-card" style={{ marginBottom: 0 }}>
              <div className="panel-header">
                <h3 className="panel-title">📉 Chiqimlar (Rasxodlar) tarkibi</h3>
              </div>

              {expenseByCategory.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>Hozircha chiqimlar kiritilmagan.</p>
              ) : (
                expenseByCategory.map((item) => (
                  <div key={item.category} className="bar-row">
                    <div className="bar-label-row">
                      <span>{item.category}</span>
                      <span>
                        {item.sum.toLocaleString('uz-UZ')} so‘m ({item.percent}%)
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${item.percent}%`, background: 'var(--danger)' }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">🏫 Guruhlar kesimida moliyaviy va son statistikasi</h3>
            </div>

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Guruh nomi</th>
                    <th>Tarbiyachi</th>
                    <th>Bolalar / Sig‘im</th>
                    <th>Oylik reja</th>
                    <th>To‘langan</th>
                    <th>Qarzdorlik</th>
                  </tr>
                </thead>
                <tbody>
                  {groupStats.map((grp) => (
                    <tr key={grp.id}>
                      <td>
                        <strong>{grp.name}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {grp.ageRange}
                        </div>
                      </td>
                      <td>{grp.teacher}</td>
                      <td>
                        <span className="badge badge-info">
                          {grp.count} / {grp.capacity} nafar
                        </span>
                      </td>
                      <td>{grp.grpExpected.toLocaleString('uz-UZ')} so‘m</td>
                      <td style={{ color: 'var(--success)', fontWeight: 800 }}>
                        {grp.grpPaid.toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td
                        style={{
                          color: grp.grpDebt > 0 ? 'var(--danger)' : 'var(--text-muted)',
                          fontWeight: 800,
                        }}
                      >
                        {grp.grpDebt.toLocaleString('uz-UZ')} so‘m
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}