import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ManagementPages.css';

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      setFormData({
        name: parsedUser.name || '',
        email: parsedUser.email || '',
        phone: parsedUser.phone || '',
        address: parsedUser.address || '',
      });
    } catch (error) {
      console.error('Error parsing user data:', error);
      navigate('/login');
    }
    setLoading(false);
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = () => {
    setEditing(true);
  };

  const handleCancel = () => {
    setEditing(false);
    // Reset form to original user data
    setFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      address: user.address || '',
    });
  };

  const handleSave = () => {
    // Update localStorage with new data
    const updatedUser = {
      ...user,
      ...formData,
    };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditing(false);
    alert('Profile updated successfully!');
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">Loading profile...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Profile</h1>
        <div className="header-actions">
          <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">
            Back to Dashboard
          </button>
          <button onClick={handleLogout} className="btn btn-danger">
            Logout
          </button>
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="profile-info">
            <h2>{user.name}</h2>
            <span className={`badge badge-${user.role}`}>
              {user.role?.toUpperCase()}
            </span>
            {user.status && (
              <span className={`badge badge-${user.status === 'active' ? 'success' : 'danger'}`}>
                {user.status}
              </span>
            )}
          </div>
        </div>

        <div className="profile-details">
          <h3>Personal Information</h3>
          
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              {editing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control"
                />
              ) : (
                <p className="form-value">{user.name || 'Not provided'}</p>
              )}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <p className="form-value">{user.email}</p>
              <small className="text-muted">Email cannot be changed</small>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              {editing ? (
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-control"
                />
              ) : (
                <p className="form-value">{user.phone || 'Not provided'}</p>
              )}
            </div>

            <div className="form-group">
              <label>User ID</label>
              <p className="form-value">#{user.id}</p>
            </div>
          </div>

          <div className="form-group">
            <label>Address</label>
            {editing ? (
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-control"
                rows="3"
              />
            ) : (
              <p className="form-value">{user.address || 'Not provided'}</p>
            )}
          </div>

          <div className="profile-actions">
            {editing ? (
              <>
                <button onClick={handleSave} className="btn btn-primary">
                  Save Changes
                </button>
                <button onClick={handleCancel} className="btn btn-secondary">
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={handleEdit} className="btn btn-primary">
                Edit Profile
              </button>
            )}
          </div>
        </div>

        <div className="profile-stats">
          <h3>Account Information</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Account Status</span>
              <span className={`stat-value ${user.status === 'active' ? 'text-success' : 'text-danger'}`}>
                {user.status === 'active' ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Role</span>
              <span className="stat-value">{user.role}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">User ID</span>
              <span className="stat-value">#{user.id}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
