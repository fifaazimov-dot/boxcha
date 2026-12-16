import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function AdminSidebar({
  isOpen,
  onClose,
  kassaBalance = 0,
  debtorsCount = 0,
  newLeadsCount = 0,
  onLogout,
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const currentFullUrl = `${location.pathname}${location.search}`;

  const menuSections = [
    {
      title: 'Asosiy',
      items: [
        { label: 'Bosh sahifa', icon: '🏠', path: '/admin' },
        { label: 'Statistika', icon: '📊', path: '/admin?tab=stats' },
      ],
    },
    {
      title: 'Ta’lim va tarbiya',
      items: [
        { label: 'Bolalar', icon: '👶', path: '/admin/children?tab=children' },
        { label: 'Guruhlar', icon: '🏫', path: '/admin/children?tab=groups' },
        { label: 'Davomat', icon: '📋', path: '/admin/children?tab=attendance' },
      ],
    },
    {
      title: 'Moliya va buxgalteriya',
      items: [
        { label: 'To‘lovlar', icon: '💳', path: '/admin/finance?tab=payments' },
        {
          label: 'Qarzdorlar',
          icon: '⚠️',
          path: '/admin/finance?tab=debtors',
          badge: debtorsCount > 0 ? debtorsCount : null,
          badgeClass: 'badge-danger',
        },
        { label: 'Kassa', icon: '💰', path: '/admin/finance?tab=kassa' },
        { label: 'Chiqim rasxodlar', icon: '📉', path: '/admin/finance?tab=expenses' },
      ],
    },
    {
      title: 'Boshqaruv va tizim',
      items: [
        { label: 'Sklad (Ombor)', icon: '📦', path: '/admin/operations?tab=warehouse' },
        { label: 'Menyu (Taomnoma)', icon: '🍲', path: '/admin/operations?tab=menu' },
        { label: 'Mashg‘ulotlar', icon: '🎨', path: '/admin/operations?tab=activities' },
        { label: 'Ishchilar', icon: '👩‍🏫', path: '/admin/operations?tab=staff' },
        {
          label: 'Telegram bot',
          icon: '✈️',
          path: '/admin/operations?tab=telegram',
          badge: newLeadsCount > 0 ? newLeadsCount : null,
          badgeClass: 'badge-warning',
        },
      ],
    },
  ];

  const isItemActive = (itemPath) => {
    if (itemPath === '/admin') {
      return (
        location.pathname === '/admin' &&
        (!location.search || location.search === '?tab=overview')
      );
    }
    return currentFullUrl === itemPath;
  };

  const handleNavigate = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  return (
    <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="logo-icon">🌞</div>
        <div className="logo-text" style={{ color: '#ffffff' }}>
          Quyoshcha <span>Admin</span>
        </div>
      </div>

      <div className="sidebar-kassa-box">
        <span>Joriy kassa balansi</span>
        <strong>{Number(kassaBalance).toLocaleString('uz-UZ')} so‘m</strong>
      </div>

      <nav className="sidebar-nav">
        {menuSections.map((section) => (
          <div key={section.title}>
            <div className="sidebar-section-label">{section.title}</div>
            {section.items.map((item) => (
              <button
                key={item.path}
                type="button"
                className={`sidebar-link ${isItemActive(item.path) ? 'active' : ''}`}
                onClick={() => handleNavigate(item.path)}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                {item.badge !== null && item.badge !== undefined && (
                  <span className={`badge ${item.badgeClass}`}>{item.badge}</span>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <Link to="/" className="btn btn-outline btn-sm btn-full" onClick={onClose}>
          🌐 Saytga qaytish
        </Link>
        <button
          type="button"
          className="btn btn-danger btn-sm btn-full"
          onClick={onLogout}
        >
          🚪 Chiqish
        </button>
      </div>
    </aside>
  );
}