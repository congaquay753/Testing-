import React, { useState } from 'react'

function CenterForm({ center, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: center?.name || '',
    field: center?.field || '',
    address: center?.address || ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.field.trim() || !formData.address.trim()) {
      alert('Vui lòng điền đầy đủ thông tin!')
      return
    }
    
    if (center) {
      onSubmit(center.id, formData)
    } else {
      onSubmit(formData)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>{center ? 'Chỉnh sửa trung tâm' : 'Thêm trung tâm mới'}</h2>
        
        <form onSubmit={handleSubmit} className="center-form">
          <div className="form-group">
            <label htmlFor="name">Tên trung tâm *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nhập tên trung tâm..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="field">Lĩnh vực *</label>
            <input
              type="text"
              id="field"
              name="field"
              value={formData.field}
              onChange={handleChange}
              placeholder="Nhập lĩnh vực hoạt động..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Địa chỉ *</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Nhập địa chỉ trung tâm..."
              rows="3"
              required
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="cancel-btn">
              Hủy
            </button>
            <button type="submit" className="submit-btn">
              {center ? 'Cập nhật' : 'Thêm mới'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CenterForm 