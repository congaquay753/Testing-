import React, { useState } from 'react'

function Header({ onToggleSidebar, isSidebarOpen, user, onLogout }) {
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = () => {
    setShowUserMenu(false)
    onLogout()
  }

  return (
    <header className="main-header">
      <div className="header-left">
        <button 
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <span className="hamburger-icon">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
        
        <div className="logo">
          <span className="logo-icon">🏢</span>
          <span className="logo-text">MS System</span>
        </div>
      </div>

      <div className="header-actions">
        <button className="notification-btn" aria-label="Notifications">
          <span className="notification-icon">🔔</span>
          <span className="notification-badge">3</span>
        </button>
        
        <div className="user-profile">
          <button 
            className="user-avatar"
            onClick={() => setShowUserMenu(!showUserMenu)}
            aria-label="User menu"
          >
            <span className="avatar-text">{user?.avatar || '👤'}</span>
          </button>
          
          {showUserMenu && (
            <div className="user-dropdown">
              <div className="user-info">
                <div className="user-avatar-large">
                  <span className="avatar-text-large">{user?.avatar || '👤'}</span>
                </div>
                <div className="user-details">
                  <div className="user-name">{user?.name || 'User'}</div>
                  <div className="user-role">{user?.role || 'user'}</div>
                  <div className="user-username">@{user?.username || 'username'}</div>
                </div>
              </div>
              
              <div className="dropdown-divider"></div>
              
              <div className="dropdown-menu">
                <button className="dropdown-item">
                  <span className="item-icon">👤</span>
                  <span>Hồ sơ cá nhân</span>
                </button>
                <button className="dropdown-item">
                  <span className="item-icon">⚙️</span>
                  <span>Cài đặt</span>
                </button>
                <button className="dropdown-item">
                  <span className="item-icon">❓</span>
                  <span>Trợ giúp</span>
                </button>
                
                <div className="dropdown-divider"></div>
                
                <button className="dropdown-item logout-item" onClick={handleLogout}>
                  <span className="item-icon">🚪</span>
                  <span>Đăng xuất</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header 