import React, { useState, useEffect, useRef } from 'react';
import './style.css'; // Import the global stylesheet

// Import components
import Header from './components/Header';
import Welcome from './components/Welcome';
import Specials from './components/Specials';
import Menu from './components/Menu';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('welcome');

  // Create refs for each section to be observed
  const sectionRefs = {
    welcome: useRef(null),
    specials: useRef(null),
    menu: useRef(null),
    about: useRef(null),
    contact: useRef(null),
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50% 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    Object.values(sectionRefs).forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      Object.values(sectionRefs).forEach(ref => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []); // Empty dependency array ensures this runs only once

  return (
    <>
      <Header activeSection={activeSection} />
      <main>
        <Welcome ref={sectionRefs.welcome} />
        <Specials ref={sectionRefs.specials} />
        <Menu ref={sectionRefs.menu} />
        <About ref={sectionRefs.about} />
        <Contact ref={sectionRefs.contact} />
      </main>
      <Footer />
    </>
  );
}

export default App;