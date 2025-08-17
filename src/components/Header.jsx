import React, { useState } from 'react';
import authService from '../services/authService';

const Header = ({ user, onLogout }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = async () => {
    try {
      await authService.logout();
      onLogout();
    } catch (error) {
      console.error('Logout error:', error);
      // Force logout even if API call fails
      authService.clearAuth();
      onLogout();
    }
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🏢</span>
          <h1>MS System</h1>
        </div>
      </div>

      <div className="header-right">
        <div className="user-menu">
          <button 
            className="user-avatar" 
            onClick={toggleUserMenu}
            aria-label="User menu"
          >
            {user?.avatar || '👤'}
          </button>
          
          {showUserMenu && (
            <div className="user-dropdown">
              <div className="user-info">
                <strong>{user?.name || user?.username || 'User'}</strong>
                <span className="user-role">{user?.role || 'Staff'}</span>
              </div>
              <div className="dropdown-divider"></div>
              <button 
                className="dropdown-item"
                onClick={handleLogout}
              >
                <span className="dropdown-icon">🚪</span>
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Overlay to close dropdown when clicking outside */}
      {showUserMenu && (
        <div 
          className="dropdown-overlay" 
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </header>
  );
};

export default Header; 