# React Frontend - Quick Reference Guide

## Quick Start

### 1. Install Dependencies
```bash
cd "student management system"
npm install react-router-dom axios
```

### 2. Update App.jsx
Replace entire App.jsx with:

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

### 3. Start Backend
```bash
cd student-management-system
php artisan serve
# Should show: Running on [http://127.0.0.1:8000]
```

### 4. Start Frontend
```bash
cd "student management system"
npm start
# Opens http://localhost:3000 automatically
```

### 5. Login
Navigate to http://localhost:3000/login and use:
- **Email**: admin@school.com
- **Password**: password

---

## Pages & Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/login` | LoginPage | User authentication |
| `/dashboard` | DashboardPage | Main dashboard with stats |
| `/students` | StudentsPage | Manage students |
| `/teachers` | TeachersPage | Manage teachers |
| `/classes` | ClassesPage | Manage classes |
| `/exams` | ExamsPage | Manage exams |
| `/results` | ResultsPage | Manage exam results |
| `/timetable` | TimetablePage | Manage timetable |

---

## File Locations

### React Components
```
src/pages/
├── LoginPage.jsx          # ✅ Authentication
├── DashboardPage.jsx      # ✅ Dashboard
├── StudentsPage.jsx       # ✅ Student CRUD
├── TeachersPage.jsx       # ✅ Teacher CRUD
├── ClassesPage.jsx        # ✅ Class CRUD
├── ExamsPage.jsx          # ✅ Exam CRUD
├── ResultsPage.jsx        # ✅ Results CRUD
└── TimetablePage.jsx      # ✅ Timetable CRUD
```

### Styling
```
src/styles/
├── Auth.css               # ✅ Login & Dashboard styles
└── ManagementPages.css    # ✅ Management page styles
```

### API Service
```
src/services/
└── api.js                 # ✅ All API endpoints configured
```

---

## Component Features

### LoginPage
**What it does**:
- Shows login form
- Authenticates user via API
- Stores token in localStorage
- Redirects to dashboard

**How to use**:
1. Navigate to `/login`
2. Enter email and password
3. Click "Login"
4. Redirected to dashboard automatically

---

### DashboardPage
**What it does**:
- Shows welcome message
- Displays statistics (students, teachers, classes, exams)
- Provides quick links to all pages
- Shows system information

**How to use**:
1. After login, you're on dashboard
2. View stats from API
3. Click quick action buttons to navigate
4. Click "Logout" to exit

---

### Management Pages (Students, Teachers, Classes, Exams, Results, Timetable)
**What they do**:
- List all records in a table
- Show pagination
- Create new record (form)
- Edit record (click Edit button)
- Delete record (click Delete button)

**Common workflow**:
1. Page loads and fetches data from API
2. Click "+ Add [Item]" to show form
3. Fill form and click "Create"
4. Click "Edit" on row to edit
5. Click "Delete" with confirmation
6. Table updates automatically

---

## API Endpoints Used

### Authentication
```
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/profile
```

### Students
```
GET /api/students                  # List with pagination
POST /api/students                 # Create
PUT /api/students/{id}             # Update
DELETE /api/students/{id}          # Delete
```

### Teachers
```
GET /api/teachers                  # List
POST /api/teachers                 # Create
PUT /api/teachers/{id}             # Update
DELETE /api/teachers/{id}          # Delete
```

### Classes
```
GET /api/classes                   # List
POST /api/classes                  # Create
PUT /api/classes/{id}              # Update
DELETE /api/classes/{id}           # Delete
```

### Exams
```
GET /api/exams                     # List
POST /api/exams                    # Create
PUT /api/exams/{id}                # Update
DELETE /api/exams/{id}             # Delete
```

### Results
```
GET /api/results                   # List
POST /api/results                  # Create
PUT /api/results/{id}              # Update
DELETE /api/results/{id}           # Delete
GET /api/results/student/{id}      # Get student results
```

### Timetable
```
GET /api/timetable                 # List all
POST /api/timetable                # Create
PUT /api/timetable/{id}            # Update
DELETE /api/timetable/{id}         # Delete
GET /api/timetable/class/{id}      # Get class timetable
```

---

## Common Tasks

### Create a Student
1. Navigate to `/students`
2. Click "+ Add Student"
3. Fill in:
   - Name
   - Email
   - Password
   - Contact (optional)
   - Class (select from dropdown)
   - Roll Number (optional)
4. Click "Create Student"
5. Success message appears and table updates

