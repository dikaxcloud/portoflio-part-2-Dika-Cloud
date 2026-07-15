import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiLoader, FiUsers, FiUser } from 'react-icons/fi';
import { projectsData } from '../data/projectsData';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [loadingImages, setLoadingImages] = useState({});
  
  const handleImageLoad = (id) => {
    setLoadingImages(prev => ({ ...prev, [id]: false }));
  };
  
  const handleImageLoadStart = (id) => {
    setLoadingImages(prev => ({ ...prev, [id]: true }));
  };
  
  // Filter projects based on category
  const filteredProjects = projectsData.filter(project => {
    if (activeCategory === 'all') return true;
    return project.category === activeCategory;
  });
  
  const categories = [
    { id: 'all', name: 'All Projects', icon: '🎯' },
    { id: 'personal', name: 'Personal Projects', icon: '👤' },
    { id: 'team', name: 'Team Projects', icon: '👥' },
  ];
  
  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full" />
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Here are some of my recent works that showcase my skills and creativity
          </p>
        </motion.div>
        
        {/* Category Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12 flex-wrap"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-semibold transition-all flex items-center gap-2 ${
                activeCategory === category.id
                  ? 'gradient-bg text-white shadow-lg shadow-accent/50'
                  : 'glass text-gray-300 hover:text-accent'
              }`}
            >
              <span>{category.icon}</span>
              {category.name}
            </motion.button>
          ))}
        </motion.div>
        
        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              <div className="relative overflow-hidden h-48 bg-gray-800">
                {loadingImages[project.id] !== false && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FiLoader className="text-accent text-3xl animate-spin" />
                  </div>
                )}
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  onLoadStart={() => handleImageLoadStart(project.id)}
                  onLoad={() => handleImageLoad(project.id)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Category Badge */}
                <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                  project.category === 'personal' 
                    ? 'bg-blue-500/80 text-white' 
                    : 'bg-purple-500/80 text-white'
                }`}>
                  {project.category === 'personal' ? <FiUser size={10} /> : <FiUsers size={10} />}
                  {project.category === 'personal' ? 'Personal' : 'Team'}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.name}
                </h3>
                <p className="text-gray-300 text-sm mb-4">
                  {project.description}
                </p>
                
                {/* Team Member Info (for team projects) */}
                {project.teamMembers && project.category === 'team' && (
                  <div className="mb-3 p-2 glass rounded-lg">
                    <p className="text-accent text-xs font-semibold mb-1 flex items-center gap-1">
                      <FiUsers size={12} /> Team Members:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.teamMembers.map((member, idx) => (
                        <span key={idx} className="text-xs text-gray-300">
                          {member}{idx < project.teamMembers.length - 1 ? ',' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 glass rounded-full text-accent">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <motion.a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 text-gray-300 hover:text-accent transition"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FiGithub /> Code
                  </motion.a>
                  <motion.a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 text-gray-300 hover:text-accent transition"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FiExternalLink /> Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-400">No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;