import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import LoadingScreen from './components/LoadingScreen';
import { initEmailJS } from './utils/emailjs';
import './styles/globals.css';

function App() {
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Inisialisasi EmailJS saat app start
    initEmailJS();
    
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <>
      {loading && <LoadingScreen />}
      <Home />
    </>
  );
}

export default App;