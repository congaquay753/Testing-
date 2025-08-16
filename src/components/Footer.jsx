import React from 'react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-icon">🏢</span>
            <span className="logo-text">Management System</span>
          </div>
          <p className="footer-description">
            Hệ thống quản lý trung tâm đào tạo, dự án và fresher chuyên nghiệp
          </p>
        </div>

        <div className="footer-section">
          <h4>Liên kết nhanh</h4>
          <ul className="footer-links">
            <li><a href="#dashboard">Dashboard</a></li>
            <li><a href="#centers">Trung tâm</a></li>
            <li><a href="#projects">Dự án</a></li>
            <li><a href="#freshers">Fresher</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Hỗ trợ</h4>
          <ul className="footer-links">
            <li><a href="#help">Hướng dẫn sử dụng</a></li>
            <li><a href="#faq">Câu hỏi thường gặp</a></li>
            <li><a href="#contact">Liên hệ hỗ trợ</a></li>
            <li><a href="#feedback">Góp ý</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Thông tin hệ thống</h4>
          <div className="system-info">
            <div className="info-item">
              <span className="info-label">Phiên bản:</span>
              <span className="info-value">4.0.0</span>
            </div>
            <div className="info-item">
              <span className="info-label">Cập nhật:</span>
              <span className="info-value">{currentYear}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Trạng thái:</span>
              <span className="info-value status-online">🟢 Hoạt động</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="copyright">
            © {currentYear} Management System. Tất cả quyền được bảo lưu.
          </p>
          <div className="footer-bottom-links">
            <a href="#privacy">Chính sách bảo mật</a>
            <a href="#terms">Điều khoản sử dụng</a>
            <a href="#sitemap">Sơ đồ trang</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 