import React, { useEffect, useState } from 'react';
import { examsAPI, classesAPI } from '../services/api';
import '../styles/Exams.css';

export default function ExamsPage() {
  const [exams, setExams] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    date: '',
    total_marks: '',
    class_id: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [examsRes, classesRes] = await Promise.all([
        examsAPI.getAll({ per_page: 50 }),
        classesAPI.getAll({ per_page: 50 })
      ]);
      setExams(examsRes.data.data.data || []);
      setClasses(classesRes.data.data.data || []);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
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
        total_marks: parseInt(formData.total_marks),
        class_id: parseInt(formData.class_id),
      };

      if (editingId) {
        await examsAPI.update(editingId, submitData);
        alert('Exam updated successfully!');
      } else {
        await examsAPI.create(submitData);
        alert('Exam created successfully!');
      }
      resetForm();
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save exam');
    }
  };

  const handleEdit = (exam) => {
    setFormData({
      name: exam.name,
      subject: exam.subject,
      date: exam.date,
      total_marks: exam.total_marks,
      class_id: exam.class_id,
    });
    setEditingId(exam.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this exam?')) {
      try {
        await examsAPI.delete(id);
        loadData();
        alert('Exam deleted successfully!');
      } catch (err) {
        setError('Failed to delete exam');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      subject: '',
      date: '',
      total_marks: '',
      class_id: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Loading exams...</div>;

  return (
    <div className="exams-container">
      <div className="exams-header">
        <h1>Exams Management</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Exam'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <form className="exam-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Edit Exam' : 'Create New Exam'}</h2>
          
          <input
            type="text"
            name="name"
            placeholder="Exam Name (e.g., Midterm Exam)"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <input
            type="text"
            name="subject"
            placeholder="Subject (e.g., Mathematics)"
            value={formData.subject}
            onChange={handleChange}
            required
          />
          
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          
          <input
            type="number"
            name="total_marks"
            placeholder="Total Marks"
            value={formData.total_marks}
            onChange={handleChange}
            required
          />
          
          <select
            name="class_id"
            value={formData.class_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Class</option>
            {classes.map(cls => (
              <option key={cls.id} value={cls.id}>
                {cls.name} - {cls.section}
              </option>
            ))}
          </select>
          
          <div className="form-buttons">
            <button type="submit" className="btn btn-success">
              {editingId ? 'Update' : 'Create'} Exam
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

      <div className="exams-table">
        <h2>Exams List ({exams.length})</h2>
        {exams.length === 0 ? (
          <p>No exams found. Create one to get started!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Exam Name</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Total Marks</th>
                <th>Class</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {exams.map(exam => (
                <tr key={exam.id}>
                  <td>{exam.id}</td>
                  <td>{exam.name}</td>
                  <td>{exam.subject}</td>
                  <td>{new Date(exam.date).toLocaleDateString()}</td>
                  <td>{exam.total_marks}</td>
                  <td>{exam.class?.name || '-'}</td>
                  <td className="actions">
                    <button 
                      className="btn btn-small btn-info"
                      onClick={() => handleEdit(exam)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-small btn-danger"
                      onClick={() => handleDelete(exam.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
