# Student Management System - Backend

> **📝 Template/Boilerplate Code** - This is reusable template code that can be modified and adapted for similar projects.

## Database Structure

This backend uses SQLite database with the following tables:

### Tables

1. **users** - Authentication and user management
   - id, name, email, password (hashed), role, timestamps

2. **students** - Student records
   - id, user_id, name, email, phone, class, date_of_birth, address, parent_name, parent_phone, status, timestamps

3. **teachers** - Teacher records
   - id, user_id, name, email, phone, subject, qualification, experience, salary, status, timestamps

4. **classes** - Class management
   - id, name, strength, teacher_id, room, subjects, timestamps

5. **exams** - Exam scheduling
   - id, name, subject, class, date, duration, total_marks, passing_marks, timestamps

6. **results** - Student exam results
   - id, student_id, exam_id, marks_obtained, grade, remarks, timestamps

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Initialize Database
```bash
npm run init-db
```

This will:
- Create all required tables
- Insert sample data
- Set up demo accounts

### 3. Start Server
```bash
# Development mode with auto-reload
npm run dev

# OR Production mode
npm start
```

Server will run on `http://localhost:8000`

## Demo Credentials

After running `npm run init-db`, you can login with:

- **Admin**: admin@school.com / password
- **Teacher**: sarah@school.com / password
- **Student**: john@example.com / password

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (requires token)

### Students
- `GET /api/students` - Get all students (with pagination & search)
- `GET /api/students/:id` - Get single student
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Teachers
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get single teacher
- `POST /api/teachers` - Create new teacher
- `PUT /api/teachers/:id` - Update teacher
- `DELETE /api/teachers/:id` - Delete teacher

### Classes
- `GET /api/classes` - Get all classes
- `GET /api/classes/:id` - Get single class
- `POST /api/classes` - Create new class
- `PUT /api/classes/:id` - Update class
- `DELETE /api/classes/:id` - Delete class

### Exams
- `GET /api/exams` - Get all exams
- `GET /api/exams/:id` - Get single exam
- `POST /api/exams` - Create new exam
- `PUT /api/exams/:id` - Update exam
- `DELETE /api/exams/:id` - Delete exam

### Results
- `GET /api/results` - Get all results
- `GET /api/results/student/:studentId` - Get results by student
- `GET /api/results/:id` - Get single result
- `POST /api/results` - Create new result
- `PUT /api/results/:id` - Update result
- `DELETE /api/results/:id` - Delete result

## How It Works

### Adding Students via Admin Panel

1. **Admin logs in** with admin@school.com / password
2. **Clicks "Add Student"** button
3. **Fills in student details**:
   - Name
   - Email
   - Phone
   - Class
   - Parent information
4. **Submits the form**
5. Student is **saved to the database** in the `students` table

### Student Registration

1. **Student clicks "Register"** on the login page
2. **Fills registration form** with:
   - Name
   - Email
   - Password
   - Role (Student)
3. **Submits the form**
4. System creates:
   - User record in `users` table
   - Student record in `students` table (linked via user_id)
5. **Both records saved** to the database

### Data Flow

```
Frontend (React) 
    ↓ HTTP Request
Backend API (Express)
    ↓ SQL Query
Database (SQLite)
    ↓ Data
Backend API
    ↓ JSON Response
Frontend (Updates UI)
```

## Database File

The database file `database.sqlite` is created in the `backend/` directory after running `npm run init-db`.

## Switching to MySQL/PostgreSQL

To use MySQL or PostgreSQL instead of SQLite:

1. Install the appropriate driver:
   ```bash
   npm install mysql2  # For MySQL
   # OR
   npm install pg      # For PostgreSQL
   ```

2. Update `database.js` to use the new driver
3. Update connection string in `.env`
4. Modify SQL syntax if needed (minor differences)

## Environment Variables

Edit `.env` file:

```
PORT=8000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

## Features

✅ RESTful API
✅ SQLite database
✅ Password hashing (bcrypt)
✅ JWT authentication
✅ Role-based access (admin, teacher, student)
✅ CRUD operations for all entities
✅ Search & pagination
✅ Foreign key constraints
✅ Automatic grade calculation
✅ Sample data generation

## Troubleshooting

### Database doesn't exist
Run: `npm run init-db`

### Port already in use
Change PORT in `.env` file

### Connection refused
Make sure server is running: `npm run dev`

### CORS errors
Backend already has CORS enabled for all origins
