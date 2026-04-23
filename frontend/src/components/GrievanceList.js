import React from 'react';

const categoryColors = {
  Academic: '#3b82f6',
  Hostel: '#f59e0b',
  Transport: '#10b981',
  Other: '#8b5cf6',
};

const GrievanceList = ({ grievances, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="empty-state">
        <div className="spinner" />
        <p>Loading grievances...</p>
      </div>
    );
  }

  if (grievances.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>No grievances found</h3>
        <p>Submit your first grievance using the form above.</p>
      </div>
    );
  }

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="grievance-list">
      {grievances.map((g) => (
        <div key={g._id} className="grievance-card">
          <div className="grievance-header">
            <div className="grievance-meta">
              <span
                className="badge"
                style={{ backgroundColor: categoryColors[g.category] || '#6b7280' }}
              >
                {g.category}
              </span>
              <span className={`status-badge ${g.status === 'Resolved' ? 'resolved' : 'pending'}`}>
                {g.status === 'Resolved' ? '✅' : '⏳'} {g.status}
              </span>
            </div>
            <span className="grievance-date">{formatDate(g.createdAt)}</span>
          </div>

          <h3 className="grievance-title">{g.title}</h3>
          <p className="grievance-desc">{g.description}</p>

          <div className="grievance-actions">
            <button
              className="btn btn-edit"
              onClick={() => onEdit(g)}
              title="Edit grievance"
            >
              ✏️ Edit
            </button>
            <button
              className="btn btn-delete"
              onClick={() => onDelete(g._id)}
              title="Delete grievance"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GrievanceList;
