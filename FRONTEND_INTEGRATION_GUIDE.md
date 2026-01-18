# Frontend Integration Guide

## Overview
This document provides step-by-step instructions for integrating the React frontend components with the Laravel backend API for the Student Management System.

## Project Structure

### Created React Components
```
src/pages/
├── LoginPage.jsx          # Authentication page
├── DashboardPage.jsx      # Main dashboard with statistics
├── StudentsPage.jsx       # Student CRUD management
├── TeachersPage.jsx       # Teacher CRUD management
├── ClassesPage.jsx        # Class CRUD management
├── ExamsPage.jsx          # Exam CRUD management
├── ResultsPage.jsx        # Results CRUD management
└── TimetablePage.jsx      # Timetable CRUD management

src/styles/
├── ManagementPages.css    # Shared styles for all management pages
├── Auth.css               # Login and dashboard styles
```

## Installation & Setup

### 1. Install Required Dependencies
```bash
npm install react-router-dom axios
```

### 2. Update App.jsx for Routing

```jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import StudentsPage from './pages/StudentsPage';
import TeachersPage from './pages/TeachersPage';
import ClassesPage from './pages/ClassesPage';
import ExamsPage from './pages/ExamsPage';
import ResultsPage from './pages/ResultsPage';
import TimetablePage from './pages/TimetablePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/classes" element={<ClassesPage />} />
        <Route path="/exams" element={<ExamsPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/timetable" element={<TimetablePage />} />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
```

### 3. Update CSS Imports
Create a file `src/styles/App.css` and import all styling:

```css
@import './Auth.css';
@import './ManagementPages.css';

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans',
    'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace;
}
```

## API Integration

### API Service Layer (services/api.js)
The API layer is already configured with:
- Base URL: http://localhost:8000/api
- Request interceptors for token attachment
- Response interceptors for error handling
- 44+ API endpoints across 8 modules

### Authentication Flow

1. **Login**: User enters credentials → API returns token
```javascript
await authAPI.login({ email, password });
// Token stored in localStorage
// User data stored in localStorage
```

2. **Protected Requests**: All subsequent requests include token in header
```javascript
// Automatically added by interceptor
Authorization: Bearer <token>
```

3. **Logout**: Clear localStorage and redirect to login
```javascript
localStorage.removeItem('authToken');
localStorage.removeItem('user');
```

## Component Usage

### LoginPage.jsx
- Location: `/login`
- Features:
  - Email/password form
  - Token storage in localStorage
  - Redirect to dashboard on success
  - Error handling
  
Demo Credentials:
- Admin: admin@school.com / password
- Teacher: teacher@school.com / password
- Student: student@school.com / password

### DashboardPage.jsx
- Location: `/dashboard`
- Features:
  - User information display
  - Statistics cards (students, teachers, classes, exams)
  - Quick action links to all management pages
  - Logout functionality

### StudentsPage.jsx
- Location: `/students`
- Features:
  - List all students with pagination
  - Create new student
  - Edit existing student
  - Delete student
  - Filter by class
  - Real-time data refresh

### TeachersPage.jsx
- Location: `/teachers`
- Features:
  - List all teachers
  - Create/edit teachers
  - Track subjects and qualifications
  - Delete teacher
  - Manage contact information

### ClassesPage.jsx
- Location: `/classes`
- Features:
  - List all classes
  - Create/edit classes
  - Manage class sections and rooms
  - Delete class

### ExamsPage.jsx
- Location: `/exams`
- Features:
  - List all exams
  - Create/edit exams
  - Set exam date and total marks
  - Link exams to classes
  - Delete exam

### ResultsPage.jsx
- Location: `/results`
- Features:
  - List exam results
  - Create/edit results
  - Link students to exams
  - Calculate and display grades
  - Show percentage and grade color coding

### TimetablePage.jsx
- Location: `/timetable`
- Features:
  - List all schedule entries
  - Create/edit timetable
  - Assign classes, teachers, and subjects
  - Set day and time
  - Delete schedule entry

## Backend Requirements

Ensure the Laravel backend is running with:

