import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [centers, setCenters] = useState([])
  const [projects, setProjects] = useState([])
  const [activeTab, setActiveTab] = useState('centers') // 'centers' or 'projects'
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterField, setFilterField] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedCenters = localStorage.getItem('centers')
    const savedProjects = localStorage.getItem('projects')
    if (savedCenters) {
      setCenters(JSON.parse(savedCenters))
    }
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects))
    }
  }, [])

  // Save data to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('centers', JSON.stringify(centers))
  }, [centers])

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects))
  }, [projects])

  // Center Management Functions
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
    setEditingItem(null)
    setShowForm(false)
  }

  const deleteCenter = (id) => {
    // Check if center has associated projects
    const hasProjects = projects.some(project => project.centerId === id)
    if (hasProjects) {
      alert('Không thể xóa trung tâm này vì có dự án đang liên kết!')
      return
    }
    
    if (window.confirm('Bạn có chắc chắn muốn xóa trung tâm này?')) {
      setCenters(centers.filter(center => center.id !== id))
    }
  }

  // Project Management Functions
  const addProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      ...projectData,
      createdAt: new Date().toLocaleString()
    }
    setProjects([...projects, newProject])
    setShowForm(false)
  }

  const updateProject = (id, projectData) => {
    setProjects(projects.map(project => 
      project.id === id ? { ...project, ...projectData, updatedAt: new Date().toLocaleString() } : project
    ))
    setEditingItem(null)
    setShowForm(false)
  }

  const deleteProject = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa dự án này?')) {
      setProjects(projects.filter(project => project.id !== id))
    }
  }

  // Common Functions
  const startEdit = (item) => {
    setEditingItem(item)
    setShowForm(true)
  }

  const cancelEdit = () => {
    setShowForm(false)
    setEditingItem(null)
  }

  // Filtering and Search
  const filteredCenters = centers.filter(center => {
    const matchesSearch = center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         center.field.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         center.address.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (filterField === 'all') return matchesSearch
    return matchesSearch && center.field === filterField
  })

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    let matchesStatus = true
    if (filterStatus !== 'all') {
      matchesStatus = project.status === filterStatus
    }
    
    return matchesSearch && matchesStatus
  })

  const uniqueFields = [...new Set(centers.map(center => center.field))]
  const uniqueStatuses = [...new Set(projects.map(project => project.status))]

  // Get center name by ID
  const getCenterName = (centerId) => {
    const center = centers.find(c => c.id === centerId)
    return center ? center.name : 'Không tìm thấy'
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>🏢 Quản lý Trung tâm & Dự án</h1>
          <p>Hệ thống quản lý thông tin trung tâm đào tạo và dự án</p>
        </header>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === 'centers' ? 'active' : ''}`}
            onClick={() => setActiveTab('centers')}
          >
            🏢 Trung tâm ({centers.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            📋 Dự án ({projects.length})
          </button>
        </div>

        <div className="controls">
          <div className="search-filter">
            <input
              type="text"
              placeholder={activeTab === 'centers' ? "Tìm kiếm trung tâm..." : "Tìm kiếm dự án..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {activeTab === 'centers' ? (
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
            ) : (
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="filter-select"
              >
                <option value="all">Tất cả trạng thái</option>
                {uniqueStatuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            )}
          </div>
          
          <button
            onClick={() => setShowForm(true)}
            className="add-btn"
          >
            + {activeTab === 'centers' ? 'Thêm trung tâm mới' : 'Thêm dự án mới'}
          </button>
        </div>

        {showForm && (
          activeTab === 'centers' ? (
            <CenterForm
              center={editingItem}
              onSubmit={editingItem ? updateCenter : addCenter}
              onCancel={cancelEdit}
            />
          ) : (
            <ProjectForm
              project={editingItem}
              centers={centers}
              onSubmit={editingItem ? updateProject : addProject}
              onCancel={cancelEdit}
            />
          )
        )}

        <div className="content-container">
          {activeTab === 'centers' ? (
            <CentersList
              centers={filteredCenters}
              onEdit={startEdit}
              onDelete={deleteCenter}
            />
          ) : (
            <ProjectsList
              projects={filteredProjects}
              centers={centers}
              onEdit={startEdit}
              onDelete={deleteProject}
              getCenterName={getCenterName}
            />
          )}
        </div>

        {/* Stats */}
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Tổng trung tâm:</span>
            <span className="stat-value">{centers.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Tổng dự án:</span>
            <span className="stat-value">{projects.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Lĩnh vực:</span>
            <span className="stat-value">{uniqueFields.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Trạng thái:</span>
            <span className="stat-value">{uniqueStatuses.length}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Center Form Component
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

// Project Form Component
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

// Centers List Component
function CentersList({ centers, onEdit, onDelete }) {
  if (centers.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🏢</div>
        <h3>Chưa có trung tâm nào</h3>
        <p>Hãy thêm trung tâm đầu tiên của bạn!</p>
      </div>
    )
  }

  return (
    <div className="centers-grid">
      {centers.map(center => (
        <CenterCard
          key={center.id}
          center={center}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

// Projects List Component
function ProjectsList({ projects, centers, onEdit, onDelete, getCenterName }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>Chưa có dự án nào</h3>
        <p>Hãy thêm dự án đầu tiên của bạn!</p>
      </div>
    )
  }

  return (
    <div className="projects-grid">
      {projects.map(project => (
        <ProjectCard
          key={project.id}
          project={project}
          centerName={getCenterName(project.centerId)}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

// Center Card Component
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

// Project Card Component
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

export default App
