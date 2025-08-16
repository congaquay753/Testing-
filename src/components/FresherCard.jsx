import React from 'react'

function FresherCard({ fresher, centerName, onEdit, onDelete, formatDate }) {
  const getGenderIcon = (gender) => {
    switch (gender) {
      case 'Nam': return '👨'
      case 'Nữ': return '👩'
      default: return '👤'
    }
  }

  return (
    <div className="fresher-card">
      <div className="card-header">
        <h3 className="fresher-name">{fresher.name}</h3>
        <div className="card-actions">
          <button
            onClick={() => onEdit(fresher)}
            className="action-btn edit-btn"
            title="Chỉnh sửa"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(fresher.id)}
            className="action-btn delete-btn"
            title="Xóa"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="card-content">
        <div className="info-item">
          <span className="label">{getGenderIcon(fresher.gender)} Giới tính:</span>
          <span className="value">{fresher.gender}</span>
        </div>
        
        <div className="info-item">
          <span className="label">📅 Ngày sinh:</span>
          <span className="value">{formatDate(fresher.birthDate)}</span>
        </div>

        <div className="info-item">
          <span className="label">📞 SĐT:</span>
          <span className="value">{fresher.phone}</span>
        </div>
        
        <div className="info-item">
          <span className="label">📍 Địa chỉ:</span>
          <span className="value">{fresher.address || 'Chưa cập nhật'}</span>
        </div>

        {fresher.description && (
          <div className="info-item">
            <span className="label">📝 Mô tả:</span>
            <span className="value">{fresher.description}</span>
          </div>
        )}

        <div className="info-item">
          <span className="label">🏢 Trung tâm:</span>
          <span className="value">{centerName}</span>
        </div>

        <div className="info-item">
          <span className="label">🆔 ID:</span>
          <span className="value">{fresher.id}</span>
        </div>

        <div className="info-item">
          <span className="label">📅 Tạo lúc:</span>
          <span className="value">{fresher.createdAt}</span>
        </div>

        {fresher.updatedAt && (
          <div className="info-item">
            <span className="label">🔄 Cập nhật:</span>
            <span className="value">{fresher.updatedAt}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default FresherCard 