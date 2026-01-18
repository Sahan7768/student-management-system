import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ title, value, icon, gradient, onClick, subtitle }) => {
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`bg-gradient-to-br ${gradient} rounded-xl shadow-lg p-6 text-white cursor-pointer transition-all`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm opacity-90 mb-1">{title}</p>
          <h3 className="text-3xl font-bold mb-1">{value}</h3>
          {subtitle && <p className="text-xs opacity-75">{subtitle}</p>}
        </div>
        <div className="text-5xl opacity-80">{icon}</div>
      </div>
    </motion.div>
  );
};

export default Card;
