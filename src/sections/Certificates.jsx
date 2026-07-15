import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward } from 'react-icons/fi';
import { certificatesData } from '../data/certificatesData';

const Certificates = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const handleCertificateClick = (pdfUrl) => {
    window.open(pdfUrl, '_blank');
  };
  
  return (
    <section id="certificates" className="py-32 px-6 relative">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Certificates</span>
          </h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full" />
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Professional certifications and achievements
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificatesData.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleCertificateClick(cert.pdfUrl)}
              className="glass-card p-6 cursor-pointer group"
            >
              <div className="relative">
                <img 
                  src={cert.image} 
                  alt={cert.name}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <FiAward className="text-4xl text-accent" />
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-2">
                {cert.name}
              </h3>
              <p className="text-accent text-sm mb-1">{cert.issuer}</p>
              <p className="text-gray-400 text-xs">{cert.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;