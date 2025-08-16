import React from 'react'
import ProjectCard from '../components/ProjectCard'
import ProjectForm from '../components/ProjectForm'

function ProjectsPage({ 
  projects, 
  filteredProjects, 
  centers,
  onEdit, 
  onDelete, 
  showForm, 
  editingItem, 
  onCancel,
  addProject,
  updateProject,
  getCenterName
}) {
  if (filteredProjects.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>Chưa có dự án nào</h3>
        <p>Hãy thêm dự án đầu tiên của bạn!</p>
      </div>
    )
  }

  return (
    <>
      {showForm && (
        <ProjectForm
          project={editingItem}
          centers={centers}
          onSubmit={editingItem ? updateProject : addProject}
          onCancel={onCancel}
        />
      )}

      <div className="projects-grid">
        {filteredProjects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            centerName={getCenterName(project.centerId)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  )
}

export default ProjectsPage 