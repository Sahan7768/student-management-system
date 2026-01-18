const express = require('express');
const db = require('../database');

const router = express.Router();

// Get all results with student and exam details
router.get('/', (req, res) => {
  const query = `
    SELECT 
      r.*,
      s.name as student_name,
      e.name as exam_name,
      e.subject as exam_subject,
      e.total_marks as exam_total_marks
    FROM results r
    LEFT JOIN students s ON r.student_id = s.id
    LEFT JOIN exams e ON r.exam_id = e.id
    ORDER BY r.created_at DESC
  `;

  db.all(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    // Format results to match expected structure
    const formattedResults = results.map(r => ({
      id: r.id,
      student_id: r.student_id,
      exam_id: r.exam_id,
      marks_obtained: r.marks_obtained,
      grade: r.grade,
      remarks: r.remarks,
      created_at: r.created_at,
      updated_at: r.updated_at,
      student: {
        name: r.student_name
      },
      exam: {
        name: r.exam_name,
        subject: r.exam_subject,
        total_marks: r.exam_total_marks
      }
    }));

    res.json({ data: { data: formattedResults } });
  });
});

// Get results by student
router.get('/student/:studentId', (req, res) => {
  const query = `
    SELECT 
      r.*,
      e.name as exam_name,
      e.subject as exam_subject,
      e.total_marks as exam_total_marks
    FROM results r
    LEFT JOIN exams e ON r.exam_id = e.id
    WHERE r.student_id = ?
    ORDER BY r.created_at DESC
  `;

  db.all(query, [req.params.studentId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json({ data: results });
  });
});

// Get single result
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM results WHERE id = ?', [req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!result) {
      return res.status(404).json({ error: 'Result not found' });
    }
    res.json({ data: result });
  });
});

// Calculate grade based on percentage
function calculateGrade(percentage) {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B';
  if (percentage >= 60) return 'C';
  if (percentage >= 50) return 'D';
  return 'F';
}

// Create new result
router.post('/', (req, res) => {
  const { student_id, exam_id, marks_obtained, grade, remarks } = req.body;

  if (!student_id || !exam_id || marks_obtained === undefined) {
    return res.status(400).json({ error: 'Student ID, Exam ID, and marks are required' });
  }

  // Check if result already exists
  db.get(
    'SELECT id FROM results WHERE student_id = ? AND exam_id = ?',
    [student_id, exam_id],
    (err, existing) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      if (existing) {
        return res.status(400).json({ error: 'Result already exists for this student and exam' });
      }

      // Get exam details to calculate grade
      db.get('SELECT total_marks FROM exams WHERE id = ?', [exam_id], (err, exam) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        if (!exam) {
          return res.status(404).json({ error: 'Exam not found' });
        }

        const percentage = (marks_obtained / exam.total_marks) * 100;
        const calculatedGrade = grade || calculateGrade(percentage);

        db.run(
          'INSERT INTO results (student_id, exam_id, marks_obtained, grade, remarks) VALUES (?, ?, ?, ?, ?)',
          [student_id, exam_id, marks_obtained, calculatedGrade, remarks],
          function (err) {
            if (err) {
              return res.status(500).json({ error: 'Failed to create result' });
            }

            db.get('SELECT * FROM results WHERE id = ?', [this.lastID], (err, result) => {
              if (err) {
                return res.status(500).json({ error: 'Database error' });
              }
              res.status(201).json({
                message: 'Result created successfully',
                data: result
              });
            });
          }
        );
      });
    }
  );
});

// Update result
router.put('/:id', (req, res) => {
  const { student_id, exam_id, marks_obtained, grade, remarks } = req.body;

  db.run(
    'UPDATE results SET student_id = ?, exam_id = ?, marks_obtained = ?, grade = ?, remarks = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [student_id, exam_id, marks_obtained, grade, remarks, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update result' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Result not found' });
      }

      db.get('SELECT * FROM results WHERE id = ?', [req.params.id], (err, result) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.json({
          message: 'Result updated successfully',
          data: result
        });
      });
    }
  );
});

// Delete result
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM results WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete result' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Result not found' });
    }
    res.json({ message: 'Result deleted successfully' });
  });
});

module.exports = router;
