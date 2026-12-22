import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function AdminSidebar({
  isOpen = false,
  onClose,
  kassaBalance = 0,
  debtorsCount = 0,
  newLeadsCount = 0,
  onLogout,
  onOpenAddChild,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const currentTab = params.get('tab');
  const path = location.pathname;

  const isActive = (targetPath, targetTab = null, isDefault = false) => {
    if (path !== targetPath) return false;
    if (!currentTab) return isDefault;
    return currentTab === targetTab;
  };

  const goTo = (url) => {
    navigate(url);
    onClose && onClose();
  };

  const handleAddChildClick = () => {
    onClose && onClose();
    onOpenAddChild && onOpenAddChild();
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={() => onClose && onClose()}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            zIndex: 140,
          }}
        />
      )}

      <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <span className="logo-icon">🌞</span>
          <div className="logo-text">
            Quyoshcha <span>Admin</span>
          </div>
          {isOpen && (
            <button
              type="button"
              onClick={() => onClose && onClose()}
              style={{
                marginLeft: 'auto',
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: '#ffffff',
                width: '30px',
                height: '30px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 900,
              }}
            >
              ✕
            </button>
          )}
        </div>

        <div className="sidebar-kassa-box">
          <span>Kassa balansi</span>
          <strong className="nowrap" style={{ color: kassaBalance >= 0 ? '#34d399' : '#f87171' }}>
            {Number(kassaBalance || 0).toLocaleString('uz-UZ')} so‘m
          </strong>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm btn-full"
          style={{ marginBottom: '10px' }}
          onClick={handleAddChildClick}
        >
          ➕ Bola qo‘shish
        </button>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Asosiy</div>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin', 'overview', true) ? 'active' : ''}`}
            onClick={() => goTo('/admin')}
          >
            <span>🏠 Bosh sahifa</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin', 'stats') ? 'active' : ''}`}
            onClick={() => goTo('/admin?tab=stats')}
          >
            <span>📊 Statistika</span>
          </button>

          <div className="sidebar-section-label">Bolalar va guruhlar</div>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/children', 'children', true) ? 'active' : ''}`}
            onClick={() => goTo('/admin/children?tab=children')}
          >
            <span>👶 Bolalar</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/children', 'groups') ? 'active' : ''}`}
            onClick={() => goTo('/admin/children?tab=groups')}
          >
            <span>🏫 Guruhlar</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/children', 'attendance') ? 'active' : ''}`}
            onClick={() => goTo('/admin/children?tab=attendance')}
          >
            <span>📋 Davomat</span>
          </button>

          <div className="sidebar-section-label">Moliya va buxgalteriya</div>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/finance', 'payments', true) ? 'active' : ''}`}
            onClick={() => goTo('/admin/finance?tab=payments')}
          >
            <span>💳 To‘lovlar</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/finance', 'debtors') ? 'active' : ''}`}
            onClick={() => goTo('/admin/finance?tab=debtors')}
          >
            <span>⚠️ Qarzdorlar</span>
            {debtorsCount > 0 && (
              <span
                style={{
                  background: '#ef4444',
                  color: '#ffffff',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: '999px',
                }}
              >
                {debtorsCount}
              </span>
            )}
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/finance', 'kassa') ? 'active' : ''}`}
            onClick={() => goTo('/admin/finance?tab=kassa')}
          >
            <span>💰 Kassa</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/finance', 'expenses') ? 'active' : ''}`}
            onClick={() => goTo('/admin/finance?tab=expenses')}
          >
            <span>📉 Chiqim rasxodlar</span>
          </button>

          <div className="sidebar-section-label">Boshqaruv va tizim</div>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/operations', 'warehouse', true) ? 'active' : ''}`}
            onClick={() => goTo('/admin/operations?tab=warehouse')}
          >
            <span>📦 Sklad (Ombor)</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/operations', 'menu') ? 'active' : ''}`}
            onClick={() => goTo('/admin/operations?tab=menu')}
          >
            <span>🍲 Haftalik menyu</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/operations', 'activities') ? 'active' : ''}`}
            onClick={() => goTo('/admin/operations?tab=activities')}
          >
            <span>🎨 Mashg‘ulotlar</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/operations', 'staff') ? 'active' : ''}`}
            onClick={() => goTo('/admin/operations?tab=staff')}
          >
            <span>👩‍🏫 Tarbiyachilar</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/operations', 'gallery') ? 'active' : ''}`}
            onClick={() => goTo('/admin/operations?tab=gallery')}
          >
            <span>📸 Galereya</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${isActive('/admin/operations', 'telegram') ? 'active' : ''}`}
            onClick={() => goTo('/admin/operations?tab=telegram')}
          >
            <span>✈️ Arizalar</span>
            {newLeadsCount > 0 && (
              <span
                style={{
                  background: '#f59e0b',
                  color: '#0f172a',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  padding: '2px 7px',
                  borderRadius: '999px',
                }}
              >
                {newLeadsCount}
              </span>
            )}
          </button>
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="btn btn-outline btn-sm btn-full"
            style={{
              background: 'rgba(255,255,255,0.08)',
              borderColor: 'rgba(255,255,255,0.16)',
              color: '#f8fafc',
            }}
            onClick={() => goTo('/')}
          >
            🌐 Saytga o‘tish
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm btn-full"
            onClick={() => {
              onClose && onClose();
              onLogout && onLogout();
            }}
          >
            🚪 Chiqish
          </button>
        </div>
      </aside>
    </>
  );
}