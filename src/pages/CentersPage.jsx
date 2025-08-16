import React from 'react'
import CenterCard from '../components/CenterCard'
import CenterForm from '../components/CenterForm'

function CentersPage({ 
  centers, 
  filteredCenters, 
  onEdit, 
  onDelete, 
  showForm, 
  editingItem, 
  onCancel,
  addCenter,
  updateCenter
}) {
  if (filteredCenters.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🏢</div>
        <h3>Chưa có trung tâm nào</h3>
        <p>Hãy thêm trung tâm đầu tiên của bạn!</p>
      </div>
    )
  }

  return (
    <>
      {showForm && (
        <CenterForm
          center={editingItem}
          onSubmit={editingItem ? updateCenter : addCenter}
          onCancel={onCancel}
        />
      )}

      <div className="centers-grid">
        {filteredCenters.map(center => (
          <CenterCard
            key={center.id}
            center={center}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  )
}

export default CentersPage 