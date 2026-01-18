import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';

const Classes = () => {
  const { user } = useAuth();
  const canManage = user && (user.role === 'admin' || user.role === 'teacher');
  const [classes, setClasses] = useState([
    { id: 1, name: '10-A', strength: 45, teacher: 'Dr. Sarah Wilson', room: 'Room 101', subjects: 8 },
    { id: 2, name: '10-B', strength: 42, teacher: 'Prof. Michael Brown', room: 'Room 102', subjects: 8 },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    strength: '',
    teacher: '',
    room: '',
    subjects: '',
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddClass = () => {
    const newClass = {
      id: classes.length + 1,
      ...formData,
    };
    setClasses([...classes, newClass]);
    setModalOpen(false);
    setFormData({ name: '', strength: '', teacher: '', room: '', subjects: '' });
  };

  const avgClassSize = Math.round(classes.reduce((sum, c) => sum + c.strength, 0) / classes.length);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Classes Management</h1>
          <p className="text-gray-600">{canManage ? 'Manage all class schedules and assignments' : 'View class information'}</p>
        </div>
        {canManage && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setModalOpen(true)}
            className="mt-4 md:mt-0 bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:from-teal-600 hover:to-blue-700 transition-all"
          >
            + Add Class
          </motion.button>
        )}
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Total Classes" value={classes.length} icon="🏫" gradient="from-blue-500 to-blue-600" />
        <Card title="Total Students" value={classes.reduce((sum, c) => sum + c.strength, 0)} icon="👨‍🎓" gradient="from-green-500 to-green-600" />
        <Card title="Avg Class Size" value={avgClassSize} icon="📊" gradient="from-purple-500 to-purple-600" />
      </div>

      {/* Classes Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {classes.map((classItem, index) => (
          <motion.div
            key={classItem.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-800">{classItem.name}</h3>
              <span className="text-4xl">🏫</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Students:</span>
                <span className="font-semibold text-gray-800">{classItem.strength}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Teacher:</span>
                <span className="font-semibold text-gray-800 text-sm">{classItem.teacher}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Room:</span>
                <span className="font-semibold text-gray-800">{classItem.room}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Subjects:</span>
                <span className="font-semibold text-gray-800">{classItem.subjects}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                View Details
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                Edit
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Add Class Modal */}
      {canManage && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Add New Class"
          onSubmit={handleAddClass}
          submitText="Add Class"
        >
        <FormInput
          label="Class Name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="e.g., 10-A"
          required
        />
        <FormInput
          label="Student Strength"
          type="number"
          name="strength"
          value={formData.strength}
          onChange={handleInputChange}
          placeholder="Enter number of students"
          required
        />
        <FormInput
          label="Class Teacher"
          name="teacher"
          value={formData.teacher}
          onChange={handleInputChange}
          placeholder="Enter teacher name"
          required
        />
        <FormInput
          label="Room Number"
          name="room"
          value={formData.room}
          onChange={handleInputChange}
          placeholder="e.g., Room 101"
          required
        />
        <FormInput
          label="Number of Subjects"
          type="number"
          name="subjects"
          value={formData.subjects}
          onChange={handleInputChange}
          placeholder="Enter number of subjects"
          required
        />
        </Modal>
      )}
    </div>
  );
};

export default Classes;
