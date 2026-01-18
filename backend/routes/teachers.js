const express = require('express');
const db = require('../database');

const router = express.Router();

// Get all teachers
router.get('/', (req, res) => {
  const { page = 1, per_page = 50 } = req.query;
  const offset = (page - 1) * per_page;

  db.get('SELECT COUNT(*) as total FROM teachers', (err, countResult) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    db.all('SELECT * FROM teachers ORDER BY created_at DESC LIMIT ? OFFSET ?', [per_page, offset], (err, teachers) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      res.json({
        data: {
          data: teachers,
          total: countResult.total,
          page: parseInt(page),
          per_page: parseInt(per_page)
        }
      });
    });
  });
});

// Get single teacher
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM teachers WHERE id = ?', [req.params.id], (err, teacher) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher not found' });
    }
    res.json({ data: teacher });
  });
});

// Create new teacher
router.post('/', (req, res) => {
  const { name, email, password, phone, subject, qualification, experience, salary } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  db.get('SELECT id FROM teachers WHERE email = ?', [email], (err, existing) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (existing) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    db.run(
      `INSERT INTO teachers (name, email, phone, subject, qualification, experience, salary, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, subject, qualification, experience, salary, 'Active'],
      function (err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to create teacher' });
        }

        db.get('SELECT * FROM teachers WHERE id = ?', [this.lastID], (err, teacher) => {
          if (err) {
            return res.status(500).json({ error: 'Database error' });
          }
          res.status(201).json({
            message: 'Teacher created successfully',
            data: teacher
          });
        });
      }
    );
  });
});

// Update teacher
router.put('/:id', (req, res) => {
  const { name, email, phone, subject, qualification, experience, salary, status } = req.body;

  db.run(
    `UPDATE teachers 
     SET name = ?, email = ?, phone = ?, subject = ?, qualification = ?, experience = ?, salary = ?, status = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [name, email, phone, subject, qualification, experience, salary, status, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update teacher' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Teacher not found' });
      }

      db.get('SELECT * FROM teachers WHERE id = ?', [req.params.id], (err, teacher) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.json({
          message: 'Teacher updated successfully',
          data: teacher
        });
      });
    }
  );
});

// Delete teacher
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM teachers WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete teacher' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Teacher not found' });
    }
    res.json({ message: 'Teacher deleted successfully' });
  });
});

module.exports = router;
