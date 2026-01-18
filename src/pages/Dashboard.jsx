import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { studentsAPI, teachersAPI, classesAPI, examsAPI } from '../services/api';
import '../styles/Auth.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    classes: 0,
    exams: 0,
  });
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user from localStorage (already verified by ProtectedRoute)
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const userData = JSON.parse(userStr);
      setUser(userData);
    }
    
    // Load statistics
    loadStats();
  }, []);
    useEffect(() => {
      console.log('Dashboard: useEffect running');
      // Get user from localStorage (already verified by ProtectedRoute)
      const userStr = localStorage.getItem('user');
      const token = localStorage.getItem('authToken');
    
      console.log('Dashboard: User in storage:', !!userStr);
      console.log('Dashboard: Token in storage:', !!token);
    
      if (userStr) {
        try {
          const userData = JSON.parse(userStr);
          console.log('Dashboard: Setting user:', userData.name);
          setUser(userData);
        } catch (e) {
          console.error('Dashboard: Failed to parse user:', e);
        }
      }
    
      // Load statistics
      loadStats();
    }, []);

  const loadStats = async () => {
    try {
      const [studentsRes, teachersRes, classesRes, examsRes] = await Promise.all([
        studentsAPI.getAll({ per_page: 1 }),
        teachersAPI.getAll({ per_page: 1 }),
        classesAPI.getAll({ per_page: 1 }),
        examsAPI.getAll({ per_page: 1 })
      ]);

      setStats({
        students: studentsRes.data.data.total || 0,
        teachers: teachersRes.data.data.total || 0,
        classes: classesRes.data.data.total || 0,
        exams: examsRes.data.data.total || 0,
      });
    } catch (err) {
      console.error('Failed to load statistics', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    alert('Logged out successfully!');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="dashboard-container">
      <div className="user-info">
        <div className="user-details">
          <h3>Welcome, {user.name}!</h3>
          <p>{user.email}</p>
        </div>
        <div>
          <span className="user-role">{user.role?.toUpperCase() || 'USER'}</span>
          {user.role === 'admin' && (
            <Link to="/admin">
              <button 
                className="btn btn-success"
                style={{ marginLeft: '10px' }}
              >
                Admin Panel
              </button>
            </Link>
          )}
          <Link to="/profile">
            <button 
              className="btn btn-primary"
              style={{ marginLeft: '10px' }}
            >
              My Profile
            </button>
          </Link>
          <button 
            className="logout-btn"
            onClick={handleLogout}
            style={{ marginLeft: '10px' }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Manage your school's academic operations from here</p>
      </div>

      {!loading && (
        <>
          <div className="dashboard-cards">
            <div className="card card-blue">
              <p className="card-title">Total Students</p>
              <p className="card-value">{stats.students}</p>
              <p className="card-subtitle">Enrolled students</p>
            </div>
            <div className="card card-green">
              <p className="card-title">Total Teachers</p>
              <p className="card-value">{stats.teachers}</p>
              <p className="card-subtitle">Faculty members</p>
            </div>
            <div className="card card-orange">
              <p className="card-title">Total Classes</p>
              <p className="card-value">{stats.classes}</p>
              <p className="card-subtitle">Classes offered</p>
            </div>
            <div className="card card-red">
              <p className="card-title">Total Exams</p>
              <p className="card-value">{stats.exams}</p>
              <p className="card-subtitle">Scheduled exams</p>
            </div>
          </div>

          <div>
            <h2 style={{ marginBottom: '20px' }}>Quick Actions</h2>
            <div className="dashboard-actions">
              <Link to="/students" className="action-btn">
                👥 Manage Students
              </Link>
              <Link to="/teachers" className="action-btn">
                👨‍🏫 Manage Teachers
              </Link>
              <Link to="/classes" className="action-btn">
                📚 Manage Classes
              </Link>
              <Link to="/exams" className="action-btn">
                📝 Manage Exams
              </Link>
              <Link to="/results" className="action-btn">
                📊 View Results
              </Link>
              <Link to="/timetable" className="action-btn">
                🕐 View Timetable
              </Link>
            </div>
          </div>

          <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <h3>System Information</h3>
            <ul style={{ color: '#666', lineHeight: '1.8' }}>
              <li><strong>Account Role:</strong> {user.role.charAt(0).toUpperCase() + user.role.slice(1)}</li>
              <li><strong>Email:</strong> {user.email}</li>
              <li><strong>Last Login:</strong> Just now</li>
              <li><strong>System Status:</strong> <span style={{ color: '#28a745' }}>✓ All systems operational</span></li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
