import React from 'react';
import { motion } from 'framer-motion';

const GlowCard = ({ children, className = '', glowColor = 'accent' }) => {
  const glowColors = {
    accent: 'rgba(0, 242, 254, 0.3)',
    purple: 'rgba(183, 33, 255, 0.3)',
    blue: 'rgba(79, 172, 254, 0.3)',
  };
  
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={`glass-card p-6 ${className}`}
      style={{
        boxShadow: `0 0 20px ${glowColors[glowColor]}`,
      }}
    >
      {children}
    </motion.div>
  );
};

export default GlowCard;