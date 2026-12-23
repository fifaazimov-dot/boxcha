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
import WelcomeSalute from './components/WelcomeSalute';
import ChildModal from './components/ChildModal';
import StaffModal from './components/StaffModal';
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

function createUniqueId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function toSafeNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}

function usePersistentState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved === null) return defaultValue;
      const parsed = JSON.parse(saved);
      if (Array.isArray(defaultValue) && !Array.isArray(parsed)) {
        return defaultValue;
      }
      return parsed;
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
      <WelcomeSalute />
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
  onOpenAddStaff,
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
        onOpenAddChild={onOpenAddChild}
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
            <span style={{ fontWeight: 900, fontSize: '0.96rem', color: '#0f172a' }}>
              🌞 Quyoshcha Kids
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span className="badge badge-success nowrap">
              Kassa: {toSafeNumber(kassaBalance).toLocaleString('uz-UZ')} so‘m
            </span>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onOpenAddStaff}
            >
              ➕ Tarbiyachi
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onOpenAddChild}
            >
              ➕ Bola qo‘shish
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

  const [groups, setGroups] = usePersistentState('qk_groups_v4', initialGroups);
  const [childrenList, setChildrenList] = usePersistentState('qk_children_v4', initialChildren);
  const [payments, setPayments] = usePersistentState('qk_payments_v4', initialPayments);
  const [expenses, setExpenses] = usePersistentState('qk_expenses_v4', initialExpenses);
  const [warehouse, setWarehouse] = usePersistentState('qk_warehouse_v4', initialWarehouse);
  const [menu, setMenu] = usePersistentState('qk_menu_v5', initialMenu);
  const [activities, setActivities] = usePersistentState('qk_activities_v4', initialActivities);
  const [staff, setStaff] = usePersistentState('qk_staff_v4', initialStaff);
  const [gallery, setGallery] = usePersistentState('qk_gallery_v10', initialGallery);
  const [leads, setLeads] = usePersistentState('qk_leads_v4', initialLeads);

  // Bola modali holati
  const [childModalState, setChildModalState] = useState({
    isOpen: false,
    mode: 'add',
    child: null,
  });

  // Tarbiyachi modali holati
  const [staffModalState, setStaffModalState] = useState({
    isOpen: false,
    mode: 'add',
    person: null,
  });

  // Bola modal funksiyalari
  const openAddChildModal = () => {
    setChildModalState({ isOpen: true, mode: 'add', child: null });
  };

  const openViewChildModal = (child) => {
    if (!child) return;
    setChildModalState({ isOpen: true, mode: 'view', child });
  };

  const openEditChildModal = (child) => {
    if (!child) return;
    setChildModalState({ isOpen: true, mode: 'edit', child });
  };

  const closeChildModal = () => {
    setChildModalState({ isOpen: false, mode: 'add', child: null });
  };

  // Tarbiyachi modal funksiyalari
  const openAddStaffModal = () => {
    setStaffModalState({ isOpen: true, mode: 'add', person: null });
  };

  const openViewStaffModal = (person) => {
    if (!person) return;
    setStaffModalState({ isOpen: true, mode: 'view', person });
  };

  const openEditStaffModal = (person) => {
    if (!person) return;
    setStaffModalState({ isOpen: true, mode: 'edit', person });
  };

  const closeStaffModal = () => {
    setStaffModalState({ isOpen: false, mode: 'add', person: null });
  };

  // Bolalar CRUD
  const handleSaveChild = (childData, isNew) => {
    if (isNew) {
      setChildrenList((prev) => [childData, ...prev]);

      const initialPaid = toSafeNumber(childData.paidAmount);
      if (initialPaid > 0) {
        const initPay = {
          id: createUniqueId('pay'),
          childId: childData.id,
          childName: childData.fullName,
          groupName: childData.groupName || 'Biriktirilmagan',
          amount: initialPaid,
          method: 'Naqd',
          month: 'Boshlang‘ich to‘lov',
          date: new Date().toISOString().slice(0, 10),
          note: 'Qabul vaqtidagi boshlang‘ich to‘lov',
        };
        setPayments((prev) => [initPay, ...prev]);
      }
      return;
    }

    const prevChild = childrenList.find((item) => item.id === childData.id);
    setChildrenList((prev) =>
      prev.map((item) => (item.id === childData.id ? childData : item))
    );

    const paidDiff = prevChild
      ? toSafeNumber(childData.paidAmount) - toSafeNumber(prevChild.paidAmount)
      : 0;

    setPayments((prev) => {
      const updated = prev.map((p) =>
        p.childId === childData.id
          ? {
              ...p,
              childName: childData.fullName,
              groupName: childData.groupName || 'Biriktirilmagan',
            }
          : p
      );

      if (paidDiff > 0) {
        const adjPay = {
          id: createUniqueId('pay'),
          childId: childData.id,
          childName: childData.fullName,
          groupName: childData.groupName || 'Biriktirilmagan',
          amount: paidDiff,
          method: 'Naqd',
          month: 'Tahrir to‘lovi',
          date: new Date().toISOString().slice(0, 10),
          note: 'Bola profilini tahrirlashda qo‘shilgan summa',
        };
        return [adjPay, ...updated];
      }

      return updated;
    });
  };

  // Bolani barcha bo'limlardan bir vaqtda o'chirish
  const handleDeleteChild = (childId) => {
    setChildrenList((prev) => prev.filter((item) => item.id !== childId));
    setPayments((prev) => prev.filter((p) => p.childId !== childId));
    setChildModalState((prev) =>
      prev.child && prev.child.id === childId
        ? { isOpen: false, mode: 'add', child: null }
        : prev
    );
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

  // Guruhlar CRUD
  const handleAddGroup = (newGroup) => {
    setGroups((prev) => [...prev, newGroup]);
  };

  const handleDeleteGroup = (groupId) => {
    const affectedIds = new Set(
      childrenList.filter((c) => c.groupId === groupId).map((c) => c.id)
    );

    setGroups((prev) => prev.filter((g) => g.id !== groupId));
    setChildrenList((prev) =>
      prev.map((child) =>
        child.groupId === groupId
          ? { ...child, groupId: '', groupName: 'Biriktirilmagan' }
          : child
      )
    );
    setPayments((prev) =>
      prev.map((p) =>
        affectedIds.has(p.childId) ? { ...p, groupName: 'Biriktirilmagan' } : p
      )
    );
  };

  // To'lovlar CRUD
  const handleAddPayment = async (newPayment) => {
    const amount = toSafeNumber(newPayment.amount);
    setPayments((prev) => [newPayment, ...prev]);

    setChildrenList((prev) =>
      prev.map((child) => {
        if (child.id !== newPayment.childId) return child;
        const updatedPaid = toSafeNumber(child.paidAmount) + amount;
        const updatedDebt = Math.max(0, toSafeNumber(child.monthlyFee) - updatedPaid);
        return {
          ...child,
          paidAmount: updatedPaid,
          debt: updatedDebt,
        };
      })
    );

    try {
      await notifyNewPayment(newPayment);
    } catch (error) {
      console.error('Telegram payment xatoligi:', error);
    }
  };

  const handleDeletePayment = (paymentId) => {
    const target = payments.find((p) => p.id === paymentId);
    setPayments((prev) => prev.filter((p) => p.id !== paymentId));

    if (target) {
      const targetAmount = toSafeNumber(target.amount);
      setChildrenList((prev) =>
        prev.map((child) => {
          if (child.id !== target.childId) return child;
          const updatedPaid = Math.max(0, toSafeNumber(child.paidAmount) - targetAmount);
          const updatedDebt = Math.max(0, toSafeNumber(child.monthlyFee) - updatedPaid);
          return {
            ...child,
            paidAmount: updatedPaid,
            debt: updatedDebt,
          };
        })
      );
    }
  };

  // Chiqimlar CRUD
  const handleAddExpense = async (newExpense) => {
    setExpenses((prev) => [newExpense, ...prev]);
    try {
      await notifyNewExpense(newExpense);
    } catch (error) {
      console.error('Telegram expense xatoligi:', error);
    }
  };

  const handleDeleteExpense = (expenseId) => {
    setExpenses((prev) => prev.filter((e) => e.id !== expenseId));
  };

  // Sklad CRUD
  const handleAddWarehouseItem = (newItem) => {
    setWarehouse((prev) => [newItem, ...prev]);
  };

  const handleUpdateWarehouseQty = (itemId, delta) => {
    setWarehouse((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const nextQty = Math.max(0, toSafeNumber(item.quantity) + toSafeNumber(delta));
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

  // Menyu CRUD
  const handleAddMenuDay = (newDay) => {
    setMenu((prev) => [...prev, newDay]);
  };

  const handleUpdateMenuDay = (dayId, updatedMeals) => {
    setMenu((prev) =>
      prev.map((dayItem) =>
        dayItem.id === dayId ? { ...dayItem, ...updatedMeals } : dayItem
      )
    );
  };

  const handleDeleteMenuDay = (dayId) => {
    setMenu((prev) => prev.filter((dayItem) => dayItem.id !== dayId));
  };

  // Mashg'ulotlar CRUD
  const handleAddActivity = (newAct) => {
    setActivities((prev) => [newAct, ...prev]);
  };

  const handleDeleteActivity = (actId) => {
    setActivities((prev) => prev.filter((a) => a.id !== actId));
  };

  // Tarbiyachilar / Xodimlar CRUD
  const handleSaveStaff = (personData, isNew) => {
    if (isNew) {
      setStaff((prev) => [personData, ...prev]);
    } else {
      setStaff((prev) =>
        prev.map((s) => (s.id === personData.id ? personData : s))
      );
    }
  };

  const handleDeleteStaff = (staffId) => {
    setStaff((prev) => prev.filter((s) => s.id !== staffId));
    setStaffModalState((prev) =>
      prev.person && prev.person.id === staffId
        ? { isOpen: false, mode: 'add', person: null }
        : prev
    );
  };

  // Galereya CRUD
  const handleAddGalleryItem = (newPhoto) => {
    setGallery((prev) => [newPhoto, ...prev]);
  };

  const handleDeleteGalleryItem = (photoId) => {
    setGallery((prev) => prev.filter((item) => item.id !== photoId));
  };

  // Arizalar CRUD
  const handleAddLead = async (newLead) => {
    setLeads((prev) => [newLead, ...prev]);
    try {
      await notifyNewLead(newLead);
    } catch (error) {
      console.error('Telegram lead xatoligi:', error);
    }
  };

  const handleUpdateLeadStatus = (leadId, status) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === leadId ? { ...lead, status } : lead))
    );
  };

  const handleDeleteLead = (leadId) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== leadId));
  };

  // Jonli hisob-kitoblar
  const totalIncome = payments.reduce((sum, p) => sum + toSafeNumber(p.amount), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + toSafeNumber(e.amount), 0);
  const kassaBalance = totalIncome - totalExpenses;
  const debtorsCount = childrenList.filter((c) => toSafeNumber(c.debt) > 0).length;
  const newLeadsCount = leads.filter((l) => l.status === 'Yangi').length;

  const activeModalChild = childModalState.child
    ? childrenList.find((c) => c.id === childModalState.child.id) || childModalState.child
    : null;

  const activeModalPerson = staffModalState.person
    ? staff.find((s) => s.id === staffModalState.person.id) || staffModalState.person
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
              onOpenAddStaff={openAddStaffModal}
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
                onOpenAddStaff={openAddStaffModal}
                onDeleteChild={handleDeleteChild}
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
              onOpenAddStaff={openAddStaffModal}
            >
              <AdminChildren
                childrenList={childrenList}
                groups={groups}
                onSelectChild={openViewChildModal}
                onOpenAddChild={openAddChildModal}
                onEditChild={openEditChildModal}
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
              onOpenAddStaff={openAddStaffModal}
            >
              <AdminFinance
                childrenList={childrenList}
                staff={staff}
                payments={payments}
                expenses={expenses}
                onAddPayment={handleAddPayment}
                onDeletePayment={handleDeletePayment}
                onAddExpense={handleAddExpense}
                onDeleteExpense={handleDeleteExpense}
                onSelectChild={openViewChildModal}
                onOpenAddChild={openAddChildModal}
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
              onOpenAddStaff={openAddStaffModal}
            >
              <AdminOperations
                warehouse={warehouse}
                onAddWarehouseItem={handleAddWarehouseItem}
                onUpdateWarehouseQty={handleUpdateWarehouseQty}
                onDeleteWarehouseItem={handleDeleteWarehouseItem}
                menu={menu}
                onAddMenuDay={handleAddMenuDay}
                onUpdateMenuDay={handleUpdateMenuDay}
                onDeleteMenuDay={handleDeleteMenuDay}
                activities={activities}
                onAddActivity={handleAddActivity}
                onDeleteActivity={handleDeleteActivity}
                staff={staff}
                onOpenAddStaff={openAddStaffModal}
                onSelectStaff={openViewStaffModal}
                onEditStaff={openEditStaffModal}
                onDeleteStaff={handleDeleteStaff}
                gallery={gallery}
                onAddGalleryItem={handleAddGalleryItem}
                onDeleteGalleryItem={handleDeleteGalleryItem}
                leads={leads}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onDeleteLead={handleDeleteLead}
                childrenList={childrenList}
                payments={payments}
                expenses={expenses}
                onOpenAddChild={openAddChildModal}
              />
            </AdminLayout>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ChildModal
        isOpen={childModalState.isOpen}
        mode={childModalState.mode}
        child={activeModalChild}
        groups={groups}
        payments={payments}
        onClose={closeChildModal}
        onSave={handleSaveChild}
        onDelete={handleDeleteChild}
        onToggleAttendance={handleToggleAttendance}
      />

      <StaffModal
        isOpen={staffModalState.isOpen}
        mode={staffModalState.mode}
        person={activeModalPerson}
        onClose={closeStaffModal}
        onSave={handleSaveStaff}
        onDelete={handleDeleteStaff}
      />
    </BrowserRouter>
  );
}