import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/ManagementPages.css';

export default function AdminPanel() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    classes: 0,
    logins: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is admin
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'admin') {
      navigate('/dashboard');
      return;
    }

    setUser(parsedUser);
    loadStats();
  }, [navigate]);

  const loadStats = async () => {
    try {
      // In a real app, fetch from API
      // For now, set dummy stats
      setStats({
        students: 0,
        teachers: 0,
        classes: 0,
        logins: 0,
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading || !user) {
    return <div className="page-container"><div className="loading">Loading...</div></div>;
  }

  const adminMenuItems = [
    {
      icon: '👥',
      title: 'Manage Students',
      description: 'Add, edit, delete student records',
      link: '/admin/students',
      color: '#007bff',
    },
    {
      icon: '🏫',
      title: 'Manage Teachers',
      description: 'Add, edit, delete teacher records',
      link: '/admin/teachers',
      color: '#28a745',
    },
    {
      icon: '📚',
      title: 'Manage Classes',
      description: 'Create and manage classes',
      link: '/admin/classes',
      color: '#ffc107',
    },
    {
      icon: '📋',
      title: 'Manage Exams',
      description: 'Create and manage exams',
      link: '/admin/exams',
      color: '#dc3545',
    },
    {
      icon: '📊',
      title: 'Login History',
      description: 'View system login logs',
      link: '/admin/login-logs',
      color: '#17a2b8',
    },
    {
      icon: '⚙️',
      title: 'Settings',
      description: 'System configuration',
      link: '/admin/settings',
      color: '#6c757d',
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🛡️ Admin Control Panel</h1>
        <div className="header-actions">
          <Link to="/profile">
            <button className="btn btn-secondary">My Profile</button>
          </Link>
          <button onClick={handleLogout} className="btn btn-danger">
            Logout
          </button>
        </div>
      </div>

      <div className="admin-welcome">
        <h2>Welcome, {user.name}!</h2>
        <p>You have full access to manage the Student Management System</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-cards">
        <div className="stat-card">
          <h3>👥 Students</h3>
          <p className="stat-number">{stats.students}</p>
          <small>Total registered students</small>
        </div>
        <div className="stat-card">
          <h3>🏫 Teachers</h3>
          <p className="stat-number">{stats.teachers}</p>
          <small>Total teachers</small>
        </div>
        <div className="stat-card">
          <h3>📚 Classes</h3>
          <p className="stat-number">{stats.classes}</p>
          <small>Total classes</small>
        </div>
        <div className="stat-card">
          <h3>📝 Logins</h3>
          <p className="stat-number">{stats.logins}</p>
          <small>Today's logins</small>
        </div>
      </div>

      {/* Admin Menu */}
      <div className="admin-menu">
        <h3>Quick Access</h3>
        <div className="menu-grid">
          {adminMenuItems.map((item, index) => (
            <Link key={index} to={item.link} className="menu-card-link">
              <div className="menu-card" style={{ borderLeft: `5px solid ${item.color}` }}>
                <div className="menu-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <span className="menu-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .admin-welcome {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px;
          border-radius: 10px;
          margin-bottom: 30px;
        }

        .admin-welcome h2 {
          margin: 0 0 10px 0;
          font-size: 24px;
        }

        .admin-welcome p {
          margin: 0;
          opacity: 0.9;
        }

        .stats-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }

        .stat-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          text-align: center;
          transition: transform 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
        }

        .stat-card h3 {
          margin: 0 0 10px 0;
          font-size: 18px;
          color: #333;
        }

        .stat-number {
          margin: 0;
          font-size: 32px;
          font-weight: bold;
          color: #667eea;
        }

        .stat-card small {
          color: #666;
          font-size: 12px;
        }

        .admin-menu {
          margin-top: 40px;
        }

        .admin-menu h3 {
          margin: 0 0 20px 0;
          font-size: 20px;
          color: #333;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }

        .menu-card-link {
          text-decoration: none;
        }

        .menu-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .menu-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        .menu-icon {
          font-size: 40px;
          margin-bottom: 10px;
        }

        .menu-card h4 {
          margin: 10px 0 5px 0;
          color: #333;
          font-size: 18px;
        }

        .menu-card p {
          margin: 0;
          color: #666;
          font-size: 13px;
          line-height: 1.4;
        }

        .menu-arrow {
          position: absolute;
          right: 15px;
          bottom: 15px;
          font-size: 24px;
          opacity: 0.3;
          transition: opacity 0.3s ease;
        }

        .menu-card:hover .menu-arrow {
          opacity: 1;
        }

        @media (max-width: 768px) {
          .menu-grid {
            grid-template-columns: 1fr;
          }

          .stats-cards {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
