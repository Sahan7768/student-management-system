# Student Management System - Complete Setup Guide

## 🎯 Overview

This system has:
- **Frontend**: React app (already set up)
- **Backend**: Node.js + Express + SQLite (just created)
- **Database**: SQLite with complete schema

## 📦 Complete Setup Instructions

### Step 1: Install Backend Dependencies

Open terminal in the project root and run:

```bash
cd backend
npm install
```

This installs:
- express - Web framework
- sqlite3 - Database
- bcryptjs - Password hashing
- jsonwebtoken - Authentication
- cors - Cross-origin requests
- And more...

### Step 2: Initialize Database

Still in the `backend` folder, run:

```bash
npm run init-db
```

This will:
✅ Create `database.sqlite` file
✅ Create all required tables
✅ Insert sample data (students, teachers, classes, exams, results)
✅ Create demo accounts

### Step 3: Start Backend Server

```bash
npm run dev
```

You should see:
```
🚀 Server is running on http://localhost:8000
📝 API available at http://localhost:8000/api
✅ Connected to SQLite database
```

**Keep this terminal open!** The backend must be running.

### Step 4: Start Frontend (New Terminal)

Open a NEW terminal in the project root:

```bash
npm start
```

Frontend will start on `http://localhost:3000`

## 🔐 Demo Credentials

After database initialization, use these to login:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@school.com | password |
| **Teacher** | sarah@school.com | password |
| **Student** | john@example.com | password |

## 🎓 How Data Flows

### Adding Student via Admin Panel

1. **Admin logs in** → admin@school.com / password
2. **Goes to Students page** → Click sidebar "Students"
3. **Clicks "+ Add Student" button**
4. **Fills form**:
   - Name: "Robert Lee"
   - Email: "robert@example.com"
   - Phone: "555-1234"
   - Class: "10-A"
   - Status: Active
5. **Clicks "Add Student"**

**What Happens:**
```
Frontend Form
    ↓ POST request
Backend API (/api/students)
    ↓ SQL INSERT
SQLite Database (students table)
    ↓ New student record saved
Backend returns success
    ↓ JSON response
Frontend updates UI
```

The student is now in the database!

### Student Self-Registration

1. **Click "Register" on login page**
2. **Fill registration form**:
   - Name: "Alice Brown"
   - Email: "alice@example.com"
   - Password: "mypassword"
   - Role: Student
3. **Click "Register"**

**What Happens:**
```
Registration Form
    ↓ POST request
Backend API (/api/auth/register)
    ↓ Hash password
    ↓ SQL INSERT into users table
    ↓ SQL INSERT into students table (automatic)
SQLite Database
    ↓ Two records created:
    ├─ users table (authentication)
    └─ students table (student data)
Backend returns token + user data
    ↓ JSON response
Frontend redirects to login
```

Both records are saved in the database!

## 📊 Database Tables

After `npm run init-db`, your database has:

### users
```
id | name          | email              | password | role    | created_at
---|---------------|--------------------|-----------|---------|-----------
1  | Admin User    | admin@school.com   | (hashed) | admin   | 2026-01-18
2  | Dr. Sarah     | sarah@school.com   | (hashed) | teacher | 2026-01-18
3  | John Doe      | john@example.com   | (hashed) | student | 2026-01-18
```

### students
```
id | name      | email              | phone        | class | status  | created_at
---|-----------|--------------------|--------------|-------|---------|------------
1  | John Doe  | john@example.com   | 123-456-7890 | 10-A  | Active  | 2026-01-18
2  | Jane Smith| jane@example.com   | 123-456-7891 | 10-B  | Active  | 2026-01-18
```

### teachers
```
id | name            | email             | subject      | qualification
---|-----------------|-------------------|--------------|---------------
1  | Dr. Sarah Wilson| sarah@school.com  | Mathematics  | PhD
2  | Prof. Michael   | michael@school.com| Physics      | MSc
```

Plus **classes**, **exams**, and **results** tables!

## ✅ Testing the System

### Test 1: View Existing Data
1. Login as admin (admin@school.com / password)
2. Click "Students" in sidebar
3. See pre-populated student data
4. Data is loaded from **database.sqlite**

