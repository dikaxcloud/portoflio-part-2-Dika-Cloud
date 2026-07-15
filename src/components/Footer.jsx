import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 px-6 relative">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-6">
            <motion.a
              href="https://github.com/dikazzz98"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -3 }}
              className="glass p-3 rounded-full text-accent hover:text-white transition"
            >
              <FiGithub className="text-xl" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/andhika-pratama-putra9808/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -3 }}
              className="glass p-3 rounded-full text-accent hover:text-white transition"
            >
              <FiLinkedin className="text-xl" />
            </motion.a>
            <motion.a
              href="mailto:andhikapratamaputra@gmail.com"
              whileHover={{ scale: 1.1, y: -3 }}
              className="glass p-3 rounded-full text-accent hover:text-white transition"
            >
              <FiMail className="text-xl" />
            </motion.a>
          </div>
          
          <p className="text-gray-400 text-center">
            © {currentYear} Andhika Pratama Putra. Built with <FiHeart className="inline text-accent animate-pulse" /> using React & Three.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;