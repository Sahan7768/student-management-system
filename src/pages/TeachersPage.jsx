import React, { useEffect, useState } from 'react';
import { teachersAPI } from '../services/api';
import '../styles/Teachers.css';

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    contact: '',
    subjects: '',
    qualifications: '',
  });

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    try {
      setLoading(true);
      const response = await teachersAPI.getAll({ per_page: 20 });
      setTeachers(response.data.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load teachers');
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
      if (editingId) {
        await teachersAPI.update(editingId, formData);
        alert('Teacher updated successfully!');
      } else {
        await teachersAPI.create(formData);
        alert('Teacher created successfully!');
      }
      resetForm();
      loadTeachers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save teacher');
    }
  };

  const handleEdit = (teacher) => {
    setFormData({
      name: teacher.name,
      email: teacher.email,
      contact: teacher.contact || '',
      subjects: teacher.teacher_details?.subjects || '',
      qualifications: teacher.teacher_details?.qualifications || '',
      password: '',
    });
    setEditingId(teacher.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        await teachersAPI.delete(id);
        loadTeachers();
        alert('Teacher deleted successfully!');
      } catch (err) {
        setError('Failed to delete teacher');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      contact: '',
      subjects: '',
      qualifications: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Loading teachers...</div>;

  return (
    <div className="teachers-container">
      <div className="teachers-header">
        <h1>Teachers Management</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Teacher'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <form className="teacher-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Edit Teacher' : 'Create New Teacher'}</h2>
          
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          {!editingId && (
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          )}
          
          <input
            type="tel"
            name="contact"
            placeholder="Contact Number"
            value={formData.contact}
            onChange={handleChange}
          />
          
          <input
            type="text"
            name="subjects"
            placeholder="Subjects (e.g., Math, Physics, Chemistry)"
            value={formData.subjects}
            onChange={handleChange}
          />
          
          <textarea
            name="qualifications"
            placeholder="Qualifications (e.g., B.Sc Physics, M.Ed)"
            value={formData.qualifications}
            onChange={handleChange}
            rows="3"
          />
          
          <div className="form-buttons">
            <button type="submit" className="btn btn-success">
              {editingId ? 'Update' : 'Create'} Teacher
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

      <div className="teachers-table">
        <h2>Teachers List ({teachers.length})</h2>
        {teachers.length === 0 ? (
          <p>No teachers found. Create one to get started!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Subjects</th>
                <th>Qualifications</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map(teacher => (
                <tr key={teacher.id}>
                  <td>{teacher.id}</td>
                  <td>{teacher.name}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.contact || '-'}</td>
                  <td>{teacher.teacher_details?.subjects || '-'}</td>
                  <td>{teacher.teacher_details?.qualifications || '-'}</td>
                  <td className="actions">
                    <button 
                      className="btn btn-small btn-info"
                      onClick={() => handleEdit(teacher)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-small btn-danger"
                      onClick={() => handleDelete(teacher.id)}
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
