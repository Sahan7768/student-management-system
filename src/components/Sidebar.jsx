import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = {
    admin: [
      { name: 'Dashboard', path: '/dashboard', icon: '📊' },
      { name: 'Students', path: '/students', icon: '👨‍🎓' },
      { name: 'Teachers', path: '/teachers', icon: '👨‍🏫' },
      { name: 'Classes', path: '/classes', icon: '🏫' },
      { name: 'Timetable', path: '/timetable', icon: '📅' },
      { name: 'Exams', path: '/exams', icon: '📝' },
    ],
    teacher: [
      { name: 'Dashboard', path: '/dashboard', icon: '📊' },
      { name: 'My Classes', path: '/classes', icon: '🏫' },
      { name: 'Students', path: '/students', icon: '👨‍🎓' },
      { name: 'Timetable', path: '/timetable', icon: '📅' },
      { name: 'Exams', path: '/exams', icon: '📝' },
    ],
    student: [
      { name: 'Dashboard', path: '/dashboard', icon: '📊' },
      { name: 'My Classes', path: '/classes', icon: '🏫' },
      { name: 'Timetable', path: '/timetable', icon: '📅' },
      { name: 'Exams', path: '/exams', icon: '📝' },
    ],
    parent: [
      { name: 'Dashboard', path: '/dashboard', icon: '📊' },
      { name: 'Child Info', path: '/students', icon: '👨‍🎓' },
      { name: 'Performance', path: '/exams', icon: '📝' },
    ],
  };

  const items = navItems[user?.role] || navItems.student;

  return (
    <motion.aside
      initial={{ x: -250 }}
      animate={{ x: 0, width: collapsed ? '80px' : '250px' }}
      className="bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen sticky top-0 shadow-2xl"
    >
      <div className="p-4">
        {/* Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCollapsed(!collapsed)}
          className="w-full mb-6 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
        >
          <span className="text-2xl">{collapsed ? '☰' : '✕'}</span>
        </motion.button>

        {/* Navigation Items */}
        <nav className="space-y-2">
          {items.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-500 to-blue-600 shadow-lg'
                      : 'hover:bg-white/10'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  {!collapsed && (
                    <span className="font-medium">{item.name}</span>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
