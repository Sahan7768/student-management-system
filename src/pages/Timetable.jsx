import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Timetable = () => {
  const [selectedClass, setSelectedClass] = useState('10-A');

  const timetableData = {
    '10-A': [
      { day: 'Monday', slots: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Computer Science'] },
      { day: 'Tuesday', slots: ['Biology', 'History', 'Geography', 'Mathematics', 'Physical Education'] },
      { day: 'Wednesday', slots: ['English', 'Chemistry', 'Mathematics', 'Physics', 'Art'] },
      { day: 'Thursday', slots: ['Computer Science', 'English', 'Biology', 'Mathematics', 'Music'] },
      { day: 'Friday', slots: ['Physics', 'Chemistry', 'English', 'History', 'Mathematics'] },
    ],
  };

  const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM'];

  const subjectColors = {
    'Mathematics': 'from-blue-400 to-blue-600',
    'Physics': 'from-purple-400 to-purple-600',
    'Chemistry': 'from-green-400 to-green-600',
    'Biology': 'from-teal-400 to-teal-600',
    'English': 'from-pink-400 to-pink-600',
    'History': 'from-orange-400 to-orange-600',
    'Geography': 'from-yellow-400 to-yellow-600',
    'Computer Science': 'from-indigo-400 to-indigo-600',
    'Physical Education': 'from-red-400 to-red-600',
    'Art': 'from-purple-400 to-purple-600',
    'Music': 'from-pink-400 to-pink-600',
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Timetable</h1>
          <p className="text-gray-600">View weekly class schedule</p>
        </div>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="mt-4 md:mt-0 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all bg-white"
        >
          <option value="10-A">Class 10-A</option>
          <option value="10-B">Class 10-B</option>
          <option value="11-A">Class 11-A</option>
          <option value="11-B">Class 11-B</option>
        </select>
      </motion.div>

      {/* Timetable Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-lg overflow-x-auto"
      >
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-teal-500 to-blue-600 text-white">
              <th className="px-6 py-4 text-left font-semibold">Day / Time</th>
              {timeSlots.map((time, index) => (
                <th key={index} className="px-6 py-4 text-left font-semibold">
                  {time}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timetableData[selectedClass]?.map((day, dayIndex) => (
              <motion.tr
                key={dayIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: dayIndex * 0.1 }}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 font-semibold text-gray-800">{day.day}</td>
                {day.slots.map((subject, slotIndex) => (
                  <td key={slotIndex} className="px-2 py-4">
                    <motion.div
                      whileHover={{ scale: 1.05, y: -2 }}
                      className={`bg-gradient-to-br ${subjectColors[subject]} text-white px-4 py-3 rounded-lg shadow-md text-center font-medium cursor-pointer`}
                    >
                      {subject}
                    </motion.div>
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h3 className="text-xl font-bold text-gray-800 mb-4">Subject Color Legend</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.keys(subjectColors).map((subject, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="flex items-center space-x-2"
            >
              <div className={`w-4 h-4 rounded bg-gradient-to-br ${subjectColors[subject]}`}></div>
              <span className="text-sm text-gray-700">{subject}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Timetable;
