import React, { useState } from 'react'

function FresherForm({ fresher, centers, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: fresher?.name || '',
    birthDate: fresher?.birthDate || '',
    gender: fresher?.gender || 'Nam',
    phone: fresher?.phone || '',
    address: fresher?.address || '',
    description: fresher?.description || '',
    centerId: fresher?.centerId || ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.phone.trim() || !formData.centerId) {
      alert('Vui lòng điền đầy đủ thông tin bắt buộc!')
      return
    }
    
    if (fresher) {
      onSubmit(fresher.id, formData)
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
        <h2>{fresher ? 'Chỉnh sửa fresher' : 'Thêm fresher mới'}</h2>
        
        <form onSubmit={handleSubmit} className="fresher-form">
          <div className="form-group">
            <label htmlFor="name">Tên fresher *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nhập tên fresher..."
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="birthDate">Ngày sinh</label>
              <input
                type="date"
                id="birthDate"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="gender">Giới tính</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
                <option value="Khác">Khác</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="phone">Số điện thoại *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Nhập số điện thoại..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Địa chỉ</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Nhập địa chỉ..."
              rows="2"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Mô tả</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Nhập mô tả về fresher..."
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="centerId">Trung tâm *</label>
            <select
              id="centerId"
              name="centerId"
              value={formData.centerId}
              onChange={handleChange}
              required
            >
              <option value="">Chọn trung tâm</option>
              {centers.map(center => (
                <option key={center.id} value={center.id}>
                  {center.name} - {center.field}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="cancel-btn">
              Hủy
            </button>
            <button type="submit" className="submit-btn">
              {fresher ? 'Cập nhật' : 'Thêm mới'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FresherForm 