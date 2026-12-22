import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const PAYMENT_METHODS = ['Naqd', 'Click', 'Payme', 'Karta'];
const EXPENSE_CATEGORIES = ['Oziq-ovqat', 'Maosh', 'Kommunal', 'Xo‘jalik', 'Boshqa'];

// Taxminiy oylik maoshlar jadvali (so'mda) — istalgan qiymatni o'zgartirib saqlashingiz mumkin
const ESTIMATED_SALARIES = [
  { id: 'sal-lead', role: 'Katta tarbiyachi', min: 4000000, max: 5500000, suggested: 4500000 },
  { id: 'sal-teacher', role: 'Tarbiyachi', min: 3000000, max: 4200000, suggested: 3500000 },
  { id: 'sal-assistant', role: 'Enaga (yordamchi)', min: 2000000, max: 2800000, suggested: 2300000 },
  { id: 'sal-english', role: 'Ingliz tili o‘qituvchisi', min: 3500000, max: 5000000, suggested: 4000000 },
  { id: 'sal-logoped', role: 'Logoped / Psixolog', min: 3500000, max: 5500000, suggested: 4200000 },
  { id: 'sal-music', role: 'Musiqa va sport ustoz', min: 2800000, max: 4000000, suggested: 3200000 },
  { id: 'sal-cook', role: 'Oshpaz', min: 2600000, max: 3800000, suggested: 3000000 },
  { id: 'sal-nurse', role: 'Hamshira', min: 2400000, max: 3500000, suggested: 2800000 },
  { id: 'sal-guard', role: 'Qorovul / Xo‘jalik xodimi', min: 1800000, max: 2500000, suggested: 2100000 },
];

// Tezkor taxminiy chiqim shablonlari (bosilganda modal to'ldirilgan holda ochiladi)
const EXPENSE_TEMPLATES = [
  { title: 'Oylik oziq-ovqat xaridi (taxminiy)', category: 'Oziq-ovqat', amount: 2500000 },
  { title: 'Kommunal to‘lovlar (elektr, gaz, suv)', category: 'Kommunal', amount: 1200000 },
  { title: 'Xo‘jalik va gigiyena mollari', category: 'Xo‘jalik', amount: 650000 },
  { title: 'Internet va aloqa xizmati', category: 'Kommunal', amount: 250000 },
  { title: 'Ustozlar oylik maoshi (taxminiy)', category: 'Maosh', amount: 3500000 },
];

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

const MODAL_BOX_STYLE = {
  background: '#ffffff',
  color: '#0f172a',
  width: '100%',
  maxWidth: '640px',
  maxHeight: '90vh',
  borderRadius: '20px',
  overflowY: 'auto',
  boxShadow: '0 22px 55px rgba(0, 0, 0, 0.28)',
};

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

