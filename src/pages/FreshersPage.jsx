import React from 'react'
import FresherCard from '../components/FresherCard'
import FresherForm from '../components/FresherForm'

function FreshersPage({ 
  freshers, 
  filteredFreshers, 
  centers,
  onEdit, 
  onDelete, 
  showForm, 
  editingItem, 
  onCancel,
  addFresher,
  updateFresher,
  getCenterName,
  formatDate
}) {
  if (filteredFreshers.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">👥</div>
        <h3>Chưa có fresher nào</h3>
        <p>Hãy thêm fresher đầu tiên của bạn!</p>
      </div>
    )
  }

  return (
    <>
      {showForm && (
        <FresherForm
          fresher={editingItem}
          centers={centers}
          onSubmit={editingItem ? updateFresher : addFresher}
          onCancel={onCancel}
        />
      )}

      <div className="freshers-grid">
        {filteredFreshers.map(fresher => (
          <FresherCard
            key={fresher.id}
            fresher={fresher}
            centerName={getCenterName(fresher.centerId)}
            onEdit={onEdit}
            onDelete={onDelete}
            formatDate={formatDate}
          />
        ))}
      </div>
    </>
  )
}

export default FreshersPage 