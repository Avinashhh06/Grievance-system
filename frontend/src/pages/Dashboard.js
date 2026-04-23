import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import API from '../utils/api';
import GrievanceForm from '../components/GrievanceForm';
import GrievanceList from '../components/GrievanceList';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingGrievance, setEditingGrievance] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState('list'); // 'list' | 'submit'

  const showSuccess = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const showError = (msg) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(''), 4000);
  };

  // Fetch all grievances
  const fetchGrievances = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get('/grievances');
      setGrievances(res.data.grievances);
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to load grievances');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGrievances();
  }, [fetchGrievances]);

  // Search grievances
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return fetchGrievances();

    setIsSearching(true);
    setLoading(true);
    try {
      const res = await API.get(`/grievances/search?title=${encodeURIComponent(searchQuery)}`);
      setGrievances(res.data.grievances);
    } catch (err) {
      showError(err.response?.data?.message || 'Search failed');
    } finally {
      setLoading(false);
      setIsSearching(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    fetchGrievances();
  };

  // Create grievance
  const handleCreate = async (formData) => {
    try {
      await API.post('/grievances', formData);
      showSuccess('Grievance submitted successfully!');
      setActiveTab('list');
      fetchGrievances();
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to submit grievance');
    }
  };

  // Update grievance
  const handleUpdate = async (formData) => {
    try {
      await API.put(`/grievances/${editingGrievance._id}`, formData);
      showSuccess('Grievance updated successfully!');
      setEditingGrievance(null);
      fetchGrievances();
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to update grievance');
    }
  };

  // Delete grievance
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this grievance?')) return;
    try {
      await API.delete(`/grievances/${id}`);
      showSuccess('Grievance deleted successfully!');
      fetchGrievances();
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to delete grievance');
    }
  };

  const handleEdit = (grievance) => {
    setEditingGrievance(grievance);
    setActiveTab('list');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const pendingCount = grievances.filter((g) => g.status === 'Pending').length;
  const resolvedCount = grievances.filter((g) => g.status === 'Resolved').length;

  return (
    <div className="dashboard">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="brand-icon">🎓</span>
          <span className="brand-name">Grievance Portal</span>
        </div>
        <div className="navbar-user">
          <span className="user-greeting">👋 {user?.name}</span>
          <button className="btn btn-logout" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-container">
        {/* Alerts */}
        {successMsg && <div className="alert alert-success">{successMsg}</div>}
        {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-card stat-total">
            <div className="stat-number">{grievances.length}</div>
            <div className="stat-label">Total Grievances</div>
          </div>
          <div className="stat-card stat-pending">
            <div className="stat-number">{pendingCount}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card stat-resolved">
            <div className="stat-number">{resolvedCount}</div>
            <div className="stat-label">Resolved</div>
          </div>
        </div>

        {/* Edit Form (shown inline when editing) */}
        {editingGrievance && (
          <GrievanceForm
            onSubmit={handleUpdate}
            initialData={editingGrievance}
            onCancel={() => setEditingGrievance(null)}
            isEditing={true}
          />
        )}

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'list' ? 'active' : ''}`}
            onClick={() => setActiveTab('list')}
          >
            📋 My Grievances
          </button>
          <button
            className={`tab ${activeTab === 'submit' ? 'active' : ''}`}
            onClick={() => setActiveTab('submit')}
          >
            ➕ Submit New
          </button>
        </div>

        {/* Submit Form Tab */}
        {activeTab === 'submit' && (
          <GrievanceForm onSubmit={handleCreate} isEditing={false} />
        )}

        {/* List Tab */}
        {activeTab === 'list' && (
          <div className="card">
            <div className="list-header">
              <h2 className="card-title">📋 My Grievances</h2>
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="search-form">
                <input
                  type="text"
                  placeholder="Search by title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                <button type="submit" className="btn btn-search" disabled={isSearching}>
                  🔍 Search
                </button>
                {searchQuery && (
                  <button type="button" className="btn btn-secondary" onClick={handleClearSearch}>
                    ✕ Clear
                  </button>
                )}
              </form>
            </div>

            <GrievanceList
              grievances={grievances}
              onEdit={handleEdit}
              onDelete={handleDelete}
              loading={loading}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
