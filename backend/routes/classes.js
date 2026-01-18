const express = require('express');
const db = require('../database');

const router = express.Router();

// Get all classes
router.get('/', (req, res) => {
  db.all('SELECT * FROM classes ORDER BY name', (err, classes) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json({ data: { data: classes } });
  });
});

// Get single class
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM classes WHERE id = ?', [req.params.id], (err, classData) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!classData) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.json({ data: classData });
  });
});

// Create new class
router.post('/', (req, res) => {
  const { name, strength, teacher_id, room, subjects } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Class name is required' });
  }

  db.run(
    'INSERT INTO classes (name, strength, teacher_id, room, subjects) VALUES (?, ?, ?, ?, ?)',
    [name, strength, teacher_id, room, subjects],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create class' });
      }

      db.get('SELECT * FROM classes WHERE id = ?', [this.lastID], (err, classData) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.status(201).json({
          message: 'Class created successfully',
          data: classData
        });
      });
    }
  );
});

// Update class
router.put('/:id', (req, res) => {
  const { name, strength, teacher_id, room, subjects } = req.body;

  db.run(
    'UPDATE classes SET name = ?, strength = ?, teacher_id = ?, room = ?, subjects = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [name, strength, teacher_id, room, subjects, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update class' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Class not found' });
      }

      db.get('SELECT * FROM classes WHERE id = ?', [req.params.id], (err, classData) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.json({
          message: 'Class updated successfully',
          data: classData
        });
      });
    }
  );
});

// Delete class
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM classes WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete class' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.json({ message: 'Class deleted successfully' });
  });
});

module.exports = router;
