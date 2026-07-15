import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';

const BackButton = ({ onClick, className = '' }) => {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.05, x: -5 }}
      whileTap={{ scale: 0.95 }}
      className={`glass p-3 rounded-full neon-border hover:bg-accent/10 transition-all ${className}`}
    >
      <FiArrowLeft className="text-accent text-xl" />
    </motion.button>
  );
};

export default BackButton;