import React from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Building2,
  Users,
  Home,
  Calendar,
  DollarSign,
  Bell,
  Settings,
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';
import '../styles/layout.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user } = useAuth();

  const isAdmin = [ROLES.SUPER_ADMIN, ROLES.ADMIN].includes(user?.role);
  const isManager = [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.MANAGER].includes(
    user?.role
  );

  const menuItems = [
    { path: '/dashboard', icon: BarChart3, label: 'Dashboard' },
    { path: '/centers', icon: Building2, label: 'Centers', admin: true },
    { path: '/clients', icon: Users, label: 'Clients', manager: true },
    { path: '/seats', icon: Home, label: 'Seats', admin: true },
    { path: '/bookings', icon: Calendar, label: 'Bookings', manager: true },
    { path: '/expenses', icon: DollarSign, label: 'Expenses', manager: true },
    { path: '/notifications', icon: Bell, label: 'Notifications' },
    ...(isAdmin ? [{ path: '/users', icon: Users, label: 'Users' }] : []),
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  const visibleItems = menuItems.filter((item) => {
    if (item.admin && !isAdmin) return false;
    if (item.manager && !isManager) return false;
    return true;
  });

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <nav className="sidebar-nav">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="nav-link"
                onClick={toggleSidebar}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      {isOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}
    </>
  );
};

export default Sidebar;


