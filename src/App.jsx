import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import CentersPage from './pages/CentersPage'
import ProjectsPage from './pages/ProjectsPage'
import FreshersPage from './pages/FreshersPage'
import Dashboard from './components/Dashboard'
import { fakeCenters, fakeProjects, fakeFreshers } from './data/fakeData'

function App() {
  const [centers, setCenters] = useState([])
  const [projects, setProjects] = useState([])
  const [freshers, setFreshers] = useState([])
  const [activeTab, setActiveTab] = useState('dashboard') // 'dashboard', 'centers', 'projects', or 'freshers'
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterField, setFilterField] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterGender, setFilterGender] = useState('all')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  // Load data from localStorage on component mount, or use fake data if empty
  useEffect(() => {
    const savedCenters = localStorage.getItem('centers')
    const savedProjects = localStorage.getItem('projects')
    const savedFreshers = localStorage.getItem('freshers')
    
    if (savedCenters && JSON.parse(savedCenters).length > 0) {
      setCenters(JSON.parse(savedCenters))
    } else {
      setCenters(fakeCenters)
    }
    
    if (savedProjects && JSON.parse(savedProjects).length > 0) {
      setProjects(JSON.parse(savedProjects))
    } else {
      setProjects(fakeProjects)
    }
    
    if (savedFreshers && JSON.parse(savedFreshers).length > 0) {
      setFreshers(JSON.parse(savedFreshers))
    } else {
      setFreshers(fakeFreshers)
    }
  }, [])

  // Save data to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('centers', JSON.stringify(centers))
  }, [centers])

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects))
  }, [projects])

  useEffect(() => {
    localStorage.setItem('freshers', JSON.stringify(freshers))
  }, [freshers])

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
    // Check if center has associated projects or freshers
    const hasProjects = projects.some(project => project.centerId === id)
    const hasFreshers = freshers.some(fresher => fresher.centerId === id)
    
    if (hasProjects || hasFreshers) {
      alert('Không thể xóa trung tâm này vì có dự án hoặc fresher đang liên kết!')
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

  // Fresher Management Functions
  const addFresher = (fresherData) => {
    const newFresher = {
      id: Date.now(),
      ...fresherData,
      createdAt: new Date().toLocaleString()
    }
    setFreshers([...freshers, newFresher])
    setShowForm(false)
  }

  const updateFresher = (id, fresherData) => {
    setFreshers(freshers.map(fresher => 
      fresher.id === id ? { ...fresher, ...fresherData, updatedAt: new Date().toLocaleString() } : fresher
    ))
    setEditingItem(null)
    setShowForm(false)
  }

  const deleteFresher = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa fresher này?')) {
      setFreshers(freshers.filter(fresher => fresher.id !== id))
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

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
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

  const filteredFreshers = freshers.filter(fresher => {
    const matchesSearch = fresher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fresher.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (fresher.address && fresher.address.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (fresher.description && fresher.description.toLowerCase().includes(searchTerm.toLowerCase()))
    
    let matchesGender = true
    if (filterGender !== 'all') {
      matchesGender = fresher.gender === filterGender
    }
    
    return matchesSearch && matchesGender
  })

  const uniqueFields = [...new Set(centers.map(center => center.field))]
  const uniqueStatuses = [...new Set(projects.map(project => project.status))]
  const uniqueGenders = [...new Set(freshers.map(fresher => fresher.gender))]

  // Get center name by ID
  const getCenterName = (centerId) => {
    const center = centers.find(c => c.id === centerId)
    return center ? center.name : 'Không tìm thấy'
  }

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('vi-VN')
    } catch {
      return dateString
    }
  }

  return (
    <div className="app">
      <Header onToggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
      
      <div className="main-container">
        <Sidebar 
          activeTab={activeTab}
          onTabChange={handleTabChange}
          isOpen={isSidebarOpen}
          centers={centers}
          projects={projects}
          freshers={freshers}
        />
        
        <div className="main-content">
          <div className="content-header">
            <h2 className="page-title">
              {activeTab === 'dashboard' && '📊 Dashboard - Tổng quan hệ thống'}
              {activeTab === 'centers' && '🏢 Quản lý Trung tâm'}
              {activeTab === 'projects' && '📋 Quản lý Dự án'}
              {activeTab === 'freshers' && '👥 Quản lý Fresher'}
            </h2>
            <p className="page-description">
              {activeTab === 'dashboard' && 'Thống kê và phân tích dữ liệu hệ thống quản lý'}
              {activeTab === 'centers' && 'Quản lý thông tin trung tâm đào tạo'}
              {activeTab === 'projects' && 'Quản lý thông tin dự án'}
              {activeTab === 'freshers' && 'Quản lý thông tin fresher'}
            </p>
          </div>

          {/* Controls - chỉ hiển thị khi không phải dashboard */}
          {activeTab !== 'dashboard' && (
            <div className="controls">
              <div className="search-filter">
                <input
                  type="text"
                  placeholder={
                    activeTab === 'centers' ? "Tìm kiếm trung tâm..." : 
                    activeTab === 'projects' ? "Tìm kiếm dự án..." : 
                    "Tìm kiếm fresher..."
                  }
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
                ) : activeTab === 'projects' ? (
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
                ) : (
                  <select
                    value={filterGender}
                    onChange={(e) => setFilterGender(e.target.value)}
                    className="filter-select"
                  >
                    <option value="all">Tất cả giới tính</option>
                    {uniqueGenders.map(gender => (
                      <option key={gender} value={gender}>{gender}</option>
                    ))}
                  </select>
                )}
              </div>
              
              <button
                onClick={() => setShowForm(true)}
                className="add-btn"
              >
                + {
                  activeTab === 'centers' ? 'Thêm trung tâm mới' : 
                  activeTab === 'projects' ? 'Thêm dự án mới' : 
                  'Thêm fresher mới'
                }
              </button>
            </div>
          )}

          <div className="content-container">
            {activeTab === 'dashboard' ? (
              <Dashboard
                centers={centers}
                projects={projects}
                freshers={freshers}
              />
            ) : activeTab === 'centers' ? (
              <CentersPage
                centers={centers}
                filteredCenters={filteredCenters}
                onEdit={startEdit}
                onDelete={deleteCenter}
                showForm={showForm}
                editingItem={editingItem}
                onCancel={cancelEdit}
                addCenter={addCenter}
                updateCenter={updateCenter}
              />
            ) : activeTab === 'projects' ? (
              <ProjectsPage
                projects={projects}
                filteredProjects={filteredProjects}
                centers={centers}
                onEdit={startEdit}
                onDelete={deleteProject}
                showForm={showForm}
                editingItem={editingItem}
                onCancel={cancelEdit}
                addProject={addProject}
                updateProject={updateProject}
                getCenterName={getCenterName}
              />
            ) : (
              <FreshersPage
                freshers={freshers}
                filteredFreshers={filteredFreshers}
                centers={centers}
                onEdit={startEdit}
                onDelete={deleteFresher}
                showForm={showForm}
                editingItem={editingItem}
                onCancel={cancelEdit}
                addFresher={addFresher}
                updateFresher={updateFresher}
                getCenterName={getCenterName}
                formatDate={formatDate}
              />
            )}
          </div>

          {/* Stats - chỉ hiển thị khi không phải dashboard */}
          {activeTab !== 'dashboard' && (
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
                <span className="stat-label">Tổng fresher:</span>
                <span className="stat-value">{freshers.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Lĩnh vực:</span>
                <span className="stat-value">{uniqueFields.length}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