### Test 2: Add New Student
1. Login as admin
2. Click "Students" → "+ Add Student"
3. Fill form and submit
4. New student appears in table
5. Check backend terminal - you'll see SQL INSERT log
6. **Data saved to database!**

### Test 3: Register New Student
1. Logout
2. Click "Register"
3. Fill form with new student details
4. Submit
5. Login with new credentials
6. **New user can access system!**

### Test 4: View Database
You can view the database file directly:

**Option 1: SQLite Browser (Recommended)**
1. Download: https://sqlitebrowser.org/
2. Open `backend/database.sqlite`
3. Browse all tables and data

**Option 2: Command Line**
```bash
cd backend
sqlite3 database.sqlite
.tables          # Show all tables
SELECT * FROM students;  # View students
.exit
```

## 🔧 API Testing with Postman/Thunder Client

### Get All Students
```
GET http://localhost:8000/api/students
```

### Create Student
```
POST http://localhost:8000/api/students
Content-Type: application/json

{
  "name": "Test Student",
  "email": "test@example.com",
  "phone": "555-0000",
  "class": "10-A"
}
```

### Login
```
POST http://localhost:8000/api/auth/login
Content-Type: application/json

{
  "email": "admin@school.com",
  "password": "password"
}
```

## 🗂️ Project Structure

```
student management system/
├── backend/                    # Backend API (NEW!)
│   ├── routes/                # API endpoints
│   │   ├── auth.js           # Login/Register
│   │   ├── students.js       # Student CRUD
│   │   ├── teachers.js       # Teacher CRUD
│   │   ├── classes.js        # Class CRUD
│   │   ├── exams.js          # Exam CRUD
│   │   └── results.js        # Result CRUD
│   ├── scripts/
│   │   └── initDb.js         # Database setup
│   ├── .env                  # Config
│   ├── database.js           # DB connection
│   ├── server.js             # Main server
│   ├── package.json          # Dependencies
│   └── database.sqlite       # SQLite database (created after init-db)
│
├── src/                       # Frontend React app
│   ├── components/
│   ├── pages/
│   ├── services/
│   │   └── api.js            # API calls to backend
│   └── ...
├── public/
└── package.json
```

## 🐛 Troubleshooting

### Backend won't start
- Check if port 8000 is available
- Make sure you ran `npm install` in backend folder
- Check for error messages in terminal

### Database not found
- Run `npm run init-db` in backend folder
- Check if `database.sqlite` file exists in backend/

### Frontend can't connect to backend
- Make sure backend is running on port 8000
- Check browser console for CORS errors
- Verify API URL in `src/services/api.js` is `http://localhost:8000/api`

### "User already exists" error
- Email is already in database
- Use different email
- Or run `npm run init-db` again to reset database

### Can't login
- Make sure you're using correct demo credentials
- Check if backend is running
- Look for errors in backend terminal

## 📝 What's Saved to Database?

When you use the system, these actions save to database:

✅ **Register** → New record in `users` + `students` tables
✅ **Add Student** (Admin) → New record in `students` table  
✅ **Add Teacher** (Admin) → New record in `teachers` table
✅ **Add Class** (Admin) → New record in `classes` table
✅ **Add Exam** (Admin) → New record in `exams` table
✅ **Add Result** (Admin) → New record in `results` table
✅ **Update** → Updates existing record
✅ **Delete** → Removes record from database

All data persists even after restarting the server!

## 🚀 Next Steps

1. ✅ Backend created with complete API
2. ✅ Database schema designed
3. ✅ Sample data included
4. ✅ Authentication working
5. ✅ CRUD operations for all entities

**You're ready to use the system!**

## 📞 Support

If you have issues:
1. Check both terminals (frontend & backend) for errors
2. Verify database file exists: `backend/database.sqlite`
3. Test API directly: `http://localhost:8000/api/health`
4. Check database with SQLite Browser

---

**Remember**: Keep BOTH terminals running:
- Terminal 1: `cd backend && npm run dev` (Backend)
- Terminal 2: `npm start` (Frontend)
