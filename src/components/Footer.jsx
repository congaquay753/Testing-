import React, { useState, useEffect } from 'react';
import centerService from '../services/centerService';
import projectService from '../services/projectService';
import staffService from '../services/staffService';

const Footer = () => {
  const [stats, setStats] = useState({
    totalCenters: 0,
    totalProjects: 0,
    totalStaff: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFooterStats();
  }, []);

  const loadFooterStats = async () => {
    try {
      setLoading(true);
      
      // Load stats in parallel
      const [centersResponse, projectsResponse, staffResponse] = await Promise.all([
        centerService.getCenters({ limit: 1 }),
        projectService.getProjects({ limit: 1 }),
        staffService.getStaff({ limit: 1 })
      ]);

      setStats({
        totalCenters: centersResponse.pagination.totalItems,
        totalProjects: projectsResponse.pagination.totalItems,
        totalStaff: staffResponse.pagination.totalItems
      });
    } catch (error) {
      console.error('Failed to load footer stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>📊 Thống kê hệ thống</h4>
          <div className="footer-stats">
            <div className="stat-item">
              <span className="stat-icon">🏢</span>
              <span className="stat-label">Trung tâm:</span>
              <span className="stat-value">
                {loading ? '...' : stats.totalCenters}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">📋</span>
              <span className="stat-label">Dự án:</span>
              <span className="stat-value">
                {loading ? '...' : stats.totalProjects}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">👥</span>
              <span className="stat-label">Nhân viên:</span>
              <span className="stat-value">
                {loading ? '...' : stats.totalStaff}
              </span>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <h4>🔗 Liên kết nhanh</h4>
          <ul className="footer-links">
            <li><a href="#dashboard">Dashboard</a></li>
            <li><a href="#centers">Quản lý Trung tâm</a></li>
            <li><a href="#projects">Quản lý Dự án</a></li>
            <li><a href="#staff">Quản lý Nhân viên</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>📞 Hỗ trợ</h4>
          <div className="support-info">
            <p>Email: support@mssystem.com</p>
            <p>Hotline: 1900-xxxx</p>
            <p>Giờ làm việc: 8:00 - 17:00</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copyright">
          <p>&copy; {currentYear} MS System - Hệ thống quản lý trung tâm, dự án và nhân viên</p>
          <p>Phát triển bởi <strong>MS Team</strong> | Phiên bản 1.0.0</p>
        </div>
        
        <div className="footer-status">
          <span className="status-indicator online">🟢</span>
          <span className="status-text">Hệ thống hoạt động bình thường</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 