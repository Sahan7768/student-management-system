import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Table from '../components/Table';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';

const Students = () => {
  const { user } = useAuth();
  const canManage = user && (user.role === 'admin' || user.role === 'teacher');
  const [students, setStudents] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', class: '10-A', phone: '123-456-7890', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', class: '10-B', phone: '123-456-7891', status: 'Active' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', class: '11-A', phone: '123-456-7892', status: 'Active' },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    class: '',
    phone: '',
    status: 'Active',
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddStudent = () => {
    const newStudent = {
      id: students.length + 1,
      ...formData,
    };
    setStudents([...students, newStudent]);
    setModalOpen(false);
    setFormData({ name: '', email: '', class: '', phone: '', status: 'Active' });
  };

  const handleDelete = (student) => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      setStudents(students.filter(s => s.id !== student.id));
    }
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = filterClass === '' || student.class === filterClass;
    return matchesSearch && matchesClass;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Students Management</h1>
          <p className="text-gray-600">{canManage ? 'Manage all student records' : 'View student records'}</p>
        </div>
        {canManage && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setModalOpen(true)}
            className="mt-4 md:mt-0 bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:from-teal-600 hover:to-blue-700 transition-all"
          >
            + Add Student
          </motion.button>
        )}
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card title="Total Students" value={students.length} icon="👨‍🎓" gradient="from-blue-500 to-blue-600" />
        <Card title="Active" value={students.filter(s => s.status === 'Active').length} icon="✓" gradient="from-green-500 to-green-600" />
        <Card title="Class 10" value={students.filter(s => s.class.startsWith('10')).length} icon="🏫" gradient="from-purple-500 to-purple-600" />
        <Card title="Class 11" value={students.filter(s => s.class.startsWith('11')).length} icon="🏫" gradient="from-orange-500 to-orange-600" />
      </div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
          />
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
          >
            <option value="">All Classes</option>
            <option value="10-A">Class 10-A</option>
            <option value="10-B">Class 10-B</option>
            <option value="11-A">Class 11-A</option>
            <option value="11-B">Class 11-B</option>
          </select>
        </div>
      </motion.div>

      {/* Students Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Table
          columns={['ID', 'Name', 'Email', 'Class', 'Phone', 'Status']}
          data={filteredStudents}
          onDelete={canManage ? handleDelete : null}
        />
      </motion.div>

      {/* Add Student Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Student"
        onSubmit={handleAddStudent}
        submitText="Add Student"
      >
        <FormInput
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Enter student name"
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
          label="Class"
          type="select"
          name="class"
          value={formData.class}
          onChange={handleInputChange}
          options={['10-A', '10-B', '11-A', '11-B']}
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
          label="Status"
          type="select"
          name="status"
          value={formData.status}
          onChange={handleInputChange}
          options={['Active', 'Inactive']}
          required
        />
      </Modal>
    </div>
  );
};

export default Students;
