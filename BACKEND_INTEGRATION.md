# React Frontend - Backend Integration Guide

## Overview

This guide explains how to integrate the React frontend with the Laravel backend API.

## Backend Setup

Make sure the Laravel backend is running:
```bash
cd student-management-system
php artisan serve
# Backend runs at http://localhost:8000
```

## Frontend Configuration

### 1. Environment Variables

Create a `.env` file in the React project root:

```env
REACT_APP_API_URL=http://localhost:8000/api
```

### 2. API Service Integration

The API service is already set up in `src/services/api.js`. It includes:

- **Base URL configuration** - Automatically connects to the backend
- **Token management** - Stores and sends auth tokens
- **Request interceptors** - Adds authentication to all requests
- **Response interceptors** - Handles errors and redirects on 401

### 3. Using the API in Components

#### Example: Login Component

```javascript
import { authAPI } from '../services/api';
import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login({ email, password });
      
      // Store token and user data
      localStorage.setItem('auth_token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      // Redirect to dashboard
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}
```

#### Example: Students List Component

```javascript
import { studentsAPI } from '../services/api';
import { useEffect, useState } from 'react';

export default function StudentsList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentsAPI.getAll({ per_page: 15 });
      setStudents(response.data.data.data); // Paginated response
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await studentsAPI.delete(id);
        setStudents(students.filter(s => s.id !== id));
      } catch (err) {
        alert('Failed to delete student');
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Contact</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map(student => (
          <tr key={student.id}>
            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.contact}</td>
            <td>
              <button onClick={() => window.location.href = `/students/${student.id}`}>
                View
              </button>
              <button onClick={() => handleDelete(student.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

#### Example: Create Student Component

```javascript
import { studentsAPI, classesAPI } from '../services/api';
import { useEffect, useState } from 'react';

