import React, { useEffect, useState } from 'react';
import { classesAPI } from '../services/api';
import '../styles/Classes.css';

export default function ClassesPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    section: '',
    classroom: '',
  });

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      setLoading(true);
      const response = await classesAPI.getAll({ per_page: 50 });
      setClasses(response.data.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load classes');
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
        await classesAPI.update(editingId, formData);
        alert('Class updated successfully!');
      } else {
        await classesAPI.create(formData);
        alert('Class created successfully!');
      }
      resetForm();
      loadClasses();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save class');
    }
  };

  const handleEdit = (cls) => {
    setFormData({
      name: cls.name,
      section: cls.section,
      classroom: cls.classroom,
    });
    setEditingId(cls.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        await classesAPI.delete(id);
        loadClasses();
        alert('Class deleted successfully!');
      } catch (err) {
        setError('Failed to delete class');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      section: '',
      classroom: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Loading classes...</div>;

  return (
    <div className="classes-container">
      <div className="classes-header">
        <h1>Classes Management</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Class'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <form className="class-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Edit Class' : 'Create New Class'}</h2>
          
          <input
            type="text"
            name="name"
            placeholder="Class Name (e.g., Class 10-A)"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <input
            type="text"
            name="section"
            placeholder="Section (e.g., A, B, C)"
            value={formData.section}
            onChange={handleChange}
            required
          />
          
          <input
            type="text"
            name="classroom"
            placeholder="Classroom (e.g., Room 101)"
            value={formData.classroom}
            onChange={handleChange}
          />
          
          <div className="form-buttons">
            <button type="submit" className="btn btn-success">
              {editingId ? 'Update' : 'Create'} Class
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

      <div className="classes-table">
        <h2>Classes List ({classes.length})</h2>
        {classes.length === 0 ? (
          <p>No classes found. Create one to get started!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Class Name</th>
                <th>Section</th>
                <th>Classroom</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {classes.map(cls => (
                <tr key={cls.id}>
                  <td>{cls.id}</td>
                  <td>{cls.name}</td>
                  <td>{cls.section}</td>
                  <td>{cls.classroom || '-'}</td>
                  <td className="actions">
                    <button 
                      className="btn btn-small btn-info"
                      onClick={() => handleEdit(cls)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-small btn-danger"
                      onClick={() => handleDelete(cls.id)}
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