1. **Server**: `php artisan serve` (localhost:8000)
2. **Database**: MySQL with all migrations executed
3. **Tables Created**:
   - users
   - student_details
   - teacher_details
   - classes
   - timetables
   - exams
   - results
   - notifications
   - personal_access_tokens

## Error Handling

All components include:
- Try-catch blocks for API calls
- User-friendly error messages
- Loading states during data fetch
- Alert boxes for success/error feedback

## Styling

### Color Scheme
- Primary: #667eea (Blue/Purple)
- Success: #28a745 (Green)
- Danger: #dc3545 (Red)
- Info: #17a2b8 (Cyan)
- Warning: #ff9800 (Orange)

### Responsive Design
- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

All components are fully responsive and mobile-friendly.

## Development Workflow

### To Start Development:
```bash
# Terminal 1: Start Backend
cd student-management-system
php artisan serve

# Terminal 2: Start Frontend
cd student\ management\ system
npm start
```

### To Build for Production:
```bash
npm run build
```

## Common Issues & Solutions

### 1. Token Not Being Sent
**Issue**: API returns 401 Unauthorized
**Solution**: Check localStorage for 'authToken'
```javascript
console.log(localStorage.getItem('authToken'));
```

### 2. CORS Errors
**Issue**: Cross-Origin Resource Sharing blocked
**Solution**: Backend already configured with CORS in bootstrap/app.php
Ensure frontend URL is in allowed origins.

### 3. Data Not Loading
**Issue**: Components show "No data found"
**Solution**: 
- Verify backend is running on localhost:8000
- Check database has data
- Verify API endpoint URLs in services/api.js

### 4. Form Submission Fails
**Issue**: Can't create/update records
**Solution**:
- Check validation errors in console
- Verify all required fields are filled
- Check API response for validation messages

## Next Steps

1. **Start Backend Server**:
   ```bash
   php artisan serve
   ```

2. **Install Frontend Dependencies**:
   ```bash
   npm install
   ```

3. **Update App.jsx** with routing configuration

4. **Run Frontend**:
   ```bash
   npm start
   ```

5. **Access Application**:
   - Open browser: http://localhost:3000
   - Login with demo credentials
   - Explore all features

## API Endpoints Reference

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/profile` - Get current user profile
- POST `/api/auth/logout` - Logout user

### Students
- GET `/api/students` - List students
- POST `/api/students` - Create student
- GET `/api/students/{id}` - Get student detail
- PUT `/api/students/{id}` - Update student
- DELETE `/api/students/{id}` - Delete student

### Teachers
- GET `/api/teachers` - List teachers
- POST `/api/teachers` - Create teacher
- GET `/api/teachers/{id}` - Get teacher detail
- PUT `/api/teachers/{id}` - Update teacher
- DELETE `/api/teachers/{id}` - Delete teacher

### Classes
- GET `/api/classes` - List classes
- POST `/api/classes` - Create class
- GET `/api/classes/{id}` - Get class detail
- PUT `/api/classes/{id}` - Update class
- DELETE `/api/classes/{id}` - Delete class

### Exams
- GET `/api/exams` - List exams
- POST `/api/exams` - Create exam
- GET `/api/exams/{id}` - Get exam detail
- PUT `/api/exams/{id}` - Update exam
- DELETE `/api/exams/{id}` - Delete exam

### Results
- GET `/api/results` - List results
- POST `/api/results` - Create result
- GET `/api/results/student/{id}` - Get student results
- PUT `/api/results/{id}` - Update result
- DELETE `/api/results/{id}` - Delete result

### Timetable
- GET `/api/timetable` - List all timetable entries
- POST `/api/timetable` - Create timetable entry
- GET `/api/timetable/class/{id}` - Get class timetable
- PUT `/api/timetable/{id}` - Update timetable
- DELETE `/api/timetable/{id}` - Delete timetable

### Notifications
- GET `/api/notifications` - List notifications
- POST `/api/notifications` - Create notification
- PUT `/api/notifications/{id}/read` - Mark as read
- DELETE `/api/notifications/{id}` - Delete notification

## Support

For issues or questions:
1. Check the API_DOCUMENTATION.md in backend folder
2. Review component code comments
3. Check browser console for error details
4. Verify backend is running and responding