export default function CreateStudent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    contact: '',
    address: '',
    class_id: '',
  });
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Load available classes
    classesAPI.getAll().then(res => {
      setClasses(res.data.data.data);
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await studentsAPI.create(formData);
      alert('Student created successfully!');
      window.location.href = `/students/${response.data.data.id}`;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Student Name"
        required
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
        required
      />
      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
        required
      />
      <input
        type="tel"
        name="contact"
        value={formData.contact}
        onChange={handleChange}
        placeholder="Contact"
      />
      <textarea
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Address"
      />
      <select
        name="class_id"
        value={formData.class_id}
        onChange={handleChange}
        required
      >
        <option value="">Select Class</option>
        {classes.map(cls => (
          <option key={cls.id} value={cls.id}>
            {cls.name}
          </option>
        ))}
      </select>
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Student'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}
```

## Context Setup (Optional but Recommended)

Create a context for auth state management in `src/context/AuthContext.jsx`:

```javascript
import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await authAPI.login({ email, password });
    localStorage.setItem('auth_token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    setUser(response.data.user);
    return response.data;
  };

  const logout = async () => {
    await authAPI.logout();
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

Use in `src/index.jsx`:

```javascript
import { AuthProvider } from './context/AuthContext';

ReactDOM.render(
  <AuthProvider>
    <App />
  </AuthProvider>,
  document.getElementById('root')
);
```

## Error Handling

The API service automatically handles:

1. **401 Unauthorized** - Redirects to login
2. **Network errors** - Returned as promise rejection
3. **Validation errors** - Returns error details in response

Example error handling:

```javascript
try {
  const response = await studentsAPI.create(data);
} catch (error) {
  if (error.response?.status === 422) {
    // Validation errors
    console.log(error.response.data.errors);
  } else if (error.response?.status === 401) {
    // Already handled by interceptor
  } else {
    console.log(error.response?.data?.message || 'Network error');
  }
}
```

## Available API Functions

### Authentication
- `authAPI.login(credentials)` - Login user
- `authAPI.register(userData)` - Register new user
- `authAPI.logout()` - Logout user
- `authAPI.profile()` - Get current user profile

### Students
- `studentsAPI.getAll(params)` - Get all students (paginated)
- `studentsAPI.getById(id)` - Get specific student
- `studentsAPI.create(data)` - Create new student
- `studentsAPI.update(id, data)` - Update student
- `studentsAPI.delete(id)` - Delete student

### Teachers
- `teachersAPI.getAll(params)` - Get all teachers
- `teachersAPI.getById(id)` - Get specific teacher
- `teachersAPI.create(data)` - Create new teacher
- `teachersAPI.update(id, data)` - Update teacher
- `teachersAPI.delete(id)` - Delete teacher

### Classes
- `classesAPI.getAll(params)` - Get all classes
- `classesAPI.getById(id)` - Get specific class
- `classesAPI.create(data)` - Create new class
- `classesAPI.update(id, data)` - Update class
- `classesAPI.delete(id)` - Delete class

### Timetable
- `timetableAPI.getAll(params)` - Get all timetable entries
- `timetableAPI.getById(id)` - Get specific entry
- `timetableAPI.getByClass(classId)` - Get class timetable
- `timetableAPI.create(data)` - Create new entry
- `timetableAPI.update(id, data)` - Update entry
- `timetableAPI.delete(id)` - Delete entry

### Exams
- `examsAPI.getAll(params)` - Get all exams
- `examsAPI.getById(id)` - Get specific exam
- `examsAPI.create(data)` - Create new exam
- `examsAPI.update(id, data)` - Update exam
- `examsAPI.delete(id)` - Delete exam

### Results
- `resultsAPI.getAll(params)` - Get all results
- `resultsAPI.getById(id)` - Get specific result
- `resultsAPI.getByStudent(studentId)` - Get student results
- `resultsAPI.create(data)` - Create new result
- `resultsAPI.update(id, data)` - Update result
- `resultsAPI.delete(id)` - Delete result

### Notifications
- `notificationsAPI.getAll(params)` - Get all notifications
- `notificationsAPI.getById(id)` - Get specific notification
- `notificationsAPI.create(data)` - Create new notification
- `notificationsAPI.markAsRead(id)` - Mark as read
- `notificationsAPI.markAllAsRead()` - Mark all as read
- `notificationsAPI.delete(id)` - Delete notification

## Protected Routes

Use role-based routing to protect components:

```javascript
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

// Usage in App.jsx
<ProtectedRoute requiredRole="admin">
  <AdminDashboard />
</ProtectedRoute>
```

## Troubleshooting

### CORS Errors
- Make sure backend is running on `http://localhost:8000`
- Check `REACT_APP_API_URL` in .env
- Verify `SANCTUM_STATEFUL_DOMAINS` in backend .env

### 401 Unauthorized
- Check if token is stored in localStorage
- Verify token is being sent in Authorization header
- Login again if token expired

### 404 Not Found
- Verify the endpoint URL is correct
- Check if backend routes are properly defined
- Make sure backend is running

### Network Connection Error
- Check backend server is running
- Verify API URL in .env
- Check firewall/proxy settings

## Performance Tips

1. **Use pagination** - Always include `per_page` parameter
2. **Cache data** - Use Context or Redux for state management
3. **Lazy load** - Load data only when needed
4. **Cancel requests** - Cancel previous requests on new ones

Example with request cancellation:

```javascript
import { useEffect, useRef } from 'react';

function Component() {
  const abortControllerRef = useRef(null);

  useEffect(() => {
    abortControllerRef.current = new AbortController();

    studentsAPI.getAll({
      signal: abortControllerRef.current.signal,
    });

    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);
}
```

## Deployment

When deploying to production:

1. Update `REACT_APP_API_URL` to production backend URL
2. Set `REACT_APP_ENV=production`
3. Ensure CORS is configured for production domain
4. Use HTTPS for all connections
5. Store sensitive data securely

## Additional Resources

- [Axios Documentation](https://axios-http.com/)
- [React Documentation](https://react.dev/)
- [Laravel REST API Guide](https://laravel.com/docs/routing#basic-routing)