export default function AdminFinance({
  childrenList = [],
  staff = [],
  payments = [],
  expenses = [],
  onAddPayment,
  onDeletePayment,
  onAddExpense,
  onDeleteExpense,
  onSelectChild,
  onOpenAddChild,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab = ['payments', 'debtors', 'kassa', 'expenses'].includes(rawTab)
    ? rawTab
    : 'payments';

  const setTab = (tabName) => {
    setConfirmDeletePayId(null);
    setConfirmDeleteExpId(null);
    setSearchParams({ tab: tabName });
  };

  // Qidiruv va filtrlar
  const [paySearch, setPaySearch] = useState('');
  const [payMethodFilter, setPayMethodFilter] = useState('all');
  const [expSearch, setExpSearch] = useState('');
  const [expCatFilter, setExpCatFilter] = useState('all');
  const [debtSearch, setDebtSearch] = useState('');
  const [kassaTypeFilter, setKassaTypeFilter] = useState('all');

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

  useEffect(() => {
    if (!payModalOpen && !expModalOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setPayModalOpen(false);
        setExpModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [payModalOpen, expModalOpen]);

  // Asosiy moliyaviy ko'rsatkichlar
  const totalIncome = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const kassaBalance = totalIncome - totalExpenses;
  const debtors = childrenList.filter((c) => Number(c.debt || 0) > 0);
  const totalDebt = debtors.reduce((sum, c) => sum + Number(c.debt || 0), 0);

  // Ustozlar oylik fondi (kiritilgan xodimlar bo'lsa haqiqiy, bo'lmasa taxminiy)
  const actualStaffPayroll = staff.reduce((sum, s) => sum + Number(s.salary || 0), 0);
  const estimatedPayrollSample = ESTIMATED_SALARIES.reduce((sum, s) => sum + s.suggested, 0);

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

  // Kassa daftari (barcha kirim va chiqimlar birlashgan)
  const kassaTransactions = [
    ...payments.map((p) => ({
      id: `in-${p.id}`,
      type: 'in',
      title: p.childName || 'To‘lov',
      detail: `${p.groupName || 'Biriktirilmagan'} • ${p.method || 'Naqd'}${
        p.month ? ` • ${p.month}` : ''
      }`,
      amount: Number(p.amount || 0),
      date: p.date || '',
    })),
    ...expenses.map((e) => ({
      id: `out-${e.id}`,
      type: 'out',
      title: e.title || 'Chiqim',
      detail: `${e.category || 'Boshqa'}${e.note ? ` • ${e.note}` : ''}`,
      amount: Number(e.amount || 0),
      date: e.date || '',
    })),
  ]
    .filter((tr) => kassaTypeFilter === 'all' || tr.type === kassaTypeFilter)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  // To'lov usullari va chiqim bo'limlari bo'yicha ulushlar
  const allMethods = [
    ...new Set([...PAYMENT_METHODS, ...payments.map((p) => p.method).filter(Boolean)]),
  ];
  const paymentByMethod = allMethods.map((method) => {
    const sum = payments
      .filter((p) => p.method === method)
      .reduce((acc, p) => acc + Number(p.amount || 0), 0);
    const percent = totalIncome > 0 ? Math.round((sum / totalIncome) * 100) : 0;
    return { method, sum, percent };
  });

  const allCategories = [
    ...new Set([...EXPENSE_CATEGORIES, ...expenses.map((e) => e.category).filter(Boolean)]),
  ];
  const expenseByCategory = allCategories.map((cat) => {
    const sum = expenses
      .filter((e) => e.category === cat)
      .reduce((acc, e) => acc + Number(e.amount || 0), 0);
    const percent = totalExpenses > 0 ? Math.round((sum / totalExpenses) * 100) : 0;
    return { category: cat, sum, percent };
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
        id: `pay-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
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

  // Chiqim modalini ochish (oddiy yoki tayyor shablon bilan)
  const openExpenseModal = (template = null) => {
    setExpError('');
    setExpForm({
      title: template ? template.title : '',
      category: template ? template.category : 'Oziq-ovqat',
      amount: template && template.amount ? String(template.amount) : '',
      date: new Date().toISOString().slice(0, 10),
      note: template && template.note ? template.note : '',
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
        id: `exp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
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

  const triggerAddChildFromModal = () => {
    setPayModalOpen(false);
    onOpenAddChild && onOpenAddChild();
  };

  return (
    <div>
      <div className="panel-header">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>
          {activeTab === 'payments' && '💳 To‘lovlar'}
          {activeTab === 'debtors' && '⚠️ Qarzdorlar'}
          {activeTab === 'kassa' && '💰 Kassa'}
          {activeTab === 'expenses' && '📉 Chiqim rasxodlar'}
        </h1>

        <div className="toolbar">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onOpenAddChild && onOpenAddChild()}
          >
            ➕ Bola qo‘shish
          </button>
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
            onClick={() => openExpenseModal(null)}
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
          className={`tab-btn ${activeTab === 'debtors' ? 'active' : ''}`}
          onClick={() => setTab('debtors')}
        >
          ⚠️ Qarzdorlar ({debtors.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'kassa' ? 'active' : ''}`}
          onClick={() => setTab('kassa')}
        >
          💰 Kassa
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'expenses' ? 'active' : ''}`}
          onClick={() => setTab('expenses')}
        >
          📉 Chiqim rasxodlar ({expenses.length})
        </button>
      </div>

      {notice && <div className="alert alert-success">{notice}</div>}

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Jami tushum</span>
            <div className="kpi-icon">📈</div>
          </div>
          <div className="kpi-value nowrap" style={{ color: 'var(--success)', whiteSpace: 'nowrap' }}>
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
          <div className="kpi-value nowrap" style={{ color: 'var(--danger)', whiteSpace: 'nowrap' }}>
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
            style={{
              color: kassaBalance >= 0 ? 'var(--secondary)' : 'var(--danger)',
              whiteSpace: 'nowrap',
            }}
          >
            {kassaBalance.toLocaleString('uz-UZ')} so‘m
          </div>
          <span className="nowrap" style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            Qarz: {totalDebt.toLocaleString('uz-UZ')} so‘m
          </span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">
              {actualStaffPayroll > 0 ? 'Ustozlar oylik fondi' : 'Taxminiy oylik fondi'}
            </span>
            <div className="kpi-icon">👩‍🏫</div>
          </div>
          <div className="kpi-value nowrap" style={{ whiteSpace: 'nowrap' }}>
            ~{(actualStaffPayroll > 0 ? actualStaffPayroll : estimatedPayrollSample).toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            {staff.length > 0 ? `${staff.length} nafar xodim` : '9 ta lavozim bo‘yicha'}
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
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                {childrenList.length === 0 && (
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onOpenAddChild && onOpenAddChild()}
                  >
                    ➕ Avval bola qo‘shish
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => openPaymentModal(null)}
                >
                  ➕ To‘lov qo‘shish
                </button>
              </div>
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
                      <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                        <strong style={{ color: 'var(--success)' }}>
                          +{Number(pay.amount || 0).toLocaleString('uz-UZ')} so‘m
                        </strong>
                      </td>
                      <td>{pay.method}</td>
                      <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>{pay.month || '—'}</td>
                      <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>{pay.date}</td>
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
              {childrenList.length === 0 && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: '12px' }}
                  onClick={() => onOpenAddChild && onOpenAddChild()}
                >
                  ➕ Bola qo‘shish
                </button>
              )}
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
                      <td>{child.parentName || '—'}</td>
                      <td className="phone-cell" style={{ whiteSpace: 'nowrap' }}>
                        {child.parentPhone || '—'}
                      </td>
                      <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                        {Number(child.monthlyFee || 0).toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td className="nowrap" style={{ whiteSpace: 'nowrap', color: 'var(--success)', fontWeight: 700 }}>
                        {Number(child.paidAmount || 0).toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>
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

      {/* KASSA */}
      {activeTab === 'kassa' && (
        <>
          <div className="grid-2" style={{ marginBottom: '20px' }}>
            <div className="panel-card" style={{ marginBottom: 0 }}>
              <div className="panel-header">
                <h3 className="panel-title">💳 Kirim (to‘lov turlari bo‘yicha)</h3>
              </div>

              {payments.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-title">Hozircha kirim yo‘q</div>
                </div>
              ) : (
                paymentByMethod.map((item) => (
                  <div key={item.method} className="bar-row">
                    <div className="bar-label-row">
                      <span>{item.method}</span>
                      <span className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                        {item.sum.toLocaleString('uz-UZ')} so‘m ({item.percent}%)
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${item.percent}%`, background: 'var(--secondary)' }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="panel-card" style={{ marginBottom: 0 }}>
              <div className="panel-header">
                <h3 className="panel-title">📉 Chiqim (bo‘limlar bo‘yicha)</h3>
              </div>

              {expenses.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-title">Hozircha chiqim yo‘q</div>
                </div>
              ) : (
                expenseByCategory.map((item) => (
                  <div key={item.category} className="bar-row">
                    <div className="bar-label-row">
                      <span>{item.category}</span>
                      <span className="nowrap" style={{ whiteSpace: 'nowrap' }}>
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
              <h3 className="panel-title">📒 Kassa daftari ({kassaTransactions.length})</h3>
              <select
                className="form-select"
                style={{ width: 'auto', minWidth: '150px' }}
                value={kassaTypeFilter}
                onChange={(e) => setKassaTypeFilter(e.target.value)}
              >
                <option value="all">Barchasi</option>
                <option value="in">Faqat kirim (+)</option>
                <option value="out">Faqat chiqim (-)</option>
              </select>
            </div>

            {kassaTransactions.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">💰</div>
                <div className="empty-state-title">Kassa harakatlari hali yo‘q</div>
                <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => openPaymentModal(null)}
                  >
                    ➕ Kirim qo‘shish
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => openExpenseModal(null)}
                  >
                    ➕ Chiqim qo‘shish
                  </button>
                </div>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Sana</th>
                      <th>Turi</th>
                      <th>Nomi</th>
                      <th>Tafsilot</th>
                      <th>Summa</th>
                    </tr>
                  </thead>
                  <tbody>
                    {kassaTransactions.map((tr) => (
                      <tr key={tr.id}>
                        <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                          {tr.date || '—'}
                        </td>
                        <td>
                          {tr.type === 'in' ? (
                            <span className="badge badge-success">Kirim</span>
                          ) : (
                            <span className="badge badge-danger">Chiqim</span>
                          )}
                        </td>
                        <td>
                          <strong>{tr.title}</strong>
                        </td>
                        <td>{tr.detail}</td>
                        <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                          <strong
                            style={{
                              color: tr.type === 'in' ? 'var(--success)' : 'var(--danger)',
                            }}
                          >
                            {tr.type === 'in' ? '+' : '-'}
                            {tr.amount.toLocaleString('uz-UZ')} so‘m
                          </strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">👩‍🏫 Ustozlarning taxminiy oyliklari</h3>
              {actualStaffPayroll > 0 && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    openExpenseModal({
                      title: 'Ustozlar oylik maoshi (jami)',
                      category: 'Maosh',
                      amount: actualStaffPayroll,
                      note: `${staff.length} nafar xodim uchun`,
                    })
                  }
                >
                  Jami oylikni chiqimga yozish
                </button>
              )}
            </div>

            {staff.length > 0 && (
              <div className="table-wrapper" style={{ marginBottom: '20px' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Xodim</th>
                      <th>Lavozimi</th>
                      <th>Belgilangan oylik</th>
                      <th>Amal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {staff.map((person) => (
                      <tr key={person.id}>
                        <td>
                          <strong>{person.fullName}</strong>
                        </td>
                        <td>{person.role || '—'}</td>
                        <td className="nowrap" style={{ whiteSpace: 'nowrap', fontWeight: 800 }}>
                          {Number(person.salary || 0) > 0
                            ? `${Number(person.salary).toLocaleString('uz-UZ')} so‘m`
                            : 'Kiritilmagan'}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() =>
                              openExpenseModal({
                                title: `${person.fullName} — oylik maosh`,
                                category: 'Maosh',
                                amount: Number(person.salary || 0) || 3500000,
                                note: person.role || '',
                              })
                            }
                          >
                            📉 Chiqimga qo‘shish
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Lavozim</th>
                    <th>Taxminiy oraliq</th>
                    <th>O‘rtacha oylik</th>
                    <th>Amal</th>
                  </tr>
                </thead>
                <tbody>
                  {ESTIMATED_SALARIES.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <strong>{item.role}</strong>
                      </td>
                      <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                        ~{item.min.toLocaleString('uz-UZ')} – {item.max.toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td className="nowrap" style={{ whiteSpace: 'nowrap', fontWeight: 800 }}>
                        ~{item.suggested.toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() =>
                            openExpenseModal({
                              title: `${item.role} oylik maoshi (taxminiy)`,
                              category: 'Maosh',
                              amount: item.suggested,
                              note: 'Taxminiy hisob-kitob bo‘yicha',
                            })
                          }
                        >
                          📉 Chiqimga qo‘shish
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* CHIQIM RASXODLAR */}
      {activeTab === 'expenses' && (
        <>
          <div className="panel-card">
            <div className="panel-header" style={{ marginBottom: '12px' }}>
              <h3 className="panel-title">⚡ Taxminiy chiqim shablonlari</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {EXPENSE_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.title}
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => openExpenseModal(tpl)}
                >
                  + {tpl.title} (~{tpl.amount.toLocaleString('uz-UZ')} so‘m)
                </button>
              ))}
            </div>
          </div>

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
                  onClick={() => openExpenseModal(null)}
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
                        <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>
                          <strong style={{ color: 'var(--danger)' }}>
                            -{Number(exp.amount || 0).toLocaleString('uz-UZ')} so‘m
                          </strong>
                        </td>
                        <td className="nowrap" style={{ whiteSpace: 'nowrap' }}>{exp.date}</td>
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
        </>
      )}

      {/* TO'LOV QO'SHISH MODALI */}
      {payModalOpen && (
        <div
          className="modal-backdrop"
          style={BACKDROP_STYLE}
          onClick={() => setPayModalOpen(false)}
        >
          <div
            className="modal-box"
            style={MODAL_BOX_STYLE}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3 style={{ fontWeight: 900, fontSize: '1.16rem', color: '#0f172a' }}>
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
                    <div className="empty-state-title">To‘lov uchun avval bola qo‘shing</div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: '12px' }}
                      onClick={triggerAddChildFromModal}
                    >
                      ➕ Bola qo‘shish
                    </button>
                  </div>
                ) : (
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
                        onChange={(e) => {
                          setPayForm((p) => ({ ...p, amount: e.target.value }));
                          if (payError) setPayError('');
                        }}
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
        <div
          className="modal-backdrop"
          style={BACKDROP_STYLE}
          onClick={() => setExpModalOpen(false)}
        >
          <div
            className="modal-box"
            style={MODAL_BOX_STYLE}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3 style={{ fontWeight: 900, fontSize: '1.16rem', color: '#0f172a' }}>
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
                      placeholder="Masalan: Oziq-ovqat xaridi"
                      value={expForm.title}
                      onChange={(e) => {
                        setExpForm((p) => ({ ...p, title: e.target.value }));
                        if (expError) setExpError('');
                      }}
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
                      onChange={(e) => {
                        setExpForm((p) => ({ ...p, amount: e.target.value }));
                        if (expError) setExpError('');
                      }}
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