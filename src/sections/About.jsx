import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  SiReact, SiNodedotjs, SiPython, SiDocker, 
  SiPhp, SiThreedotjs, SiMysql, SiPostgresql 
} from 'react-icons/si';

const skills = [
  { name: 'React', icon: SiReact, color: '#61DAFB', level: 80 },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933', level: 70 },
  { name: 'Python', icon: SiPython, color: '#3776AB', level: 85 },
  { name: 'Junior Cloud Engineer', icon: SiDocker, color: '#FF6F00', level: 80 },
  { name: 'PHP', icon: SiPhp, color: '#06B6D4', level: 90},
  { name: 'Three.js', icon: SiThreedotjs, color: '#000000', level: 70 },
  { name: 'MySql', icon: SiMysql, color: '#47A248', level: 82 },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', level: 70 },
];

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full" />
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-4 gradient-text">
                Who Am I?
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                I'm a passionate Junior Fullstack Developer, Junior Cloud Engineer, And Junior Network Engineer with over 2 years of experience
                creating innovative digital solutions. I combine technical expertise with creative
                design to build applications that not only function perfectly but also provide
                exceptional user experiences.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                My journey in tech started with a curiosity about how things work, which evolved into
                a deep passion for creating meaningful digital experiences. I believe in continuous
                learning and staying at the forefront of technology.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-accent text-sm">Experience</p>
                  <p className="text-white font-bold">3 Years</p>
                </div>
                <div>
                  <p className="text-accent text-sm">Projects</p>
                  <p className="text-white font-bold">5 Completed</p>
                </div>
                <div>
                  <p className="text-accent text-sm">Clients</p>
                  <p className="text-white font-bold">5 Worldwide</p>
                </div>
                <div>
                  <p className="text-accent text-sm">Availability</p>
                  <p className="text-white font-bold">Open for Work</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">
                Technical Skills
              </h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <skill.icon className="text-2xl" style={{ color: skill.color }} />
                      <span className="text-white font-semibold">{skill.name}</span>
                      <span className="text-accent text-sm ml-auto">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full gradient-bg rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;