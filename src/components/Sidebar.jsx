import React from 'react'

function Sidebar({ activeTab, onTabChange, isOpen, centers, projects, freshers }) {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: '📊',
      description: 'Tổng quan hệ thống'
    },
    {
      id: 'centers',
      label: 'Trung tâm',
      icon: '🏢',
      description: 'Quản lý trung tâm đào tạo',
      count: centers.length
    },
    {
      id: 'projects',
      label: 'Dự án',
      icon: '📋',
      description: 'Quản lý dự án',
      count: projects.length
    },
    {
      id: 'freshers',
      label: 'User',
      icon: '👥',
      description: 'Quản lý fresher',
      count: freshers.length
    }
  ]

  return (
    <aside className={`main-sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-content">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span className="logo-icon">🏢</span>
            <span className="logo-text">MS</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav-menu">
            {menuItems.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => onTabChange(item.id)}
                  title={item.description}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <div className="nav-content">
                    <span className="nav-label">{item.label}</span>
                    {item.count !== undefined && (
                      <span className="nav-count">{item.count}</span>
                    )}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="system-info">
            <div className="info-item">
              <span className="info-icon">💾</span>
              <span className="info-text">Phiên bản 4.0.0</span>
            </div>
            <div className="info-item">
              <span className="info-icon">🔒</span>
              <span className="info-text">Bảo mật cao</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar 