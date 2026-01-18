const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Enable foreign keys
db.run('PRAGMA foreign_keys = ON');

console.log('🔨 Initializing database...\n');

// Drop existing tables (for clean setup)
const dropTables = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.run('DROP TABLE IF EXISTS results', (err) => {
        if (err) console.error('Error dropping results:', err);
      });
      db.run('DROP TABLE IF EXISTS exams', (err) => {
        if (err) console.error('Error dropping exams:', err);
      });
      db.run('DROP TABLE IF EXISTS timetables', (err) => {
        if (err) console.error('Error dropping timetables:', err);
      });
      db.run('DROP TABLE IF EXISTS classes', (err) => {
        if (err) console.error('Error dropping classes:', err);
      });
      db.run('DROP TABLE IF EXISTS teachers', (err) => {
        if (err) console.error('Error dropping teachers:', err);
      });
      db.run('DROP TABLE IF EXISTS students', (err) => {
        if (err) console.error('Error dropping students:', err);
      });
      db.run('DROP TABLE IF EXISTS users', (err) => {
        if (err) console.error('Error dropping users:', err);
        else resolve();
      });
    });
  });
};

// Create tables
const createTables = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Users table (for authentication)
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          role TEXT NOT NULL CHECK(role IN ('admin', 'teacher', 'student', 'parent')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) console.error('Error creating users table:', err);
        else console.log('✅ Created users table');
      });

      // Students table
      db.run(`
        CREATE TABLE IF NOT EXISTS students (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          phone TEXT,
          class TEXT,
          date_of_birth DATE,
          address TEXT,
          parent_name TEXT,
          parent_phone TEXT,
          status TEXT DEFAULT 'Active' CHECK(status IN ('Active', 'Inactive', 'Suspended')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
      `, (err) => {
        if (err) console.error('Error creating students table:', err);
        else console.log('✅ Created students table');
      });

      // Teachers table
      db.run(`
        CREATE TABLE IF NOT EXISTS teachers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          phone TEXT,
          subject TEXT,
          qualification TEXT,
          experience INTEGER,
          salary REAL,
          status TEXT DEFAULT 'Active' CHECK(status IN ('Active', 'Inactive', 'On Leave')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
      `, (err) => {
        if (err) console.error('Error creating teachers table:', err);
        else console.log('✅ Created teachers table');
      });

      // Classes table
      db.run(`
        CREATE TABLE IF NOT EXISTS classes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL UNIQUE,
          strength INTEGER DEFAULT 0,
          teacher_id INTEGER,
          room TEXT,
          subjects TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE SET NULL
        )
      `, (err) => {
        if (err) console.error('Error creating classes table:', err);
        else console.log('✅ Created classes table');
      });

      // Exams table
      db.run(`
        CREATE TABLE IF NOT EXISTS exams (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          subject TEXT NOT NULL,
          class TEXT,
          date DATE NOT NULL,
          duration TEXT,
          total_marks INTEGER NOT NULL,
          passing_marks INTEGER NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) console.error('Error creating exams table:', err);
        else console.log('✅ Created exams table');
      });

      // Results table
      db.run(`
        CREATE TABLE IF NOT EXISTS results (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          student_id INTEGER NOT NULL,
          exam_id INTEGER NOT NULL,
          marks_obtained INTEGER NOT NULL,
          grade TEXT,
          remarks TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
          FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE,
          UNIQUE(student_id, exam_id)
        )
      `, (err) => {
        if (err) console.error('Error creating results table:', err);
        else console.log('✅ Created results table');
        resolve();
      });
    });
  });
};

// Insert sample data
const insertSampleData = async () => {
  return new Promise(async (resolve, reject) => {
    try {
      // Hash passwords
      const adminPassword = await bcrypt.hash('password', 10);
      const teacherPassword = await bcrypt.hash('password', 10);
      const studentPassword = await bcrypt.hash('password', 10);

      db.serialize(() => {
        // Insert users
        const userStmt = db.prepare(`
          INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)
        `);
        
        userStmt.run('Admin User', 'admin@school.com', adminPassword, 'admin');
        userStmt.run('Dr. Sarah Wilson', 'sarah@school.com', teacherPassword, 'teacher');
        userStmt.run('Prof. Michael Brown', 'michael@school.com', teacherPassword, 'teacher');
        userStmt.run('John Doe', 'john@example.com', studentPassword, 'student');
        userStmt.run('Jane Smith', 'jane@example.com', studentPassword, 'student');
        userStmt.run('Mike Johnson', 'mike@example.com', studentPassword, 'student');
        userStmt.finalize(() => {
          console.log('✅ Inserted sample users');
        });

        // Insert teachers
        setTimeout(() => {
          const teacherStmt = db.prepare(`
            INSERT INTO teachers (user_id, name, email, phone, subject, qualification, experience, status) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `);
          
          teacherStmt.run(2, 'Dr. Sarah Wilson', 'sarah@school.com', '123-456-7890', 'Mathematics', 'PhD', 10, 'Active');
          teacherStmt.run(3, 'Prof. Michael Brown', 'michael@school.com', '123-456-7891', 'Physics', 'MSc', 8, 'Active');
          teacherStmt.finalize(() => {
            console.log('✅ Inserted sample teachers');
          });

          // Insert students
          const studentStmt = db.prepare(`
            INSERT INTO students (user_id, name, email, phone, class, status) 
            VALUES (?, ?, ?, ?, ?, ?)
          `);
          
          studentStmt.run(4, 'John Doe', 'john@example.com', '123-456-7890', '10-A', 'Active');
          studentStmt.run(5, 'Jane Smith', 'jane@example.com', '123-456-7891', '10-B', 'Active');
          studentStmt.run(6, 'Mike Johnson', 'mike@example.com', '123-456-7892', '11-A', 'Active');
          studentStmt.finalize(() => {
            console.log('✅ Inserted sample students');
          });

          // Insert classes
          const classStmt = db.prepare(`
            INSERT INTO classes (name, strength, teacher_id, room, subjects) 
            VALUES (?, ?, ?, ?, ?)
          `);
          
          classStmt.run('10-A', 45, 1, 'Room 101', '8');
          classStmt.run('10-B', 42, 2, 'Room 102', '8');
          classStmt.run('11-A', 38, 1, 'Room 201', '8');
          classStmt.finalize(() => {
            console.log('✅ Inserted sample classes');
          });

          // Insert exams
          const examStmt = db.prepare(`
            INSERT INTO exams (name, subject, class, date, duration, total_marks, passing_marks) 
            VALUES (?, ?, ?, ?, ?, ?, ?)
          `);
          
          examStmt.run('Mid-Term Exam', 'Mathematics', '10-A', '2026-02-15', '3 hours', 100, 40);
          examStmt.run('Mathematics Final', 'Mathematics', '10-B', '2026-03-20', '2.5 hours', 100, 40);
          examStmt.run('Science Practical', 'Physics', '11-A', '2026-03-25', '2 hours', 50, 20);
          examStmt.finalize(() => {
            console.log('✅ Inserted sample exams');
          });

          // Insert results
          const resultStmt = db.prepare(`
            INSERT INTO results (student_id, exam_id, marks_obtained, grade, remarks) 
            VALUES (?, ?, ?, ?, ?)
          `);
          
          resultStmt.run(1, 1, 85, 'A', 'Excellent');
          resultStmt.run(2, 2, 92, 'A+', 'Outstanding');
          resultStmt.run(3, 3, 78, 'B', 'Good');
          resultStmt.finalize(() => {
            console.log('✅ Inserted sample results');
            resolve();
          });
        }, 500);
      });
    } catch (error) {
      console.error('Error inserting sample data:', error);
      reject(error);
    }
  });
};

// Main execution
(async () => {
  try {
    await dropTables();
    console.log('✅ Dropped existing tables\n');
    
    await createTables();
    console.log('\n✅ All tables created successfully\n');
    
    await insertSampleData();
    console.log('\n✅ Sample data inserted successfully\n');
    
    console.log('🎉 Database initialization complete!\n');
    console.log('Demo credentials:');
    console.log('  Admin:   admin@school.com / password');
    console.log('  Teacher: sarah@school.com / password');
    console.log('  Student: john@example.com / password\n');
    
    db.close();
  } catch (error) {
    console.error('❌ Error during initialization:', error);
    db.close();
  }
})();
