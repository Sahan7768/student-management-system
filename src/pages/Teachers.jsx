import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Table from '../components/Table';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';

const Teachers = () => {
  const { user } = useAuth();
  const canManage = user && (user.role === 'admin' || user.role === 'teacher');
  const [teachers, setTeachers] = useState([
    { id: 1, name: 'Dr. Sarah Wilson', email: 'sarah@school.com', subject: 'Mathematics', phone: '123-456-7890', qualification: 'PhD' },
    { id: 2, name: 'Prof. Michael Brown', email: 'michael@school.com', subject: 'Physics', phone: '123-456-7891', qualification: 'MSc' },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    qualification: '',
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddTeacher = () => {
    const newTeacher = {
      id: teachers.length + 1,
      ...formData,
    };
    setTeachers([...teachers, newTeacher]);
    setModalOpen(false);
    setFormData({ name: '', email: '', subject: '', phone: '', qualification: '' });
  };

  const handleDelete = (teacher) => {
    if (window.confirm(`Are you sure you want to delete ${teacher.name}?`)) {
      setTeachers(teachers.filter(t => t.id !== teacher.id));
    }
  };

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Teachers Management</h1>
          <p className="text-gray-600">{canManage ? 'Manage all teaching staff' : 'View teaching staff'}</p>
        </div>
        {canManage && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setModalOpen(true)}
            className="mt-4 md:mt-0 bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:from-teal-600 hover:to-blue-700 transition-all"
          >
            + Add Teacher
          </motion.button>
        )}
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card title="Total Teachers" value={teachers.length} icon="👨‍🏫" gradient="from-green-500 to-green-600" />
        <Card title="Departments" value="8" icon="🏛️" gradient="from-blue-500 to-blue-600" />
        <Card title="PhD Holders" value={teachers.filter(t => t.qualification === 'PhD').length} icon="🎓" gradient="from-purple-500 to-purple-600" />
        <Card title="Experience" value="15+ Years" icon="⭐" gradient="from-orange-500 to-orange-600" />
      </div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <input
          type="text"
          placeholder="Search by name or subject..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
        />
      </motion.div>

      {/* Teachers Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Table
          columns={['ID', 'Name', 'Email', 'Subject', 'Phone', 'Qualification']}
          data={filteredTeachers}
          onDelete={canManage ? handleDelete : null}
        />
      </motion.div>

      {/* Add Teacher Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Teacher"
        onSubmit={handleAddTeacher}
        submitText="Add Teacher"
      >
        <FormInput
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Enter teacher name"
          required
        />
        <FormInput
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Enter email"
          required
        />
        <FormInput
          label="Subject"
          name="subject"
          value={formData.subject}
          onChange={handleInputChange}
          placeholder="Enter subject"
          required
        />
        <FormInput
          label="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="Enter phone number"
          required
        />
        <FormInput
          label="Qualification"
          type="select"
          name="qualification"
          value={formData.qualification}
          onChange={handleInputChange}
          options={['BSc', 'MSc', 'PhD', 'BEd', 'MEd']}
          required
        />
      </Modal>
    </div>
  );
};

export default Teachers;
