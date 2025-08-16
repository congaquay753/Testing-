import React from 'react'
import { Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend, Title)

function Dashboard({ centers, projects, freshers }) {
  // Tính toán thống kê
  const totalCenters = centers.length
  const totalProjects = projects.length
  const totalFreshers = freshers.length

  // Tính toán fresher theo trung tâm cho biểu đồ
  const freshersByCenter = centers.map(center => {
    const count = freshers.filter(fresher => fresher.centerId === center.id).length
    return {
      centerName: center.name,
      count: count,
      field: center.field
    }
  }).filter(item => item.count > 0) // Chỉ hiển thị trung tâm có fresher

  // Chuẩn bị dữ liệu cho biểu đồ
  const chartData = {
    labels: freshersByCenter.map(item => `${item.centerName} (${item.field})`),
    datasets: [
      {
        data: freshersByCenter.map(item => item.count),
        backgroundColor: [
          '#FF6384', // Hồng
          '#36A2EB', // Xanh dương
          '#FFCE56', // Vàng
          '#4BC0C0', // Xanh lá
          '#9966FF', // Tím
          '#FF9F40', // Cam
          '#FF6384', // Hồng
          '#C9CBCF', // Xám
          '#4BC0C0', // Xanh lá
          '#FF6384'  // Hồng
        ],
        borderColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40',
          '#FF6384',
          '#C9CBCF',
          '#4BC0C0',
          '#FF6384'
        ],
        borderWidth: 2,
        hoverOffset: 4
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 12
          }
        }
      },
      title: {
        display: true,
        text: 'Thống kê Fresher theo Trung tâm',
        font: {
          size: 16,
          weight: 'bold'
        },
        padding: {
          top: 10,
          bottom: 20
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || ''
            const value = context.parsed || 0
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = ((value / total) * 100).toFixed(1)
            return `${label}: ${value} fresher (${percentage}%)`
          }
        }
      }
    }
  }

  // Tính tổng fresher có trong biểu đồ
  const totalFreshersInChart = freshersByCenter.reduce((sum, item) => sum + item.count, 0)

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>📊 Dashboard - Tổng quan hệ thống</h2>
        <p>Thống kê và phân tích dữ liệu hệ thống quản lý</p>
      </div>

      {/* Thống kê tổng quan */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏢</div>
          <div className="stat-content">
            <h3 className="stat-number">{totalCenters}</h3>
            <p className="stat-label">Tổng Trung tâm</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3 className="stat-number">{totalProjects}</h3>
            <p className="stat-label">Tổng Dự án</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3 className="stat-number">{totalFreshers}</h3>
            <p className="stat-label">Tổng Fresher</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3 className="stat-number">{freshersByCenter.length}</h3>
            <p className="stat-label">Trung tâm có Fresher</p>
          </div>
        </div>
      </div>

      {/* Biểu đồ và thống kê chi tiết */}
      <div className="charts-section">
        <div className="chart-container">
          <div className="chart-wrapper">
            <Pie data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-stats">
          <h3>📊 Thống kê chi tiết</h3>
          
          {freshersByCenter.length > 0 ? (
            <div className="stats-list">
              {freshersByCenter.map((item, index) => {
                const percentage = ((item.count / totalFreshersInChart) * 100).toFixed(1)
                return (
                  <div key={index} className="stat-item">
                    <div className="stat-item-header">
                      <span className="stat-item-name">{item.centerName}</span>
                      <span className="stat-item-count">{item.count} fresher</span>
                    </div>
                    <div className="stat-item-details">
                      <span className="stat-item-field">{item.field}</span>
                      <span className="stat-item-percentage">{percentage}%</span>
                    </div>
                    <div className="stat-item-bar">
                      <div 
                        className="stat-item-progress" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="no-data">
              <p>Chưa có dữ liệu fresher để hiển thị biểu đồ</p>
            </div>
          )}

          <div className="chart-summary">
            <div className="summary-item">
              <span className="summary-label">Tổng fresher trong biểu đồ:</span>
              <span className="summary-value">{totalFreshersInChart}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Trung bình fresher/trung tâm:</span>
              <span className="summary-value">
                {freshersByCenter.length > 0 ? (totalFreshersInChart / freshersByCenter.length).toFixed(1) : 0}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Thống kê bổ sung */}
      <div className="additional-stats">
        <div className="stat-section">
          <h3>🏷️ Thống kê theo lĩnh vực</h3>
          <div className="field-stats">
            {Object.entries(centers.reduce((acc, center) => {
              const field = center.field
              if (!acc[field]) {
                acc[field] = {
                  centers: 0,
                  projects: 0,
                  freshers: 0
                }
              }
              acc[field].centers++
              acc[field].projects += projects.filter(p => p.centerId === center.id).length
              acc[field].freshers += freshers.filter(f => f.centerId === center.id).length
              return acc
            }, {})).map(([field, stats]) => (
              <div key={field} className="field-stat">
                <span className="field-name">{field}</span>
                <span className="field-counts">
                  {stats.centers} trung tâm • {stats.projects} dự án • {stats.freshers} fresher
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="stat-section">
          <h3>📊 Thống kê trạng thái dự án</h3>
          <div className="status-stats">
            {['Chưa bắt đầu', 'Đang thực hiện', 'Hoàn thành', 'Tạm dừng', 'Hủy bỏ'].map(status => {
              const count = projects.filter(p => p.status === status).length
              if (count === 0) return null
              return (
                <div key={status} className="status-stat">
                  <span className="status-name">{status}</span>
                  <span className="status-count">{count} dự án</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard 