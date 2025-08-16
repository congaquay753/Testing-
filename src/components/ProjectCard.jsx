import React from 'react'

function ProjectCard({ project, centerName, onEdit, onDelete }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Chưa bắt đầu': return '#6c757d'
      case 'Đang thực hiện': return '#007bff'
      case 'Hoàn thành': return '#28a745'
      case 'Tạm dừng': return '#ffc107'
      case 'Hủy bỏ': return '#dc3545'
      default: return '#6c757d'
    }
  }

  return (
    <div className="project-card">
      <div className="card-header">
        <h3 className="project-name">{project.name}</h3>
        <div className="card-actions">
          <button
            onClick={() => onEdit(project)}
            className="action-btn edit-btn"
            title="Chỉnh sửa"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(project.id)}
            className="action-btn delete-btn"
            title="Xóa"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="card-content">
        <div className="info-item">
          <span className="label">📝 Mô tả:</span>
          <span className="value">{project.description}</span>
        </div>
        
        <div className="info-item">
          <span className="label">🏢 Trung tâm:</span>
          <span className="value">{centerName}</span>
        </div>

        <div className="info-item">
          <span className="label">📊 Trạng thái:</span>
          <span 
            className="status-badge"
            style={{ backgroundColor: getStatusColor(project.status) }}
          >
            {project.status}
          </span>
        </div>

        <div className="info-item">
          <span className="label">🆔 ID:</span>
          <span className="value">{project.id}</span>
        </div>

        <div className="info-item">
          <span className="label">📅 Tạo lúc:</span>
          <span className="value">{project.createdAt}</span>
        </div>

        {project.updatedAt && (
          <div className="info-item">
            <span className="label">🔄 Cập nhật:</span>
            <span className="value">{project.updatedAt}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProjectCard 