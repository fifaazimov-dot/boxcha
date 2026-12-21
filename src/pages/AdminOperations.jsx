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
          border: '2px solid #fde68a',
          flexShrink: 0,
        }}
      />
    );
  }

  return (
    <div className="avatar-circle">
      {(child.fullName || '?').trim().charAt(0).toUpperCase()}
    </div>
  );
}

const PAYMENT_METHODS = ['Naqd', 'Click', 'Payme', 'Karta'];
const EXPENSE_CATEGORIES = ['Oziq-ovqat', 'Maosh', 'Kommunal', 'Xo‘jalik', 'Boshqa'];

export default function AdminFinance({
  childrenList = [],
  payments = [],
  expenses = [],
  onAddPayment,
  onDeletePayment,
  onAddExpense,
  onDeleteExpense,
  onSelectChild,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab =
    rawTab === 'expenses' || rawTab === 'debtors' ? rawTab : 'payments';

  const setTab = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  // Qidiruv va filtrlar
  const [paySearch, setPaySearch] = useState('');
  const [payMethodFilter, setPayMethodFilter] = useState('all');
  const [expSearch, setExpSearch] = useState('');
  const [expCatFilter, setExpCatFilter] = useState('all');
  const [debtSearch, setDebtSearch] = useState('');

  // Tasdiqlash va xabarnoma
  const [confirmDeletePayId, setConfirmDeletePayId] = useState(null);
  const [confirmDeleteExpId, setConfirmDeleteExpId] = useState(null);
  const [notice, setNotice] = useState('');

  // To'lov modali
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [payError, setPayError] = useState('');
  const [payForm, setPayForm] = useState({
    childId: '',
    amount: '',
    method: 'Naqd',
    month: '',
    date: new Date().toISOString().slice(0, 10),
    note: '',
  });

  // Chiqim modali
  const [expModalOpen, setExpModalOpen] = useState(false);
  const [expError, setExpError] = useState('');
  const [expForm, setExpForm] = useState({
    title: '',
    category: 'Oziq-ovqat',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    note: '',
  });

  const showNotice = (text) => {
    setNotice(text);
    setTimeout(() => setNotice(''), 3000);
  };

  // Umumiy hisob-kitoblar
  const totalIncome = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const kassaBalance = totalIncome - totalExpenses;
  const debtors = childrenList.filter((c) => Number(c.debt || 0) > 0);
  const totalDebt = debtors.reduce((sum, c) => sum + Number(c.debt || 0), 0);

  // Filtrlangan ro'yxatlar
  const filteredPayments = payments.filter((p) => {
    const q = paySearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (p.childName || '').toLowerCase().includes(q) ||
      (p.groupName || '').toLowerCase().includes(q) ||
      (p.month || '').toLowerCase().includes(q) ||
      (p.note || '').toLowerCase().includes(q);
    const matchesMethod = payMethodFilter === 'all' || p.method === payMethodFilter;
    return matchesSearch && matchesMethod;
  });

  const filteredExpenses = expenses.filter((e) => {
    const q = expSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (e.title || '').toLowerCase().includes(q) ||
      (e.category || '').toLowerCase().includes(q) ||
      (e.note || '').toLowerCase().includes(q);
    const matchesCat = expCatFilter === 'all' || e.category === expCatFilter;
    return matchesSearch && matchesCat;
  });

  const filteredDebtors = debtors.filter((c) => {
    const q = debtSearch.trim().toLowerCase();
    return (
      !q ||
      (c.fullName || '').toLowerCase().includes(q) ||
      (c.parentName || '').toLowerCase().includes(q) ||
      (c.parentPhone || '').toLowerCase().includes(q) ||
      (c.groupName || '').toLowerCase().includes(q)
    );
  });

  // To'lov modalini ochish
  const openPaymentModal = (prefillChild = null) => {
    setPayError('');
    setPayForm({
      childId: prefillChild ? prefillChild.id : '',
      amount:
        prefillChild && Number(prefillChild.debt || 0) > 0
          ? String(prefillChild.debt)
          : '',
      method: 'Naqd',
      month: '',
      date: new Date().toISOString().slice(0, 10),
      note: '',
    });
    setPayModalOpen(true);
  };

  const handlePayChildChange = (childId) => {
    const found = childrenList.find((c) => c.id === childId);
    setPayForm((prev) => ({
      ...prev,
      childId,
      amount:
        found && Number(found.debt || 0) > 0 ? String(found.debt) : prev.amount,
    }));
    if (payError) setPayError('');
  };

  const handleCreatePayment = (e) => {
    e.preventDefault();
    setPayError('');

    const selectedChild = childrenList.find((c) => c.id === payForm.childId);
    if (!selectedChild) {
      setPayError('Bolani tanlang.');
      return;
    }

    const amount = Number(payForm.amount);
    if (!payForm.amount || Number.isNaN(amount) || amount <= 0) {
      setPayError('To‘lov summasini 0 dan katta qilib kiriting.');
      return;
    }

    onAddPayment &&
      onAddPayment({
        id: `pay-${Date.now()}`,
        childId: selectedChild.id,
        childName: selectedChild.fullName,
        groupName: selectedChild.groupName || 'Biriktirilmagan',
        amount,
        method: payForm.method,
        month: payForm.month.trim(),
        date: payForm.date || new Date().toISOString().slice(0, 10),
        note: payForm.note.trim(),
      });

    setPayModalOpen(false);
    showNotice('✓ To‘lov saqlandi!');
  };

  // Chiqim modalini ochish
  const openExpenseModal = () => {
    setExpError('');
    setExpForm({
      title: '',
      category: 'Oziq-ovqat',
      amount: '',
      date: new Date().toISOString().slice(0, 10),
      note: '',
    });
    setExpModalOpen(true);
  };

  const handleCreateExpense = (e) => {
    e.preventDefault();
    setExpError('');

    if (!expForm.title.trim()) {
      setExpError('Chiqim nomini kiriting.');
      return;
    }

    const amount = Number(expForm.amount);
    if (!expForm.amount || Number.isNaN(amount) || amount <= 0) {
      setExpError('Chiqim summasini 0 dan katta qilib kiriting.');
      return;
    }

    onAddExpense &&
      onAddExpense({
        id: `exp-${Date.now()}`,
        title: expForm.title.trim(),
        category: expForm.category,
        amount,
        date: expForm.date || new Date().toISOString().slice(0, 10),
        note: expForm.note.trim(),
      });

    setExpModalOpen(false);
    showNotice('✓ Chiqim saqlandi!');
  };

  const handleConfirmDeletePayment = (paymentId) => {
    onDeletePayment && onDeletePayment(paymentId);
    setConfirmDeletePayId(null);
    showNotice('✓ To‘lov o‘chirildi.');
  };

  const handleConfirmDeleteExpense = (expenseId) => {
    onDeleteExpense && onDeleteExpense(expenseId);
    setConfirmDeleteExpId(null);
    showNotice('✓ Chiqim o‘chirildi.');
  };

  const allMethods = [
    ...new Set([...PAYMENT_METHODS, ...payments.map((p) => p.method).filter(Boolean)]),
  ];
  const allCategories = [
    ...new Set([...EXPENSE_CATEGORIES, ...expenses.map((e) => e.category).filter(Boolean)]),
  ];

  return (
    <div>
      <div className="panel-header">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>
          {activeTab === 'payments' && '💳 To‘lovlar'}
          {activeTab === 'expenses' && '📉 Chiqimlar'}
          {activeTab === 'debtors' && '⚠️ Qarzdorlar'}
        </h1>

        <div className="toolbar">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => openPaymentModal(null)}
          >
            ➕ To‘lov qo‘shish
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={openExpenseModal}
          >
            ➕ Chiqim qo‘shish
          </button>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'payments' ? 'active' : ''}`}
          onClick={() => setTab('payments')}
        >
          💳 To‘lovlar ({payments.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'expenses' ? 'active' : ''}`}
          onClick={() => setTab('expenses')}
        >
          📉 Chiqimlar ({expenses.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'debtors' ? 'active' : ''}`}
          onClick={() => setTab('debtors')}
        >
          ⚠️ Qarzdorlar ({debtors.length})
        </button>
      </div>

      {notice && <div className="alert alert-success">{notice}</div>}

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Jami tushum</span>
            <div className="kpi-icon">📈</div>
          </div>
          <div className="kpi-value nowrap" style={{ color: 'var(--success)' }}>
            {totalIncome.toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            {payments.length} ta to‘lov
          </span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Jami chiqim</span>
            <div className="kpi-icon">📉</div>
          </div>
          <div className="kpi-value nowrap" style={{ color: 'var(--danger)' }}>
            {totalExpenses.toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            {expenses.length} ta chiqim
          </span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Kassa balansi</span>
            <div className="kpi-icon">💰</div>
          </div>
          <div
            className="kpi-value nowrap"
            style={{ color: kassaBalance >= 0 ? 'var(--secondary)' : 'var(--danger)' }}
          >
            {kassaBalance.toLocaleString('uz-UZ')} so‘m
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Umumiy qarzdorlik</span>
            <div className="kpi-icon">⚠️</div>
          </div>
          <div className="kpi-value nowrap" style={{ color: 'var(--danger)' }}>
            {totalDebt.toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--danger)', fontWeight: 700 }}>
            {debtors.length} nafar bola
          </span>
        </div>
      </div>

      {/* TO'LOVLAR */}
      {activeTab === 'payments' && (
        <div className="panel-card">
          <div className="panel-header">
            <div className="toolbar" style={{ flex: 1 }}>
              <input
                type="text"
                className="search-input"
                style={{ maxWidth: '280px' }}
                placeholder="Bola, guruh yoki izoh..."
                value={paySearch}
                onChange={(e) => setPaySearch(e.target.value)}
              />

              <select
                className="form-select"
                style={{ width: 'auto', minWidth: '150px' }}
                value={payMethodFilter}
                onChange={(e) => setPayMethodFilter(e.target.value)}
              >
                <option value="all">Barcha usullar</option>
                {allMethods.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {payments.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">💳</div>
              <div className="empty-state-title">Hozircha to‘lovlar kiritilmagan</div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ marginTop: '12px' }}
                onClick={() => openPaymentModal(null)}
              >
                ➕ To‘lov qo‘shish
              </button>
            </div>
          ) : filteredPayments.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">Filtr bo‘yicha to‘lov topilmadi</div>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Bola</th>
                    <th>Guruh</th>
                    <th>Summa</th>
                    <th>Usul</th>
                    <th>Oy</th>
                    <th>Sana</th>
                    <th>Izoh</th>
                    <th>Amal</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((pay) => (
                    <tr key={pay.id}>
                      <td>
                        <strong>{pay.childName}</strong>
                      </td>
                      <td>{pay.groupName || 'Biriktirilmagan'}</td>
                      <td className="nowrap">
                        <strong style={{ color: 'var(--success)' }}>
                          +{Number(pay.amount || 0).toLocaleString('uz-UZ')} so‘m
                        </strong>
                      </td>
                      <td>{pay.method}</td>
                      <td className="nowrap">{pay.month || '—'}</td>
                      <td className="nowrap">{pay.date}</td>
                      <td>{pay.note || '—'}</td>
                      <td>
                        {confirmDeletePayId === pay.id ? (
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleConfirmDeletePayment(pay.id)}
                            >
                              Ha
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => setConfirmDeletePayId(null)}
                            >
                              Yo‘q
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            title="To‘lovni o‘chirish"
                            onClick={() => setConfirmDeletePayId(pay.id)}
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
      )}

      {/* CHIQIMLAR */}
      {activeTab === 'expenses' && (
        <div className="panel-card">
          <div className="panel-header">
            <div className="toolbar" style={{ flex: 1 }}>
              <input
                type="text"
                className="search-input"
                style={{ maxWidth: '280px' }}
                placeholder="Chiqim nomi yoki izoh..."
                value={expSearch}
                onChange={(e) => setExpSearch(e.target.value)}
              />

              <select
                className="form-select"
                style={{ width: 'auto', minWidth: '160px' }}
                value={expCatFilter}
                onChange={(e) => setExpCatFilter(e.target.value)}
              >
                <option value="all">Barcha bo‘limlar</option>
                {allCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {expenses.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📉</div>
              <div className="empty-state-title">Hozircha chiqimlar kiritilmagan</div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ marginTop: '12px' }}
                onClick={openExpenseModal}
              >
                ➕ Chiqim qo‘shish
              </button>
            </div>
          ) : filteredExpenses.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">Filtr bo‘yicha chiqim topilmadi</div>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Nomi</th>
                    <th>Bo‘lim</th>
                    <th>Summa</th>
                    <th>Sana</th>
                    <th>Izoh</th>
                    <th>Amal</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExpenses.map((exp) => (
                    <tr key={exp.id}>
                      <td>
                        <strong>{exp.title}</strong>
                      </td>
                      <td>{exp.category}</td>
                      <td className="nowrap">
                        <strong style={{ color: 'var(--danger)' }}>
                          -{Number(exp.amount || 0).toLocaleString('uz-UZ')} so‘m
                        </strong>
                      </td>
                      <td className="nowrap">{exp.date}</td>
                      <td>{exp.note || '—'}</td>
                      <td>
                        {confirmDeleteExpId === exp.id ? (
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleConfirmDeleteExpense(exp.id)}
                            >
                              Ha
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => setConfirmDeleteExpId(null)}
                            >
                              Yo‘q
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            title="Chiqimni o‘chirish"
                            onClick={() => setConfirmDeleteExpId(exp.id)}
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
      )}

      {/* QARZDORLAR */}
      {activeTab === 'debtors' && (
        <div className="panel-card">
          <div className="panel-header">
            <div className="toolbar" style={{ flex: 1 }}>
              <input
                type="text"
                className="search-input"
                style={{ maxWidth: '300px' }}
                placeholder="Bola, ota-ona yoki telefon..."
                value={debtSearch}
                onChange={(e) => setDebtSearch(e.target.value)}
              />
            </div>
          </div>

          {debtors.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">✅</div>
              <div className="empty-state-title">Qarzdor bolalar yo‘q</div>
            </div>
          ) : filteredDebtors.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">Qidiruv bo‘yicha qarzdor topilmadi</div>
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
                    <th>To‘langan</th>
                    <th>Qarz</th>
                    <th>Amal</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDebtors.map((child) => (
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
                      <td>{child.groupName || 'Biriktirilmagan'}</td>
                      <td>{child.parentName}</td>
                      <td className="phone-cell">{child.parentPhone}</td>
                      <td className="nowrap">
                        {Number(child.monthlyFee || 0).toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td className="nowrap" style={{ color: 'var(--success)', fontWeight: 700 }}>
                        {Number(child.paidAmount || 0).toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td className="nowrap">
                        <span className="badge badge-danger">
                          {Number(child.debt || 0).toLocaleString('uz-UZ')} so‘m
                        </span>
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => openPaymentModal(child)}
                        >
                          💳 To‘lov
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TO'LOV QO'SHISH MODALI */}
      {payModalOpen && (
        <div className="modal-backdrop" onClick={() => setPayModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontWeight: 900, fontSize: '1.16rem' }}>
                ➕ Yangi to‘lov qo‘shish
              </h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setPayModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePayment} noValidate>
              <div className="modal-body">
                {payError && <div className="alert alert-danger">{payError}</div>}

                {childrenList.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-state-icon">👶</div>
                    <div className="empty-state-title">Avval bola qo‘shing</div>
                  </div>
                ) : (
                  <>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Bola *</label>
                        <select
                          className="form-select"
                          value={payForm.childId}
                          onChange={(e) => handlePayChildChange(e.target.value)}
                        >
                          <option value="">Bolani tanlang</option>
                          {childrenList.map((child) => (
                            <option key={child.id} value={child.id}>
                              {child.fullName}
                              {Number(child.debt || 0) > 0
                                ? ` (Qarz: ${Number(child.debt).toLocaleString('uz-UZ')} so‘m)`
                                : ''}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Summa (so‘m) *</label>
                        <input
                          type="number"
                          min="1"
                          step="10000"
                          className="form-input"
                          placeholder="0"
                          value={payForm.amount}
                          onChange={(e) =>
                            setPayForm((p) => ({ ...p, amount: e.target.value }))
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">To‘lov usuli</label>
                        <select
                          className="form-select"
                          value={payForm.method}
                          onChange={(e) =>
                            setPayForm((p) => ({ ...p, method: e.target.value }))
                          }
                        >
                          {PAYMENT_METHODS.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Sana</label>
                        <input
                          type="date"
                          className="form-input"
                          value={payForm.date}
                          onChange={(e) =>
                            setPayForm((p) => ({ ...p, date: e.target.value }))
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Qaysi oy uchun</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Masalan: Dekabr 2026"
                          value={payForm.month}
                          onChange={(e) =>
                            setPayForm((p) => ({ ...p, month: e.target.value }))
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Izoh</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Ixtiyoriy izoh..."
                          value={payForm.note}
                          onChange={(e) =>
                            setPayForm((p) => ({ ...p, note: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setPayModalOpen(false)}
                >
                  Bekor qilish
                </button>
                {childrenList.length > 0 && (
                  <button type="submit" className="btn btn-primary btn-sm">
                    ✓ Saqlash
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHIQIM QO'SHISH MODALI */}
      {expModalOpen && (
        <div className="modal-backdrop" onClick={() => setExpModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontWeight: 900, fontSize: '1.16rem' }}>
                ➕ Yangi chiqim qo‘shish
              </h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setExpModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateExpense} noValidate>
              <div className="modal-body">
                {expError && <div className="alert alert-danger">{expError}</div>}

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Chiqim nomi *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Masalan: Meva-sabzavot xaridi"
                      value={expForm.title}
                      onChange={(e) =>
                        setExpForm((p) => ({ ...p, title: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Bo‘lim</label>
                    <select
                      className="form-select"
                      value={expForm.category}
                      onChange={(e) =>
                        setExpForm((p) => ({ ...p, category: e.target.value }))
                      }
                    >
                      {EXPENSE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Summa (so‘m) *</label>
                    <input
                      type="number"
                      min="1"
                      step="10000"
                      className="form-input"
                      placeholder="0"
                      value={expForm.amount}
                      onChange={(e) =>
                        setExpForm((p) => ({ ...p, amount: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Sana</label>
                    <input
                      type="date"
                      className="form-input"
                      value={expForm.date}
                      onChange={(e) =>
                        setExpForm((p) => ({ ...p, date: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Izoh</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ixtiyoriy izoh..."
                    value={expForm.note}
                    onChange={(e) =>
                      setExpForm((p) => ({ ...p, note: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setExpModalOpen(false)}
                >
                  Bekor qilish
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  ✓ Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}