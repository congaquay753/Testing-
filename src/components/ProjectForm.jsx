import React, { useState } from 'react'

function ProjectForm({ project, centers, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: project?.name || '',
    description: project?.description || '',
    centerId: project?.centerId || '',
    status: project?.status || 'Chưa bắt đầu'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.description.trim() || !formData.centerId) {
      alert('Vui lòng điền đầy đủ thông tin!')
      return
    }
    
    if (project) {
      onSubmit(project.id, formData)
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
        <h2>{project ? 'Chỉnh sửa dự án' : 'Thêm dự án mới'}</h2>
        
        <form onSubmit={handleSubmit} className="project-form">
          <div className="form-group">
            <label htmlFor="name">Tên dự án *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nhập tên dự án..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Mô tả *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Nhập mô tả dự án..."
              rows="3"
              required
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

          <div className="form-group">
            <label htmlFor="status">Trạng thái *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="Chưa bắt đầu">Chưa bắt đầu</option>
              <option value="Đang thực hiện">Đang thực hiện</option>
              <option value="Hoàn thành">Hoàn thành</option>
              <option value="Tạm dừng">Tạm dừng</option>
              <option value="Hủy bỏ">Hủy bỏ</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="cancel-btn">
              Hủy
            </button>
            <button type="submit" className="submit-btn">
              {project ? 'Cập nhật' : 'Thêm mới'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProjectForm 