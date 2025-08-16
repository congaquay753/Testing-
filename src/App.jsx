import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [centers, setCenters] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingCenter, setEditingCenter] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterField, setFilterField] = useState('all')

  // Load centers from localStorage on component mount
  useEffect(() => {
    const savedCenters = localStorage.getItem('centers')
    if (savedCenters) {
      setCenters(JSON.parse(savedCenters))
    }
  }, [])

  // Save centers to localStorage whenever centers change
  useEffect(() => {
    localStorage.setItem('centers', JSON.stringify(centers))
  }, [centers])

  const addCenter = (centerData) => {
    const newCenter = {
      id: Date.now(),
      ...centerData,
      createdAt: new Date().toLocaleString()
    }
    setCenters([...centers, newCenter])
    setShowForm(false)
  }

  const updateCenter = (id, centerData) => {
    setCenters(centers.map(center => 
      center.id === id ? { ...center, ...centerData, updatedAt: new Date().toLocaleString() } : center
    ))
    setEditingCenter(null)
    setShowForm(false)
  }

  const deleteCenter = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa trung tâm này?')) {
      setCenters(centers.filter(center => center.id !== id))
    }
  }

  const startEdit = (center) => {
    setEditingCenter(center)
    setShowForm(true)
  }

  const cancelEdit = () => {
    setShowForm(false)
    setEditingCenter(null)
  }

  const filteredCenters = centers.filter(center => {
    const matchesSearch = center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         center.field.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         center.address.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (filterField === 'all') return matchesSearch
    return matchesSearch && center.field === filterField
  })

  const uniqueFields = [...new Set(centers.map(center => center.field))]

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>🏢 Quản lý Trung tâm</h1>
          <p>Hệ thống quản lý thông tin trung tâm đào tạo</p>
        </header>

        <div className="controls">
          <div className="search-filter">
            <input
              type="text"
              placeholder="Tìm kiếm trung tâm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <select
              value={filterField}
              onChange={(e) => setFilterField(e.target.value)}
              className="filter-select"
            >
              <option value="all">Tất cả lĩnh vực</option>
              {uniqueFields.map(field => (
                <option key={field} value={field}>{field}</option>
              ))}
            </select>
          </div>
          
          <button
            onClick={() => setShowForm(true)}
            className="add-btn"
          >
            + Thêm trung tâm mới
          </button>
        </div>

        {showForm && (
          <CenterForm
            center={editingCenter}
            onSubmit={editingCenter ? updateCenter : addCenter}
            onCancel={cancelEdit}
          />
        )}

        <div className="centers-container">
          {filteredCenters.length === 0 ? (
            <div className="empty-state">
              {centers.length === 0 ? (
                <>
                  <div className="empty-icon">🏢</div>
                  <h3>Chưa có trung tâm nào</h3>
                  <p>Hãy thêm trung tâm đầu tiên của bạn!</p>
                </>
              ) : (
                <>
                  <div className="empty-icon">🔍</div>
                  <h3>Không tìm thấy trung tâm</h3>
                  <p>Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc.</p>
                </>
              )}
            </div>
          ) : (
            <div className="centers-grid">
              {filteredCenters.map(center => (
                <CenterCard
                  key={center.id}
                  center={center}
                  onEdit={startEdit}
                  onDelete={deleteCenter}
                />
              ))}
            </div>
          )}
        </div>

        {centers.length > 0 && (
          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Tổng số trung tâm:</span>
              <span className="stat-value">{centers.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Lĩnh vực:</span>
              <span className="stat-value">{uniqueFields.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Hiển thị:</span>
              <span className="stat-value">{filteredCenters.length}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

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

export default App
