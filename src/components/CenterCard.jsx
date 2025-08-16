import React from 'react'

function CenterCard({ center, onEdit, onDelete }) {
  return (
    <div className="center-card">
      <div className="card-header">
        <h3 className="center-name">{center.name}</h3>
        <div className="card-actions">
          <button
            onClick={() => onEdit(center)}
            className="action-btn edit-btn"
            title="Chỉnh sửa"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(center.id)}
            className="action-btn delete-btn"
            title="Xóa"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="card-content">
        <div className="info-item">
          <span className="label">🏷️ Lĩnh vực:</span>
          <span className="value">{center.field}</span>
        </div>
        
        <div className="info-item">
          <span className="label">📍 Địa chỉ:</span>
          <span className="value">{center.address}</span>
        </div>

        <div className="info-item">
          <span className="label">🆔 ID:</span>
          <span className="value">{center.id}</span>
        </div>

        <div className="info-item">
          <span className="label">📅 Tạo lúc:</span>
          <span className="value">{center.createdAt}</span>
        </div>

        {center.updatedAt && (
          <div className="info-item">
            <span className="label">🔄 Cập nhật:</span>
            <span className="value">{center.updatedAt}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default CenterCard 