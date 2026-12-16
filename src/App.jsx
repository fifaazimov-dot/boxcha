import React, { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom';
import './App.css';

import {
  initialGroups,
  initialChildren,
  initialPayments,
  initialExpenses,
  initialWarehouse,
  initialMenu,
  initialActivities,
  initialStaff,
  initialGallery,
  initialLeads,
} from './data/initialData';

import {
  notifyNewLead,
  notifyNewPayment,
  notifyNewExpense,
} from './data/telegram';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChildModal from './components/ChildModal';
import AdminSidebar from './components/AdminSidebar';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import TeachersPage from './pages/TeachersPage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminChildren from './pages/AdminChildren';
import AdminFinance from './pages/AdminFinance';
import AdminOperations from './pages/AdminOperations';

function usePersistentState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch (error) {
      console.error(`localStorage o‘qish xatoligi (${key}):`, error);
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.error(`localStorage saqlash xatoligi (${key}):`, error);
    }
  }, [key, state]);

  return [state, setState];
}

function PublicLayout({ isAdmin, lang, setLang }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar isAdmin={isAdmin} lang={lang} setLang={setLang} />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer lang={lang} />
    </div>
  );
}

function AdminLayout({
  isAdmin,
  kassaBalance,
  debtorsCount,
  newLeadsCount,
  onLogout,
  onOpenAddChild,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="admin-layout">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        kassaBalance={kassaBalance}
        debtorsCount={debtorsCount}
        newLeadsCount={newLeadsCount}
        onLogout={onLogout}
      />

      <div className="admin-main">
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              className="mobile-admin-toggle"
              onClick={() => setSidebarOpen((prev) => !prev)}
            >
              ☰ Menyu
            </button>
            <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>
              🌞 «Quyoshcha Kids» Boshqaruv Paneli
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="badge badge-success">
              Kassa: {Number(kassaBalance).toLocaleString('uz-UZ')} so‘m
            </span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onOpenAddChild}
            >
              ➕ O‘quvchi qo‘shish
            </button>
          </div>
        </header>

        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = usePersistentState('qk_lang', 'uz');
  const [isAdmin, setIsAdmin] = usePersistentState('qk_is_admin', false);
  const [groups, setGroups] = usePersistentState('qk_groups_v2', initialGroups);
  const [childrenList, setChildrenList] = usePersistentState('qk_children_v2', initialChildren);
  const [payments, setPayments] = usePersistentState('qk_payments_v2', initialPayments);
  const [expenses, setExpenses] = usePersistentState('qk_expenses_v2', initialExpenses);
  const [warehouse, setWarehouse] = usePersistentState('qk_warehouse_v2', initialWarehouse);
  const [menu, setMenu] = usePersistentState('qk_menu_v2', initialMenu);
  const [activities, setActivities] = usePersistentState('qk_activities_v2', initialActivities);
  const [staff, setStaff] = usePersistentState('qk_staff_v2', initialStaff);
  const [gallery] = usePersistentState('qk_gallery_v2', initialGallery);
  const [leads, setLeads] = usePersistentState('qk_leads_v2', initialLeads);

  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: 'view',
    child: null,
  });

  const openAddChildModal = () => {
    setModalState({ isOpen: true, mode: 'add', child: null });
  };

  const openViewChildModal = (child) => {
    setModalState({ isOpen: true, mode: 'view', child });
  };

  const closeChildModal = () => {
    setModalState({ isOpen: false, mode: 'view', child: null });
  };

  const handleSaveChild = (childData, isNew) => {
    if (isNew) {
      setChildrenList((prev) => [childData, ...prev]);
      if (Number(childData.paidAmount) > 0) {
        const initPay = {
          id: `pay-${Date.now()}`,
          childId: childData.id,
          childName: childData.fullName,
          groupName: childData.groupName,
          amount: Number(childData.paidAmount),
          method: 'Naqd',
          month: 'Boshlang‘ich to‘lov',
          date: new Date().toISOString().slice(0, 10),
          note: 'Qabul vaqtidagi boshlang‘ich to‘lov',
        };
        setPayments((prev) => [initPay, ...prev]);
      }
    } else {
      setChildrenList((prev) =>
        prev.map((item) => (item.id === childData.id ? childData : item))
      );
    }
  };

  const handleDeleteChild = (childId) => {
    setChildrenList((prev) => prev.filter((item) => item.id !== childId));
  };

  const handleToggleAttendance = (childId, status) => {
    setChildrenList((prev) =>
      prev.map((child) =>
        child.id === childId ? { ...child, attendanceToday: status } : child
      )
    );
  };

  const handleMarkAllAttendance = (status, groupFilter = 'all') => {
    setChildrenList((prev) =>
      prev.map((child) => {
        const matchesGroup =
          groupFilter === 'all' ||
          child.groupId === groupFilter ||
          child.groupName === groupFilter;
        return matchesGroup ? { ...child, attendanceToday: status } : child;
      })
    );
  };

  const handleAddGroup = (newGroup) => {
    setGroups((prev) => [...prev, newGroup]);
  };

  const handleDeleteGroup = (groupId) => {
    setGroups((prev) => prev.filter((g) => g.id !== groupId));
  };

  const handleAddPayment = async (newPayment) => {
    setPayments((prev) => [newPayment, ...prev]);

    setChildrenList((prev) =>
      prev.map((child) => {
        if (child.id !== newPayment.childId) return child;
        const updatedPaid = Number(child.paidAmount || 0) + Number(newPayment.amount || 0);
        const updatedDebt = Math.max(0, Number(child.monthlyFee || 0) - updatedPaid);
        return {
          ...child,
          paidAmount: updatedPaid,
          debt: updatedDebt,
        };
      })
    );

    await notifyNewPayment(newPayment);
  };

  const handleDeletePayment = (paymentId) => {
    const target = payments.find((p) => p.id === paymentId);
    setPayments((prev) => prev.filter((p) => p.id !== paymentId));

    if (target) {
      setChildrenList((prev) =>
        prev.map((child) => {
          if (child.id !== target.childId) return child;
          const updatedPaid = Math.max(
            0,
            Number(child.paidAmount || 0) - Number(target.amount || 0)
          );
          const updatedDebt = Math.max(0, Number(child.monthlyFee || 0) - updatedPaid);
          return {
            ...child,
            paidAmount: updatedPaid,
            debt: updatedDebt,
          };
        })
      );
    }
  };

  const handleAddExpense = async (newExpense) => {
    setExpenses((prev) => [newExpense, ...prev]);
    await notifyNewExpense(newExpense);
  };

  const handleDeleteExpense = (expenseId) => {
    setExpenses((prev) => prev.filter((e) => e.id !== expenseId));
  };

  const handleAddWarehouseItem = (newItem) => {
    setWarehouse((prev) => [newItem, ...prev]);
  };

  const handleUpdateWarehouseQty = (itemId, delta) => {
    setWarehouse((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const nextQty = Math.max(0, Number(item.quantity || 0) + delta);
        return {
          ...item,
          quantity: nextQty,
          lastUpdated: new Date().toISOString().slice(0, 10),
        };
      })
    );
  };

  const handleDeleteWarehouseItem = (itemId) => {
    setWarehouse((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleUpdateMenuDay = (dayId, updatedMeals) => {
    setMenu((prev) =>
      prev.map((dayItem) =>
        dayItem.id === dayId ? { ...dayItem, ...updatedMeals } : dayItem
      )
    );
  };

  const handleAddActivity = (newAct) => {
    setActivities((prev) => [newAct, ...prev]);
  };

  const handleDeleteActivity = (actId) => {
    setActivities((prev) => prev.filter((a) => a.id !== actId));
  };

  const handleAddStaff = (newPerson) => {
    setStaff((prev) => [newPerson, ...prev]);
  };

  const handleDeleteStaff = (staffId) => {
    setStaff((prev) => prev.filter((s) => s.id !== staffId));
  };

  const handleAddLead = async (newLead) => {
    setLeads((prev) => [newLead, ...prev]);
    await notifyNewLead(newLead);
  };

  const handleUpdateLeadStatus = (leadId, status) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === leadId ? { ...lead, status } : lead))
    );
  };

  const handleDeleteLead = (leadId) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== leadId));
  };

  const totalIncome = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const kassaBalance = totalIncome - totalExpenses;
  const debtorsCount = childrenList.filter((c) => Number(c.debt || 0) > 0).length;
  const newLeadsCount = leads.filter((l) => l.status === 'Yangi').length;

  const activeModalChild = modalState.child
    ? childrenList.find((c) => c.id === modalState.child.id) || modalState.child
    : null;

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout isAdmin={isAdmin} lang={lang} setLang={setLang} />}>
          <Route
            path="/"
            element={
              <HomePage
                groups={groups}
                staff={staff}
                gallery={gallery}
                onAddLead={handleAddLead}
                lang={lang}
              />
            }
          />
          <Route path="/about" element={<AboutPage menu={menu} lang={lang} />} />
          <Route path="/gallery" element={<GalleryPage gallery={gallery} lang={lang} />} />
          <Route path="/teachers" element={<TeachersPage staff={staff} lang={lang} />} />
          <Route
            path="/contact"
            element={<ContactPage onAddLead={handleAddLead} lang={lang} />}
          />
        </Route>

        <Route
          path="/admin/login"
          element={
            isAdmin ? (
              <Navigate to="/admin" replace />
            ) : (
              <AdminLogin onLogin={() => setIsAdmin(true)} />
            )
          }
        />

        <Route
          path="/admin"
          element={
            <AdminLayout
              isAdmin={isAdmin}
              kassaBalance={kassaBalance}
              debtorsCount={debtorsCount}
              newLeadsCount={newLeadsCount}
              onLogout={() => setIsAdmin(false)}
              onOpenAddChild={openAddChildModal}
            >
              <AdminDashboard
                childrenList={childrenList}
                groups={groups}
                payments={payments}
                expenses={expenses}
                warehouse={warehouse}
                staff={staff}
                leads={leads}
                onSelectChild={openViewChildModal}
                onOpenAddChild={openAddChildModal}
              />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/children"
          element={
            <AdminLayout
              isAdmin={isAdmin}
              kassaBalance={kassaBalance}
              debtorsCount={debtorsCount}
              newLeadsCount={newLeadsCount}
              onLogout={() => setIsAdmin(false)}
              onOpenAddChild={openAddChildModal}
            >
              <AdminChildren
                childrenList={childrenList}
                groups={groups}
                onSelectChild={openViewChildModal}
                onOpenAddChild={openAddChildModal}
                onDeleteChild={handleDeleteChild}
                onAddGroup={handleAddGroup}
                onDeleteGroup={handleDeleteGroup}
                onToggleAttendance={handleToggleAttendance}
                onMarkAllAttendance={handleMarkAllAttendance}
              />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/finance"
          element={
            <AdminLayout
              isAdmin={isAdmin}
              kassaBalance={kassaBalance}
              debtorsCount={debtorsCount}
              newLeadsCount={newLeadsCount}
              onLogout={() => setIsAdmin(false)}
              onOpenAddChild={openAddChildModal}
            >
              <AdminFinance
                childrenList={childrenList}
                payments={payments}
                expenses={expenses}
                onAddPayment={handleAddPayment}
                onDeletePayment={handleDeletePayment}
                onAddExpense={handleAddExpense}
                onDeleteExpense={handleDeleteExpense}
                onSelectChild={openViewChildModal}
              />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/operations"
          element={
            <AdminLayout
              isAdmin={isAdmin}
              kassaBalance={kassaBalance}
              debtorsCount={debtorsCount}
              newLeadsCount={newLeadsCount}
              onLogout={() => setIsAdmin(false)}
              onOpenAddChild={openAddChildModal}
            >
              <AdminOperations
                warehouse={warehouse}
                onAddWarehouseItem={handleAddWarehouseItem}
                onUpdateWarehouseQty={handleUpdateWarehouseQty}
                onDeleteWarehouseItem={handleDeleteWarehouseItem}
                menu={menu}
                onUpdateMenuDay={handleUpdateMenuDay}
                activities={activities}
                groups={groups}
                onAddActivity={handleAddActivity}
                onDeleteActivity={handleDeleteActivity}
                staff={staff}
                onAddStaff={handleAddStaff}
                onDeleteStaff={handleDeleteStaff}
                leads={leads}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onDeleteLead={handleDeleteLead}
                childrenList={childrenList}
                payments={payments}
                expenses={expenses}
              />
            </AdminLayout>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ChildModal
        isOpen={modalState.isOpen}
        mode={modalState.mode}
        child={activeModalChild}
        groups={groups}
        payments={payments}
        onClose={closeChildModal}
        onSave={handleSaveChild}
        onDelete={handleDeleteChild}
        onToggleAttendance={handleToggleAttendance}
      />
    </BrowserRouter>
  );
}