import React, { useState, useEffect } from 'react'
import './App.css'

// Import components
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Dashboard from './components/Dashboard'
import Login from './components/Login'

// Import pages
import CentersPage from './pages/CentersPage'
import ProjectsPage from './pages/ProjectsPage'
import FreshersPage from './pages/FreshersPage'

// Import fake data
import { fakeCenters, fakeProjects, fakeFreshers } from './data/fakeData'

function App() {
  // Authentication state
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // App state
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  
  // Data state
  const [centers, setCenters] = useState([])
  const [projects, setProjects] = useState([])
  const [freshers, setFreshers] = useState([])
  
  // Form state
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  
  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('')
  const [filterValue, setFilterValue] = useState('')

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (error) {
        console.error('Error parsing saved user data:', error)
        localStorage.removeItem('user')
      }
    }
  }, [])

  // Load data from localStorage or use fake data
  useEffect(() => {
    const savedCenters = localStorage.getItem('centers')
    const savedProjects = localStorage.getItem('projects')
    const savedFreshers = localStorage.getItem('freshers')

    if (savedCenters && savedProjects && savedFreshers) {
      try {
        setCenters(JSON.parse(savedCenters))
        setProjects(JSON.parse(savedProjects))
        setFreshers(JSON.parse(savedFreshers))
      } catch (error) {
        console.error('Error parsing saved data:', error)
        // Fallback to fake data
        setCenters(fakeCenters)
        setProjects(fakeProjects)
        setFreshers(fakeFreshers)
      }
    } else {
      // Use fake data for initial load
      setCenters(fakeCenters)
      setProjects(fakeProjects)
      setFreshers(fakeFreshers)
    }
  }, [])

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (centers.length > 0) {
      localStorage.setItem('centers', JSON.stringify(centers))
    }
  }, [centers])

  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem('projects', JSON.stringify(projects))
    }
  }, [projects])

  useEffect(() => {
    if (freshers.length > 0) {
      localStorage.setItem('freshers', JSON.stringify(freshers))
    }
  }, [freshers])

  // Authentication handlers
  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
    setActiveTab('dashboard')
  }

  // If not authenticated, show login page
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  // Helper functions
  const getCenterName = (centerId) => {
    const center = centers.find(c => c.id === centerId)
    return center ? center.name : 'Không xác định'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Không xác định'
    const date = new Date(dateString)
    return date.toLocaleDateString('vi-VN')
  }

  // CRUD operations for Centers
  const addCenter = (centerData) => {
    const newCenter = {
      ...centerData,
      id: Date.now()
    }
    setCenters(prev => [...prev, newCenter])
    setShowForm(false)
    setEditingItem(null)
  }

  const updateCenter = (centerData) => {
    setCenters(prev => prev.map(center => 
      center.id === centerData.id ? centerData : center
    ))
    setShowForm(false)
    setEditingItem(null)
  }

  const deleteCenter = (centerId) => {
    // Check if center has associated projects or freshers
    const hasProjects = projects.some(project => project.centerId === centerId)
    const hasFreshers = freshers.some(fresher => fresher.centerId === centerId)
    
    if (hasProjects || hasFreshers) {
      alert('Không thể xóa trung tâm này vì có dự án hoặc fresher liên quan!')
      return
    }
    
    setCenters(prev => prev.filter(center => center.id !== centerId))
  }

  // CRUD operations for Projects
  const addProject = (projectData) => {
    const newProject = {
      ...projectData,
      id: Date.now()
    }
    setProjects(prev => [...prev, newProject])
    setShowForm(false)
    setEditingItem(null)
  }

  const updateProject = (projectData) => {
    setProjects(prev => prev.map(project => 
      project.id === projectData.id ? projectData : project
    ))
    setShowForm(false)
    setEditingItem(null)
  }

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(project => project.id !== projectId))
  }

  // CRUD operations for Freshers
  const addFresher = (fresherData) => {
    const newFresher = {
      ...fresherData,
      id: Date.now()
    }
    setFreshers(prev => [...prev, newFresher])
    setShowForm(false)
    setEditingItem(null)
  }

  const updateFresher = (fresherData) => {
    setFreshers(prev => prev.map(fresher => 
      fresher.id === fresherData.id ? fresherData : fresher
    ))
    setShowForm(false)
    setEditingItem(null)
  }

  const deleteFresher = (fresherId) => {
    setFreshers(prev => prev.filter(fresher => fresher.id !== fresherId))
  }

  // Edit handlers
  const handleEdit = (item, type) => {
    setEditingItem(item)
    setShowForm(true)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingItem(null)
  }

  // Tab change handler
  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setShowForm(false)
    setEditingItem(null)
    setSearchTerm('')
    setFilterValue('')
  }

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  // Filtered data based on search and filter
  const getFilteredData = () => {
    let filteredData = []
    
    switch (activeTab) {
      case 'centers':
        filteredData = centers.filter(center => 
          center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          center.field.toLowerCase().includes(searchTerm.toLowerCase()) ||
          center.address.toLowerCase().includes(searchTerm.toLowerCase())
        )
        if (filterValue) {
          filteredData = filteredData.filter(center => center.field === filterValue)
        }
        break
        
      case 'projects':
        filteredData = projects.filter(project => 
          project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          getCenterName(project.centerId).toLowerCase().includes(searchTerm.toLowerCase())
        )
        if (filterValue) {
          filteredData = filteredData.filter(project => project.status === filterValue)
        }
        break
        
      case 'freshers':
        filteredData = freshers.filter(fresher => 
          fresher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (fresher.address && fresher.address.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (fresher.description && fresher.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
          getCenterName(fresher.centerId).toLowerCase().includes(searchTerm.toLowerCase())
        )
        if (filterValue) {
          filteredData = filteredData.filter(fresher => fresher.gender === filterValue)
        }
        break
        
      default:
        filteredData = []
    }
    
    return filteredData
  }

  const filteredData = getFilteredData()

  // Get unique values for filter options
  const getFilterOptions = () => {
    switch (activeTab) {
      case 'centers':
        return [...new Set(centers.map(center => center.field))]
      case 'projects':
        return ['Đang thực hiện', 'Hoàn thành', 'Tạm dừng', 'Hủy bỏ']
      case 'freshers':
        return ['Nam', 'Nữ']
      default:
        return []
    }
  }

  const filterOptions = getFilterOptions()

  return (
    <div className="app">
      <Header 
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        user={user}
        onLogout={handleLogout}
      />
      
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
            <h1 className="page-title">
              {activeTab === 'dashboard' && 'Dashboard - Tổng quan hệ thống'}
              {activeTab === 'centers' && 'Quản lý Trung tâm'}
              {activeTab === 'projects' && 'Quản lý Dự án'}
              {activeTab === 'freshers' && 'Quản lý Fresher'}
            </h1>
            <p className="page-description">
              {activeTab === 'dashboard' && 'Thống kê và phân tích dữ liệu hệ thống quản lý'}
              {activeTab === 'centers' && 'Quản lý thông tin các trung tâm đào tạo'}
              {activeTab === 'projects' && 'Quản lý các dự án đang thực hiện'}
              {activeTab === 'freshers' && 'Quản lý thông tin fresher tại các trung tâm'}
            </p>
          </div>

          {activeTab === 'dashboard' ? (
            <Dashboard centers={centers} projects={projects} freshers={freshers} />
          ) : (
            <>
              {/* Controls */}
              <div className="controls">
                <div className="search-filter">
                  <input
                    type="text"
                    placeholder={`Tìm kiếm ${activeTab === 'centers' ? 'trung tâm' : activeTab === 'projects' ? 'dự án' : 'fresher'}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                  {filterOptions.length > 0 && (
                    <select
                      value={filterValue}
                      onChange={(e) => setFilterValue(e.target.value)}
                      className="filter-select"
                    >
                      <option value="">Tất cả</option>
                      {filterOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  )}
                </div>
                
                <button
                  onClick={() => setShowForm(true)}
                  className="add-btn"
                >
                  Thêm {activeTab === 'centers' ? 'Trung tâm' : activeTab === 'projects' ? 'Dự án' : 'Fresher'}
                </button>
              </div>

              {/* Stats */}
              <div className="stats">
                <div className="stat-item">
                  <span className="stat-label">Tổng số:</span>
                  <span className="stat-value">{filteredData.length}</span>
                </div>
                {searchTerm && (
                  <div className="stat-item">
                    <span className="stat-label">Kết quả tìm kiếm:</span>
                    <span className="stat-value">{filteredData.length}</span>
                  </div>
                )}
                {filterValue && (
                  <div className="stat-item">
                    <span className="stat-label">Đã lọc theo:</span>
                    <span className="stat-value">{filterValue}</span>
                  </div>
                )}
              </div>

              {/* Pages */}
              {activeTab === 'centers' && (
                <CentersPage
                  centers={centers}
                  filteredCenters={filteredData}
                  onEdit={(center) => handleEdit(center, 'center')}
                  onDelete={deleteCenter}
                  showForm={showForm}
                  editingItem={editingItem}
                  onCancel={handleCancel}
                  addCenter={addCenter}
                  updateCenter={updateCenter}
                />
              )}
              
              {activeTab === 'projects' && (
                <ProjectsPage
                  projects={projects}
                  filteredProjects={filteredData}
                  centers={centers}
                  onEdit={(project) => handleEdit(project, 'project')}
                  onDelete={deleteProject}
                  showForm={showForm}
                  editingItem={editingItem}
                  onCancel={handleCancel}
                  addProject={addProject}
                  updateProject={updateProject}
                  getCenterName={getCenterName}
                />
              )}
              
              {activeTab === 'freshers' && (
                <FreshersPage
                  freshers={freshers}
                  filteredFreshers={filteredData}
                  centers={centers}
                  onEdit={(fresher) => handleEdit(fresher, 'fresher')}
                  onDelete={deleteFresher}
                  showForm={showForm}
                  editingItem={editingItem}
                  onCancel={handleCancel}
                  addFresher={addFresher}
                  updateFresher={updateFresher}
                  getCenterName={getCenterName}
                  formatDate={formatDate}
                />
              )}
            </>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

export default App
