import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAllUsers, updateUserRole, getAllCampaignsAdmin } from '../services/adminService';
import { approveCampaign } from '../services/campaignService';
import '../styles/AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const { user, authToken, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingRoles, setUpdatingRoles] = useState({});

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/home');
      return;
    }

    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        if (activeTab === 'users') {
          const resp = await getAllUsers(authToken);
          if (resp.success) setUsers(resp.data);
          else setError(resp.message || 'Failed to load users');
        } else {
          const resp = await getAllCampaignsAdmin(authToken);
          if (resp.success) setCampaigns(resp.data);
          else setError(resp.message || 'Failed to load campaigns');
        }
      } catch (err) {
        console.error('Error loading data:', err);
        setError(err.message || 'Failed to load data');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [activeTab, authToken, user, navigate]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      setUpdatingRoles((prev) => ({ ...prev, [userId]: true }));
      const resp = await updateUserRole(userId, newRole, authToken);
      if (resp.success) {
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
        );
      } else {
        setError(resp.message || 'Failed to update role');
      }
    } catch (err) {
      console.error('Error updating role:', err);
      setError(err.message || 'Failed to update role');
    } finally {
      setUpdatingRoles((prev) => ({ ...prev, [userId]: false }));
    }
  };

  const handleApproveCampaign = async (campaignId) => {
    try {
      const resp = await approveCampaign(campaignId, authToken);
      if (resp.success) {
        setCampaigns((prev) =>
          prev.map((c) =>
            c.id === campaignId
              ? { ...c, isApproved: true, status: 'active' }
              : c
          )
        );
      } else {
        setError(resp.message || 'Failed to approve campaign');
      }
    } catch (err) {
      console.error('Error approving campaign:', err);
      setError(err.message || 'Failed to approve campaign');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (user && user.role !== 'admin') {
    return null;
  }

  return (
    <div className="admin-dashboard">
      <nav className="admin-navbar">
        <div className="admin-navbar-content">
          <h1>Admin Dashboard</h1>
          <div className="admin-navbar-actions">
            <button onClick={() => navigate('/home')} className="btn-secondary">
              Home
            </button>
            <button onClick={handleLogout} className="btn-danger">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="admin-container">
        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 Users Management
          </button>
          <button
            className={`tab-btn ${activeTab === 'campaigns' ? 'active' : ''}`}
            onClick={() => setActiveTab('campaigns')}
          >
            📋 Campaigns Approval
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {isLoading ? (
          <div className="loading">Loading data...</div>
        ) : activeTab === 'users' ? (
          <div className="users-section">
            <h2>Manage Users</h2>
            <div className="users-table">
              <div className="table-header">
                <div className="col-name">Name</div>
                <div className="col-email">Email</div>
                <div className="col-role">Current Role</div>
                <div className="col-action">Change Role</div>
              </div>

              {users.map((u) => (
                <div key={u.id} className="table-row">
                  <div className="col-name">{u.name}</div>
                  <div className="col-email">{u.email}</div>
                  <div className="col-role">
                    <span className={`role-badge role-${u.role}`}>{u.role}</span>
                  </div>
                  <div className="col-action">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      disabled={updatingRoles[u.id]}
                      className="role-select"
                    >
                      <option value="user">User</option>
                      <option value="small_business">Small Business</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="campaigns-section">
            <h2>Approve Campaigns</h2>
            <div className="campaigns-grid">
              {campaigns.map((campaign) => (
                <div key={campaign.id} className="campaign-card">
                  <div className="card-header">
                    <h3>{campaign.name}</h3>
                    <span className={`status-badge ${campaign.isApproved ? 'approved' : 'pending'}`}>
                      {campaign.isApproved ? '✓ Approved' : '⏳ Pending'}
                    </span>
                  </div>

                  <p className="card-description">{campaign.description}</p>

                  <div className="card-meta">
                    <p><strong>Creator:</strong> {campaign.User?.name || 'Unknown'}</p>
                    <p><strong>Status:</strong> {campaign.status}</p>
                  </div>

                  {!campaign.isApproved && (
                    <button
                      onClick={() => handleApproveCampaign(campaign.id)}
                      className="btn-approve"
                    >
                      Approve Campaign
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
