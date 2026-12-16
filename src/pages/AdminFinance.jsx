import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { sendTelegramMessage } from '../data/telegram';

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
  const activeTab = searchParams.get('tab') || 'payments';

  const setTab = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  // To'lov qo'shish formasi
  const [paymentForm, setPaymentForm] = useState({
    childId: childrenList[0]?.id || '',
    amount: 1800000,
    method: 'Naqd',
    month: 'Dekabr 2026',
    date: new Date().toISOString().slice(0, 10),
    note: '',
  });
  const [paymentMsg, setPaymentMsg] = useState('');
  const [paymentSearch, setPaymentSearch] = useState('');

  // Chiqim (rasxod) qo'shish formasi
  const [expenseForm, setExpenseForm] = useState({
    title: '',
    category: 'Oziq-ovqat',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    responsible: 'Administrator',
    note: '',
  });
  const [expenseMsg, setExpenseMsg] = useState('');

  // Telegram eslatma holati
  const [reminderStatus, setReminderStatus] = useState('');

  // Moliyaviy hisob-kitoblar
  const totalIncome = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const kassaBalance = totalIncome - totalExpenses;

  const debtors = childrenList.filter((c) => Number(c.debt || 0) > 0);
  const totalDebt = debtors.reduce((sum, c) => sum + Number(c.debt || 0), 0);

  const handleSelectChildForPayment = (childId) => {
    const found = childrenList.find((c) => c.id === childId);
    setPaymentForm((prev) => ({
      ...prev,
      childId,
      amount: found
        ? Number(found.debt) > 0
          ? Number(found.debt)
          : Number(found.monthlyFee || 1800000)
        : prev.amount,
    }));
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    const targetChild =
      childrenList.find((c) => c.id === paymentForm.childId) || childrenList[0];
    if (!targetChild) return;

    const numericAmount = Number(paymentForm.amount);
    if (!numericAmount || numericAmount <= 0) return;

    const newPayment = {
      id: `pay-${Date.now()}`,
      childId: targetChild.id,
      childName: targetChild.fullName,
      groupName: targetChild.groupName,
      amount: numericAmount,
      method: paymentForm.method,
      month: paymentForm.month,
      date: paymentForm.date,
      note: paymentForm.note.trim() || 'Oylik to‘lov',
    };

    if (onAddPayment) {
      await onAddPayment(newPayment);
    }

    setPaymentForm((prev) => ({
      ...prev,
      note: '',
    }));
    setPaymentMsg(
      `✓ ${targetChild.fullName} uchun ${numericAmount.toLocaleString('uz-UZ')} so‘m to‘lov qo‘shildi!`
    );
    setTimeout(() => setPaymentMsg(''), 3500);
  };

  const handleQuickPayDebtor = (child) => {
    setPaymentForm({
      childId: child.id,
      amount: Number(child.debt) || Number(child.monthlyFee) || 1800000,
      method: 'Naqd',
      month: 'Dekabr 2026',
      date: new Date().toISOString().slice(0, 10),
      note: 'Qarzdorlik to‘lovi',
    });
    setTab('payments');
  };

  const handleSendDebtorTelegram = async (child) => {
    setReminderStatus('Yuborilmoqda...');
    const text = [
      '⚠️ <b>QARZDORLIK ESLATMASI</b>',
      '',
      `👶 <b>Bola:</b> ${child.fullName}`,
      `🏫 <b>Guruh:</b> ${child.groupName}`,
      `👤 <b>Ota-ona:</b> ${child.parentName} (${child.parentPhone})`,
      `💸 <b>Qarz summasi:</b> ${Number(child.debt).toLocaleString('uz-UZ')} so‘m`,
    ].join('\n');

    const res = await sendTelegramMessage(text);
    if (res && res.ok) {
      setReminderStatus(`✓ ${child.fullName} bo‘yicha eslatma Telegram botga yuborildi!`);
    } else {
      setReminderStatus(
        `⚠️ Telegramga yuborilmadi: ${res?.description || 'Bot sozlamalarini tekshiring'}`
      );
    }
    setTimeout(() => setReminderStatus(''), 4000);
  };

  const handleExpenseSubmit = async (e) => {
    e.preventDefault();
    const numericAmount = Number(expenseForm.amount);
    if (!expenseForm.title.trim() || !numericAmount || numericAmount <= 0) return;

    const newExpense = {
      id: `exp-${Date.now()}`,
      title: expenseForm.title.trim(),
      category: expenseForm.category,
      amount: numericAmount,
      date: expenseForm.date,
      responsible: expenseForm.responsible.trim() || 'Administrator',
      note: expenseForm.note.trim(),
    };

    if (onAddExpense) {
      await onAddExpense(newExpense);
    }

    setExpenseForm({
      title: '',
      category: 'Oziq-ovqat',
      amount: '',
      date: new Date().toISOString().slice(0, 10),
      responsible: 'Administrator',
      note: '',
    });
    setExpenseMsg(
      `✓ «${newExpense.title}» (${numericAmount.toLocaleString('uz-UZ')} so‘m) chiqim qo‘shildi!`
    );
    setTimeout(() => setExpenseMsg(''), 3500);
  };

  const filteredPayments = payments.filter(
    (p) =>
      p.childName.toLowerCase().includes(paymentSearch.toLowerCase()) ||
      p.groupName.toLowerCase().includes(paymentSearch.toLowerCase()) ||
      p.method.toLowerCase().includes(paymentSearch.toLowerCase())
  );

  // Kassa uchun kirim va chiqimlar umumiy tarixi
  const kassaTransactions = [
    ...payments.map((p) => ({
      id: p.id,
      type: 'income',
      title: `${p.childName} (${p.groupName})`,
      subtitle: `${p.method} • ${p.month}`,
      amount: Number(p.amount || 0),
      date: p.date,
    })),
    ...expenses.map((e) => ({
      id: e.id,
      type: 'expense',
      title: e.title,
      subtitle: `${e.category} • ${e.responsible}`,
      amount: Number(e.amount || 0),
      date: e.date,
    })),
  ].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const methodTotals = ['Naqd', 'Click', 'Payme', 'Karta'].map((m) => ({
    method: m,
    total: payments
      .filter((p) => p.method === m)
      .reduce((acc, p) => acc + Number(p.amount || 0), 0),
  }));

  return (
    <div>
      {/* Sahifa sarlavhasi */}
      <div className="panel-header">
        <div>
          <h1 style={{ fontSize: '1.55rem', fontWeight: 900 }}>
            {activeTab === 'payments' && '💳 To‘lovlar boshqaruvi'}
            {activeTab === 'debtors' && '⚠️ Qarzdorlar ro‘yxati'}
            {activeTab === 'kassa' && '💰 Kassa va kirim-chiqim balansi'}
            {activeTab === 'expenses' && '📉 Chiqim (Rasxodlar)'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            To‘lov qabul qilish, qarzdorlarni nazorat qilish, rasxod kiritish va kassa
            hisoboti
          </p>
        </div>
      </div>

      {/* Moliyaviy qisqa KPI */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Jami tushum (Kirim)</span>
            <div className="kpi-icon">📈</div>
          </div>
          <div className="kpi-value" style={{ color: 'var(--success)' }}>
            +{totalIncome.toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            {payments.length} ta to‘lov operatsiyasi
          </span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Jami chiqim (Rasxod)</span>
            <div className="kpi-icon">📉</div>
          </div>
          <div className="kpi-value" style={{ color: 'var(--danger)' }}>
            -{totalExpenses.toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            {expenses.length} ta xarajat yozuvi
          </span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Sof kassa qoldig‘i</span>
            <div className="kpi-icon">💰</div>
          </div>
          <div className="kpi-value" style={{ color: 'var(--secondary)' }}>
            {kassaBalance.toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            Kirim minus chiqim
          </span>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Jami qarzdorlik</span>
            <div className="kpi-icon">⚠️</div>
          </div>
          <div className="kpi-value" style={{ color: 'var(--warning)' }}>
            {totalDebt.toLocaleString('uz-UZ')} so‘m
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--danger)', fontWeight: 700 }}>
            {debtors.length} nafar qarzdor bola
          </span>
        </div>
      </div>

      {/* Tablar */}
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

      {/* 1-TAB: TO'LOVLAR */}
      {activeTab === 'payments' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Yangi to'lov qo'shish */}
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">➕ Yangi to‘lov qo‘shish</h3>
            </div>

            {paymentMsg && <div className="alert alert-success">{paymentMsg}</div>}

            <form onSubmit={handlePaymentSubmit}>
              <div className="form-group">
                <label className="form-label">Tarbiyalanuvchini tanlang *</label>
                <select
                  className="form-select"
                  value={paymentForm.childId}
                  onChange={(e) => handleSelectChildForPayment(e.target.value)}
                  required
                >
                  {childrenList.map((child) => (
                    <option key={child.id} value={child.id}>
                      {child.fullName} — {child.groupName} (Qarz:{' '}
                      {Number(child.debt || 0).toLocaleString('uz-UZ')} so‘m)
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">To‘lov summasi (so‘m) *</label>
                  <input
                    type="number"
                    step="10000"
                    className="form-input"
                    value={paymentForm.amount}
                    onChange={(e) =>
                      setPaymentForm((prev) => ({ ...prev, amount: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">To‘lov usuli</label>
                  <select
                    className="form-select"
                    value={paymentForm.method}
                    onChange={(e) =>
                      setPaymentForm((prev) => ({ ...prev, method: e.target.value }))
                    }
                  >
                    <option value="Naqd">Naqd</option>
                    <option value="Click">Click</option>
                    <option value="Payme">Payme</option>
                    <option value="Karta">Karta orqali</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Qaysi oy uchun</label>
                  <input
                    type="text"
                    className="form-input"
                    value={paymentForm.month}
                    onChange={(e) =>
                      setPaymentForm((prev) => ({ ...prev, month: e.target.value }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Sana</label>
                  <input
                    type="date"
                    className="form-input"
                    value={paymentForm.date}
                    onChange={(e) =>
                      setPaymentForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Izoh</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Masalan: Dekabr oyi to‘lovi"
                  value={paymentForm.note}
                  onChange={(e) =>
                    setPaymentForm((prev) => ({ ...prev, note: e.target.value }))
                  }
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                ✓ To‘lovni saqlash va kassaga qo‘shish
              </button>
            </form>
          </div>

          {/* To'lovlar jadvali */}
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">To‘lovlar tarixi</h3>
              <input
                type="text"
                className="search-input"
                placeholder="Bola yoki usul bo‘yicha qidirish..."
                value={paymentSearch}
                onChange={(e) => setPaymentSearch(e.target.value)}
              />
            </div>

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Bola</th>
                    <th>Summa</th>
                    <th>Usul</th>
                    <th>Sana</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((pay) => (
                    <tr key={pay.id}>
                      <td>
                        <strong>{pay.childName}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {pay.groupName} • {pay.month}
                        </div>
                      </td>
                      <td style={{ color: 'var(--success)', fontWeight: 800 }}>
                        +{Number(pay.amount).toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td>
                        <span className="badge badge-info">{pay.method}</span>
                      </td>
                      <td>{pay.date}</td>
                      <td>
                        {onDeletePayment && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => onDeletePayment(pay.id)}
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

      {/* 2-TAB: QARZDORLAR */}
      {activeTab === 'debtors' && (
        <div className="panel-card">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">
                ⚠️ Qarzdor tarbiyalanuvchilar ({debtors.length} nafar)
              </h3>
              <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Umumiy undirilishi kerak bo‘lgan summa:{' '}
                <b style={{ color: 'var(--danger)' }}>
                  {totalDebt.toLocaleString('uz-UZ')} so‘m
                </b>
              </span>
            </div>
          </div>

          {reminderStatus && <div className="alert alert-info">{reminderStatus}</div>}

          {debtors.length === 0 ? (
            <div className="alert alert-success">
              🎉 Ajoyib! Hozirda bog‘chada qarzdor tarbiyalanuvchilar mavjud emas.
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Bola F.I.Sh.</th>
                    <th>Guruh</th>
                    <th>Ota-ona va telefon</th>
                    <th>Oylik narx</th>
                    <th>To‘langan</th>
                    <th>Qarz summasi</th>
                    <th>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {debtors.map((child) => (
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
                      <td>
                        <div>{child.parentName}</div>
                        <small style={{ color: 'var(--text-muted)' }}>
                          {child.parentPhone}
                        </small>
                      </td>
                      <td>{Number(child.monthlyFee).toLocaleString('uz-UZ')} so‘m</td>
                      <td style={{ color: 'var(--success)', fontWeight: 700 }}>
                        {Number(child.paidAmount).toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td>
                        <span className="badge badge-danger">
                          {Number(child.debt).toLocaleString('uz-UZ')} so‘m
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => handleQuickPayDebtor(child)}
                          >
                            💳 To‘lov qilish
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => handleSendDebtorTelegram(child)}
                          >
                            ✈️ Botga eslatma
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 3-TAB: KASSA */}
      {activeTab === 'kassa' && (
        <>
          <div className="grid-4" style={{ marginBottom: '22px' }}>
            {methodTotals.map((item) => (
              <div key={item.method} className="kpi-card">
                <span className="kpi-label">{item.method} orqali tushum</span>
                <div
                  className="kpi-value"
                  style={{ fontSize: '1.28rem', marginTop: '6px' }}
                >
                  {item.total.toLocaleString('uz-UZ')} so‘m
                </div>
              </div>
            ))}
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">
                💰 Kassa kirim-chiqim daftari (Sof qoldiq:{' '}
                {kassaBalance.toLocaleString('uz-UZ')} so‘m)
              </h3>
            </div>

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Turi</th>
                    <th>Tavsif</th>
                    <th>Tafsilot</th>
                    <th>Sana</th>
                    <th>Summa</th>
                  </tr>
                </thead>
                <tbody>
                  {kassaTransactions.map((tr) => (
                    <tr key={tr.id}>
                      <td>
                        {tr.type === 'income' ? (
                          <span className="badge badge-success">↓ Kirim</span>
                        ) : (
                          <span className="badge badge-danger">↑ Chiqim</span>
                        )}
                      </td>
                      <td>
                        <strong>{tr.title}</strong>
                      </td>
                      <td style={{ color: 'var(--text-muted)' }}>{tr.subtitle}</td>
                      <td>{tr.date}</td>
                      <td>
                        <strong
                          style={{
                            color:
                              tr.type === 'income' ? 'var(--success)' : 'var(--danger)',
                          }}
                        >
                          {tr.type === 'income' ? '+' : '-'}
                          {tr.amount.toLocaleString('uz-UZ')} so‘m
                        </strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* 4-TAB: CHIQIM RASXODLAR */}
      {activeTab === 'expenses' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">➕ Yangi chiqim (rasxod) kiritish</h3>
            </div>

            {expenseMsg && <div className="alert alert-success">{expenseMsg}</div>}

            <form onSubmit={handleExpenseSubmit}>
              <div className="form-group">
                <label className="form-label">Chiqim nomi *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Masalan: Oziq-ovqat xaridi yoki ish haqi"
                  value={expenseForm.title}
                  onChange={(e) =>
                    setExpenseForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Kategoriya</label>
                  <select
                    className="form-select"
                    value={expenseForm.category}
                    onChange={(e) =>
                      setExpenseForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                  >
                    <option value="Oziq-ovqat">Oziq-ovqat</option>
                    <option value="Ish haqi">Ish haqi</option>
                    <option value="Kommunal">Kommunal to‘lovlar</option>
                    <option value="Jihozlar">O‘yinchoq va jihozlar</option>
                    <option value="Ta’mirlash">Ta’mirlash va xo‘jalik</option>
                    <option value="Boshqa">Boshqa xarajat</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Summa (so‘m) *</label>
                  <input
                    type="number"
                    step="10000"
                    className="form-input"
                    placeholder="500000"
                    value={expenseForm.amount}
                    onChange={(e) =>
                      setExpenseForm((prev) => ({ ...prev, amount: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Mas’ul shaxs</label>
                  <input
                    type="text"
                    className="form-input"
                    value={expenseForm.responsible}
                    onChange={(e) =>
                      setExpenseForm((prev) => ({
                        ...prev,
                        responsible: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Sana</label>
                  <input
                    type="date"
                    className="form-input"
                    value={expenseForm.date}
                    onChange={(e) =>
                      setExpenseForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Qo‘shimcha izoh</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Chek yoki xarid tafsiloti"
                  value={expenseForm.note}
                  onChange={(e) =>
                    setExpenseForm((prev) => ({ ...prev, note: e.target.value }))
                  }
                />
              </div>

              <button type="submit" className="btn btn-danger btn-full">
                📉 Chiqimni kassadan ayirish
              </button>
            </form>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">Chiqimlar ro‘yxati</h3>
            </div>

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Chiqim</th>
                    <th>Kategoriya</th>
                    <th>Summa</th>
                    <th>Sana</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((exp) => (
                    <tr key={exp.id}>
                      <td>
                        <strong>{exp.title}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {exp.responsible}
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-warning">{exp.category}</span>
                      </td>
                      <td style={{ color: 'var(--danger)', fontWeight: 800 }}>
                        -{Number(exp.amount).toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td>{exp.date}</td>
                      <td>
                        {onDeleteExpense && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => onDeleteExpense(exp.id)}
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
    </div>
  );
}