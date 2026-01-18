const express = require('express');
const db = require('../database');

const router = express.Router();

// Get all exams
router.get('/', (req, res) => {
  db.all('SELECT * FROM exams ORDER BY date DESC', (err, exams) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json({ data: { data: exams } });
  });
});

// Get single exam
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM exams WHERE id = ?', [req.params.id], (err, exam) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!exam) {
      return res.status(404).json({ error: 'Exam not found' });
    }
    res.json({ data: exam });
  });
});

// Create new exam
router.post('/', (req, res) => {
  const { name, subject, class: examClass, date, duration, total_marks, passing_marks } = req.body;

  if (!name || !subject || !date || !total_marks || !passing_marks) {
    return res.status(400).json({ error: 'All required fields must be provided' });
  }

  db.run(
    'INSERT INTO exams (name, subject, class, date, duration, total_marks, passing_marks) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [name, subject, examClass, date, duration, total_marks, passing_marks],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create exam' });
      }

      db.get('SELECT * FROM exams WHERE id = ?', [this.lastID], (err, exam) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.status(201).json({
          message: 'Exam created successfully',
          data: exam
        });
      });
    }
  );
});

// Update exam
router.put('/:id', (req, res) => {
  const { name, subject, class: examClass, date, duration, total_marks, passing_marks } = req.body;

  db.run(
    'UPDATE exams SET name = ?, subject = ?, class = ?, date = ?, duration = ?, total_marks = ?, passing_marks = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [name, subject, examClass, date, duration, total_marks, passing_marks, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update exam' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Exam not found' });
      }

      db.get('SELECT * FROM exams WHERE id = ?', [req.params.id], (err, exam) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.json({
          message: 'Exam updated successfully',
          data: exam
        });
      });
    }
  );
});

// Delete exam
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM exams WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete exam' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Exam not found' });
    }
    res.json({ message: 'Exam deleted successfully' });
  });
});

module.exports = router;
