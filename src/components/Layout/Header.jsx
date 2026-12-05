import React, { useState } from 'react';
import useAuth from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { Menu, LogOut, Settings, User } from 'lucide-react';
import '../styles/layout.css';

const Header = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <h1 className="logo">CoWork Hub</h1>
      </div>

      <div className="header-right">
        <span className="user-info">Welcome, {user?.name || 'User'}!</span>
        <div className="user-menu">
          <button className="user-btn" onClick={() => setShowMenu(!showMenu)}>
            <User size={20} />
          </button>
          {showMenu && (
            <div className="dropdown-menu">
              <button onClick={() => navigate('/settings')}>
                <Settings size={16} /> Settings
              </button>
              <button onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;


