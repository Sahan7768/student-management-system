import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import '../styles/Auth.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Demo credentials for testing
      const demoUsers = {
        'admin@school.com': { password: 'password', name: 'Admin User', role: 'admin', id: 1 },
        'teacher@school.com': { password: 'password', name: 'Teacher User', role: 'teacher', id: 2 },
        'student@school.com': { password: 'password', name: 'Student User', role: 'student', id: 3 },
      };

      // Check demo credentials
      const demoUser = demoUsers[formData.email];
      if (demoUser && demoUser.password === formData.password) {
        const userData = {
          id: demoUser.id,
          name: demoUser.name,
          email: formData.email,
          role: demoUser.role,
        };

        const token = 'demo_token_' + Date.now();
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Verify localStorage was set
        const verify = localStorage.getItem('user');
        console.log('Stored user verified:', !!verify);
        
        // Update AuthContext
        login(userData);
        
        // Small delay to ensure everything is synced
        setTimeout(() => {
          navigate('/dashboard', { replace: true });
        }, 100);
        return;
      }

      // Try backend API
      try {
        const response = await authAPI.login(formData);
        
        if (response.data.token) {
          localStorage.setItem('authToken', response.data.token);
          localStorage.setItem('user', JSON.stringify(response.data.user));
          login(response.data.user);
          
          // Small delay to ensure state updates before navigation
          setTimeout(() => {
            navigate('/dashboard', { replace: true });
          }, 50);
        }
      } catch (apiErr) {
        setError('Invalid email or password. Try: admin@school.com / password');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-header">
          <h1>Student Management System</h1>
          <p>Secure Login</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-login"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-footer">
          <p>Demo Credentials:</p>
          <ul>
            <li><strong>Admin:</strong> admin@school.com / password</li>
            <li><strong>Teacher:</strong> teacher@school.com / password</li>
            <li><strong>Student:</strong> student@school.com / password</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
