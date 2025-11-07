'use client'
import { useState } from 'react'
import { getStudentsWithRisk } from '@/app/data/students'

export default function Dashboard() {
  const [sortBy, setSortBy] = useState('risk') // risk, name, class
  const studentsWithRisk = getStudentsWithRisk()
  
  // Sort students
  const sortedStudents = [...studentsWithRisk].sort((a, b) => {
    if (sortBy === 'risk') return b.risk.score - a.risk.score
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    if (sortBy === 'class') return a.class.localeCompare(b.class)
    return 0
  })

  const getRiskColor = (level) => {
    if (level === 'High') return '#ef4444' // Red
    if (level === 'Medium') return '#f59e0b' // Orange
    return '#10b981' // Green
  }

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#2c3e50', margin: 0 }}>
          Student Risk Dashboard
        </h1>
        <p style={{ color: '#6b7280', marginTop: '8px', fontSize: '15px' }}>
          Identify students who need intervention based on attendance, marks, and fees
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #e5e7eb',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>Total Students</div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: '#2c3e50', marginTop: '8px' }}>
            {studentsWithRisk.length}
          </div>
        </div>

        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #e5e7eb',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>High Risk</div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: '#ef4444', marginTop: '8px' }}>
            {studentsWithRisk.filter(s => s.risk.level === 'High').length}
          </div>
        </div>

        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #e5e7eb',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>Medium Risk</div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: '#f59e0b', marginTop: '8px' }}>
            {studentsWithRisk.filter(s => s.risk.level === 'Medium').length}
          </div>
        </div>

        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #e5e7eb',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>Low Risk</div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: '#10b981', marginTop: '8px' }}>
            {studentsWithRisk.filter(s => s.risk.level === 'Low').length}
          </div>
        </div>
      </div>

      {/* Sort Controls */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
        <label style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>Sort by:</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: '8px 12px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          <option value="risk">Risk Score (High to Low)</option>
          <option value="name">Name (A-Z)</option>
          <option value="class">Class</option>
        </select>
      </div>

      {/* Table */}
      <div style={{
        background: 'white',
        borderRadius: '8px',
        border: '1px solid #e5e7eb',
        overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '14px'
        }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#374151' }}>Name</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#374151' }}>Class</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#374151' }}>Risk Score</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#374151' }}>Risk Factors</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#374151' }}>Attendance</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600', color: '#374151' }}>Marks</th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents.map((student, index) => (
              <tr
                key={student.id}
                style={{
                  borderBottom: '1px solid #e5e7eb',
                  background: index % 2 === 0 ? '#ffffff' : '#f9fafb',
                  hover: { background: '#f3f4f6' }
                }}
              >
                <td style={{ padding: '16px', fontWeight: '500', color: '#2c3e50' }}>{student.name}</td>
                <td style={{ padding: '16px', color: '#6b7280' }}>{student.class}</td>
                <td style={{ padding: '16px' }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    background: getRiskColor(student.risk.level),
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '13px'
                  }}>
                    {student.risk.score}% - {student.risk.level}
                  </div>
                </td>
                <td style={{ padding: '16px', color: '#6b7280', fontSize: '13px' }}>
                  {student.risk.factors.length > 0 ? (
                    <ul style={{ margin: 0, paddingLeft: '20px' }}>
                      {student.risk.factors.map((factor, i) => (
                        <li key={i}>{factor}</li>
                      ))}
                    </ul>
                  ) : (
                    'None'
                  )}
                </td>
                <td style={{ padding: '16px', color: '#6b7280' }}>
                  {student.attendance}% ({student.presentDays}/{student.totalDays})
                </td>
                <td style={{ padding: '16px', color: '#6b7280' }}>
                  {student.averageMarks}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Responsive */}
      <style jsx>{`
        @media (max-width: 768px) {
          table {
            font-size: 12px !important;
          }
          th, td {
            padding: 12px !important;
          }
          h1 {
            font-size: 22px !important;
          }
        }
      `}</style>
    </div>
  )
}
