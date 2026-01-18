import React, { useEffect, useState } from 'react';
import { timetableAPI, classesAPI, teachersAPI } from '../services/api';
import '../styles/Timetable.css';

export default function TimetablePage() {
  const [timetables, setTimetables] = useState([]);
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    class_id: '',
    teacher_id: '',
    subject: '',
    day: 'Monday',
    start_time: '',
    end_time: '',
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [timetableRes, classesRes, teachersRes] = await Promise.all([
        timetableAPI.getAll({ per_page: 100 }),
        classesAPI.getAll({ per_page: 50 }),
        teachersAPI.getAll({ per_page: 50 })
      ]);
      setTimetables(timetableRes.data.data.data || []);
      setClasses(classesRes.data.data.data || []);
      setTeachers(teachersRes.data.data.data || []);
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
        class_id: parseInt(formData.class_id),
        teacher_id: parseInt(formData.teacher_id),
      };

      if (editingId) {
        await timetableAPI.update(editingId, submitData);
        alert('Timetable updated successfully!');
      } else {
        await timetableAPI.create(submitData);
        alert('Timetable created successfully!');
      }
      resetForm();
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save timetable');
    }
  };

  const handleEdit = (timetable) => {
    setFormData({
      class_id: timetable.class_id,
      teacher_id: timetable.teacher_id,
      subject: timetable.subject,
      day: timetable.day,
      start_time: timetable.start_time,
      end_time: timetable.end_time,
    });
    setEditingId(timetable.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this timetable entry?')) {
      try {
        await timetableAPI.delete(id);
        loadData();
        alert('Timetable deleted successfully!');
      } catch (err) {
        setError('Failed to delete timetable');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      class_id: '',
      teacher_id: '',
      subject: '',
      day: 'Monday',
      start_time: '',
      end_time: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Loading timetables...</div>;

  return (
    <div className="timetable-container">
      <div className="timetable-header">
        <h1>Timetable Management</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Schedule'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <form className="timetable-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Edit Timetable' : 'Create New Schedule'}</h2>
          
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
          
          <select
            name="teacher_id"
            value={formData.teacher_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Teacher</option>
            {teachers.map(teacher => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.name}
              </option>
            ))}
          </select>
          
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
          
          <select
            name="day"
            value={formData.day}
            onChange={handleChange}
            required
          >
            {days.map(day => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
          
          <input
            type="time"
            name="start_time"
            value={formData.start_time}
            onChange={handleChange}
            required
          />
          
          <input
            type="time"
            name="end_time"
            value={formData.end_time}
            onChange={handleChange}
            required
          />
          
          <div className="form-buttons">
            <button type="submit" className="btn btn-success">
              {editingId ? 'Update' : 'Create'} Schedule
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

      <div className="timetable-table">
        <h2>Timetable ({timetables.length})</h2>
        {timetables.length === 0 ? (
          <p>No schedules found. Create one to get started!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Class</th>
                <th>Teacher</th>
                <th>Subject</th>
                <th>Day</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {timetables.map(timetable => (
                <tr key={timetable.id}>
                  <td>{timetable.id}</td>
                  <td>{timetable.class?.name || '-'}</td>
                  <td>{timetable.teacher?.name || '-'}</td>
                  <td>{timetable.subject}</td>
                  <td>{timetable.day}</td>
                  <td>{timetable.start_time}</td>
                  <td>{timetable.end_time}</td>
                  <td className="actions">
                    <button 
                      className="btn btn-small btn-info"
                      onClick={() => handleEdit(timetable)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-small btn-danger"
                      onClick={() => handleDelete(timetable.id)}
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
