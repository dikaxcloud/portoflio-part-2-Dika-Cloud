import React, { useEffect } from 'react';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Projects from '../sections/Projects';
import Certificates from '../sections/Certificates';
import Contact from '../sections/Contact';
import Chatbot from '../sections/Chatbot';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const Home = () => {
  useEffect(() => {
    document.title = "Andhika Pratama Putra - Futuristic Portfolio";
  }, []);
  
  return (
    <>
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Certificates />
      <Contact />
      <Chatbot />
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default Home;