import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Table from '../components/Table';

const Exams = () => {
  const { user } = useAuth();
  const canManage = user && (user.role === 'admin' || user.role === 'teacher');
  const [selectedExam, setSelectedExam] = useState(null);

  const upcomingExams = [
    { id: 1, name: 'Mid-Term Exam', date: '2026-02-15', duration: '3 hours', totalStudents: 450 },
    { id: 2, name: 'Mathematics Final', date: '2026-03-20', duration: '2.5 hours', totalStudents: 230 },
    { id: 3, name: 'Science Practical', date: '2026-03-25', duration: '2 hours', totalStudents: 180 },
  ];

  const examResults = [
    { id: 1, name: 'John Doe', class: '10-A', subject: 'Mathematics', marks: 85, grade: 'A', percentage: '85%' },
    { id: 2, name: 'Jane Smith', class: '10-B', subject: 'Physics', marks: 92, grade: 'A+', percentage: '92%' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Exams & Results</h1>
        <p className="text-gray-600">{canManage ? 'Manage exams and view student performance' : 'View exam schedules and results'}</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card title="Total Exams" value={upcomingExams.length} icon="📝" gradient="from-blue-500 to-blue-600" />
        <Card title="Upcoming" value="2" icon="📅" gradient="from-orange-500 to-orange-600" />
        <Card title="Completed" value="15" icon="✓" gradient="from-green-500 to-green-600" />
        <Card title="Avg Score" value="82%" icon="📊" gradient="from-purple-500 to-purple-600" />
      </div>

      {/* Upcoming Exams */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Upcoming Exams</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {upcomingExams.map((exam, index) => (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
              onClick={() => setSelectedExam(exam)}
              className={`p-6 rounded-xl cursor-pointer transition-all ${
                selectedExam?.id === exam.id
                  ? 'bg-gradient-to-br from-teal-500 to-blue-600 text-white'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-lg font-bold ${selectedExam?.id === exam.id ? 'text-white' : 'text-gray-800'}`}>
                  {exam.name}
                </h3>
                <span className="text-2xl">📝</span>
              </div>
              <div className={`space-y-2 text-sm ${selectedExam?.id === exam.id ? 'text-white' : 'text-gray-600'}`}>
                <p>📅 Date: {exam.date}</p>
                <p>⏱️ Duration: {exam.duration}</p>
                <p>👥 Students: {exam.totalStudents}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Latest Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Latest Results</h2>
        <Table
          columns={['ID', 'Name', 'Class', 'Subject', 'Marks', 'Grade', 'Percentage']}
          data={examResults}
        />
      </motion.div>

      {/* Performance Chart Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Class Performance Overview</h2>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-lg">Performance chart will be displayed here</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Exams;
