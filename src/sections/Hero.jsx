import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import Marquee from 'react-fast-marquee';
import { Background3D } from '../components/3D/Background3D';

const Hero = () => {
  const typedRef = useRef(null);
  
  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        'Junior Fullstack Developer',
        'Junior Network Engineer',
        'Junior Cloud Engineer',
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });
    
    return () => typed.destroy();
  }, []);
  
  const technologies = [
    'REACT JS', 'THREE JS', 'NODE JS', 'JUNIOR FULLSTACK WEB DEVELOPER', 
    'GEMINI AI', 'MYSQL','Laravel', 'TAILWIND', 'JUNIOR CLOUD ENGINEER (DOCKER, GOOGLE CLOUD)', "JUNIOR NETWORK ENGINEER (MIKROTIK,CISCO)", 'DEEPSEEK AI',
  ];
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Background3D />
      
      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-transparent to-primary/50 pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <span className="glass px-6 py-2 rounded-full text-accent text-sm font-mono neon-text">
              ✨ Welcome to the Future ✨
            </span>
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="gradient-text">Andhika Pratama Putra</span>
          </h1>
          
          <div className="text-2xl md:text-4xl mb-8 h-20">
            <span className="text-gray-300">I'm a </span>
            <span ref={typedRef} className="gradient-text font-bold" />
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-300 text-lg max-w-2xl mx-auto mb-12"
          >
            Crafting digital experiences with cutting-edge technology and creative innovation.
            Specializing in AI, 3D visualization, and modern web solutions.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-6 justify-center flex-wrap"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass px-8 py-3 rounded-full text-accent font-semibold neon-border hover:bg-accent/10 transition-all inline-block"
            >
              Explore My Work
            </motion.a>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="gradient-bg px-8 py-3 rounded-full text-white font-semibold shadow-lg hover:shadow-accent/50 transition-all inline-block"
            >
              Let's Connect
            </motion.a>
          </motion.div>
        </motion.div>
        
        {/* Running Text Marquee */}
        <div className="absolute bottom-10 left-0 right-0">
          <div className="glass py-4">
            <Marquee
              speed={50}
              gradient={false}
              pauseOnHover={true}
            >
              {technologies.map((tech, index) => (
                <div key={index} className="mx-8 flex items-center gap-4">
                  <span className="text-accent text-xl font-bold neon-text">✦</span>
                  <span className="text-white text-lg font-mono">{tech}</span>
                  <span className="text-accent text-xl neon-text">✦</span>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;