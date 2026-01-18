const express = require('express');
const db = require('../database');

const router = express.Router();

// Get all students
router.get('/', (req, res) => {
  const { page = 1, per_page = 50, search = '' } = req.query;
  const offset = (page - 1) * per_page;

  let query = 'SELECT * FROM students';
  let countQuery = 'SELECT COUNT(*) as total FROM students';
  const params = [];

  if (search) {
    query += ' WHERE name LIKE ? OR email LIKE ? OR class LIKE ?';
    countQuery += ' WHERE name LIKE ? OR email LIKE ? OR class LIKE ?';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  query += ` ORDER BY created_at DESC LIMIT ? OFFSET ?`;
  params.push(parseInt(per_page), parseInt(offset));

  db.get(countQuery, search ? [`%${search}%`, `%${search}%`, `%${search}%`] : [], (err, countResult) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    db.all(query, params, (err, students) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      res.json({
        data: {
          data: students,
          total: countResult.total,
          page: parseInt(page),
          per_page: parseInt(per_page)
        }
      });
    });
  });
});

// Get single student
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM students WHERE id = ?', [req.params.id], (err, student) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ data: student });
  });
});

// Create new student
router.post('/', (req, res) => {
  const {
    name,
    email,
    password,
    phone,
    class: studentClass,
    date_of_birth,
    address,
    parent_name,
    parent_phone
  } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  // Check if email exists
  db.get('SELECT id FROM students WHERE email = ?', [email], (err, existing) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (existing) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // Insert student
    db.run(
      `INSERT INTO students (name, email, phone, class, date_of_birth, address, parent_name, parent_phone, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, studentClass, date_of_birth, address, parent_name, parent_phone, 'Active'],
      function (err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to create student' });
        }

        db.get('SELECT * FROM students WHERE id = ?', [this.lastID], (err, student) => {
          if (err) {
            return res.status(500).json({ error: 'Database error' });
          }
          res.status(201).json({
            message: 'Student created successfully',
            data: student
          });
        });
      }
    );
  });
});

// Update student
router.put('/:id', (req, res) => {
  const {
    name,
    email,
    phone,
    class: studentClass,
    date_of_birth,
    address,
    parent_name,
    parent_phone,
    status
  } = req.body;

  db.run(
    `UPDATE students 
     SET name = ?, email = ?, phone = ?, class = ?, date_of_birth = ?, 
         address = ?, parent_name = ?, parent_phone = ?, status = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [name, email, phone, studentClass, date_of_birth, address, parent_name, parent_phone, status, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update student' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Student not found' });
      }

      db.get('SELECT * FROM students WHERE id = ?', [req.params.id], (err, student) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.json({
          message: 'Student updated successfully',
          data: student
        });
      });
    }
  );
});

// Delete student
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM students WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete student' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  });
});

module.exports = router;
