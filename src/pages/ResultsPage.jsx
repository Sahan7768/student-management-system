import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { resultsAPI, studentsAPI, examsAPI } from '../services/api';
import '../styles/Results.css';

export default function ResultsPage() {
  const { user } = useAuth();
  const canManage = user && (user.role === 'admin' || user.role === 'teacher');
  const [results, setResults] = useState([]);
  const [students, setStudents] = useState([]);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    student_id: '',
    exam_id: '',
    marks_obtained: '',
    grade: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [resultsRes, studentsRes, examsRes] = await Promise.all([
        resultsAPI.getAll({ per_page: 50 }),
        studentsAPI.getAll({ per_page: 100 }),
        examsAPI.getAll({ per_page: 100 })
      ]);
      setResults(resultsRes.data.data.data || []);
      setStudents(studentsRes.data.data.data || []);
      setExams(examsRes.data.data.data || []);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const calculateGrade = (marks, totalMarks) => {
    const percentage = (marks / totalMarks) * 100;
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        student_id: parseInt(formData.student_id),
        exam_id: parseInt(formData.exam_id),
        marks_obtained: parseInt(formData.marks_obtained),
      };

      if (editingId) {
        await resultsAPI.update(editingId, submitData);
        alert('Result updated successfully!');
      } else {
        await resultsAPI.create(submitData);
        alert('Result created successfully!');
      }
      resetForm();
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save result');
    }
  };

  const handleEdit = (result) => {
    setFormData({
      student_id: result.student_id,
      exam_id: result.exam_id,
      marks_obtained: result.marks_obtained,
      grade: result.grade,
    });
    setEditingId(result.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this result?')) {
      try {
        await resultsAPI.delete(id);
        loadData();
        alert('Result deleted successfully!');
      } catch (err) {
        setError('Failed to delete result');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      student_id: '',
      exam_id: '',
      marks_obtained: '',
      grade: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Loading results...</div>;

  return (
    <div className="results-container">
      <div className="results-header">
        <div>
          <h1>Results Management</h1>
          <p>{canManage ? 'Manage student exam results' : 'View student exam results'}</p>
        </div>
        {canManage && (
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Result'}
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
      {canManage && showForm && (
        <form className="result-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Edit Result' : 'Create New Result'}</h2>
          
          <select
            name="student_id"
            value={formData.student_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Student</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>
          
          <select
            name="exam_id"
            value={formData.exam_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Exam</option>
            {exams.map(exam => (
              <option key={exam.id} value={exam.id}>
                {exam.name} - {exam.subject} ({exam.total_marks} marks)
              </option>
            ))}
          </select>
          
          <input
            type="number"
            name="marks_obtained"
            placeholder="Marks Obtained"
            value={formData.marks_obtained}
            onChange={handleChange}
            required
          />
          
          <input
            type="text"
            name="grade"
            placeholder="Grade (e.g., A+, A, B, etc.)"
            value={formData.grade}
            onChange={handleChange}
          />
          
          <div className="form-buttons">
            <button type="submit" className="btn btn-success">
              {editingId ? 'Update' : 'Create'} Result
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="results-table">
        <h2>Results List ({results.length})</h2>
        {results.length === 0 ? (
          <p>No results found. Create one to get started!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Exam</th>
                <th>Marks Obtained</th>
                <th>Total Marks</th>
                <th>Percentage</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {results.map(result => {
                const percentage = ((result.marks_obtained / result.exam?.total_marks) * 100).toFixed(2);
                return (
                  <tr key={result.id}>
                    <td>{result.id}</td>
                    <td>{result.student?.name || '-'}</td>
                    <td>{result.exam?.name || '-'}</td>
                    <td>{result.marks_obtained}</td>
                    <td>{result.exam?.total_marks || '-'}</td>
                    <td>{percentage}%</td>
                    <td className={`grade grade-${result.grade?.toLowerCase()}`}>
                      {result.grade}
                    </td>
                    {canManage && (
                      <td className="actions">
                        <button 
                          className="btn btn-small btn-info"
                          onClick={() => handleEdit(result)}
                        >
                          Edit
                        </button>
                        <button 
                          className="btn btn-small btn-danger"
                          onClick={() => handleDelete(result.id)}
                        >
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