### Edit a Student
1. On Students page, click "Edit" button
2. Form fills with current data
3. Modify any field
4. Click "Update Student"
5. Changes saved

### Delete a Student
1. On Students page, click "Delete" button
2. Confirmation dialog appears
3. Click OK to confirm
4. Record deleted and table updates

### Create an Exam
1. Navigate to `/exams`
2. Click "+ Add Exam"
3. Fill in:
   - Exam Name
   - Subject
   - Date (use date picker)
   - Total Marks
   - Class (select from dropdown)
4. Click "Create Exam"
5. Success message appears

### View Results with Grades
1. Navigate to `/results`
2. View list of all results
3. Grades shown with color coding:
   - Green: A+ / A
   - Blue: B
   - Yellow: C
   - Light Red: D
   - Dark Red: F
4. Percentage calculated automatically

### Create Timetable Entry
1. Navigate to `/timetable`
2. Click "+ Add Schedule"
3. Fill in:
   - Class (dropdown)
   - Teacher (dropdown)
   - Subject
   - Day (Monday-Saturday)
   - Start Time (time picker)
   - End Time (time picker)
4. Click "Create Schedule"
5. Entry added to timetable

---

## Troubleshooting

### Error: "Backend server not running"
**Solution**: 
```bash
cd student-management-system
php artisan serve
```

### Error: "Login fails"
**Solution**: 
- Check backend is running
- Verify credentials: admin@school.com / password
- Check console for error details

### Error: "No data appears in tables"
**Solution**:
- Backend may not have data
- Check database in PHPMyAdmin
- Create sample data via API or seeders

### Error: "Token not stored"
**Solution**:
- Check browser localStorage (F12 → Application → LocalStorage)
- Token should be there as 'authToken'

### Styles not loading
**Solution**:
- Ensure both CSS files imported in App.js
- Check file paths are correct

---

## Database Tables & Sample Data

### Users (for Login)
```
admin@school.com / password (admin)
teacher@school.com / password (teacher)
student@school.com / password (student)
```

### Students Table
Columns: id, name, email, contact, class_id, roll_number

### Teachers Table
Columns: id, name, email, contact, subjects, qualifications

### Classes Table
Columns: id, name, section, classroom

### Exams Table
Columns: id, name, subject, date, total_marks, class_id

### Results Table
Columns: id, student_id, exam_id, marks_obtained, grade

### Timetable Table
Columns: id, class_id, teacher_id, subject, day, start_time, end_time

---

## Key Features Implemented

✅ User authentication with token storage
✅ Protected pages (redirect to login if not authenticated)
✅ Full CRUD for all entities
✅ Real-time table updates
✅ Form validation
✅ Error handling
✅ Loading states
✅ Pagination support
✅ Responsive design (mobile, tablet, desktop)
✅ Color-coded grades (Results)
✅ Confirmation dialogs for deletions
✅ Dropdown selections for related data
✅ Date and time pickers
✅ User logout functionality
✅ Statistics dashboard
✅ Quick navigation links

---

## Next Steps

1. **Test all pages**: Navigate through all routes and test CRUD
2. **Add sample data**: Use forms to create test data
3. **Check database**: Verify data appears in PHPMyAdmin
4. **Mobile testing**: Test on different screen sizes
5. **Performance**: Monitor network requests in DevTools
6. **UI improvements**: Customize colors and styling as needed

---

## Contact & Support

For issues or questions:
1. Check browser console (F12) for errors
2. Check network tab for failed API requests
3. Verify backend is running (http://localhost:8000)
4. Check database connection
5. Review error messages in forms

---

## File Checklist

- ✅ LoginPage.jsx (src/pages/)
- ✅ DashboardPage.jsx (src/pages/)
- ✅ StudentsPage.jsx (src/pages/)
- ✅ TeachersPage.jsx (src/pages/)
- ✅ ClassesPage.jsx (src/pages/)
- ✅ ExamsPage.jsx (src/pages/)
- ✅ ResultsPage.jsx (src/pages/)
- ✅ TimetablePage.jsx (src/pages/)
- ✅ ManagementPages.css (src/styles/)
- ✅ Auth.css (src/styles/)
- ✅ api.js (src/services/)
- ✅ App.jsx (updated with routes)
- ✅ package.json (has dependencies)
- ✅ FRONTEND_INTEGRATION_GUIDE.md
- ✅ REACT_COMPONENTS_SUMMARY.md

All components are ready to use! Start backend, install deps, and run `npm start`
