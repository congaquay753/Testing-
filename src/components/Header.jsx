import React, { useState } from 'react'

function Header({ onToggleSidebar, isSidebarOpen }) {
  const [showUserMenu, setShowUserMenu] = useState(false)

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu)
  }

  return (
    <header className="main-header">
      <div className="header-left">
        <button 
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          title={isSidebarOpen ? "Thu gọn sidebar" : "Mở rộng sidebar"}
        >
          <span className="hamburger">
            <span className="line"></span>
            <span className="line"></span>
            <span className="line"></span>
          </span>
        </button>
        
        <div className="logo">
          <div className="logo-icon">🏢</div>
          <div className="logo-text">
            <h1>Management System</h1>
            <span>Quản lý Trung tâm & Dự án</span>
          </div>
        </div>
      </div>

      <div className="header-right">
        <div className="header-actions">
          <button className="notification-btn" title="Thông báo">
            🔔
          </button>
          
          <div className="user-profile">
            <button 
              className="user-avatar"
              onClick={toggleUserMenu}
              title="Tài khoản người dùng"
            >
              <div className="avatar-icon">👤</div>
              <span className="user-name">Admin User</span>
              <span className="dropdown-arrow">▼</span>
            </button>
            
            {showUserMenu && (
              <div className="user-dropdown">
                <div className="dropdown-header">
                  <div className="user-info">
                    <div className="user-avatar-large">👤</div>
                    <div className="user-details">
                      <div className="user-name-large">Admin User</div>
                      <div className="user-email">admin@example.com</div>
                      <div className="user-role">Quản trị viên</div>
                    </div>
                  </div>
                </div>
                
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
                  <button className="dropdown-item logout">
                    <span className="item-icon">🚪</span>
                    <span>Đăng xuất</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header 