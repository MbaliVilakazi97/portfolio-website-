
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Footer from './components/Footer';
import Section from './components/Section';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="flex flex-col min-h-screen">
      <Header activeSection={activeSection} />
      <main>
        <Section 
          id="home" 
          setActiveSection={setActiveSection} 
          threshold={0.5} 
          className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
        >
          <Hero />
        </Section>
        <Section id="about" setActiveSection={setActiveSection} threshold={0.5}>
          <About />
        </Section>
        <Section id="experience" setActiveSection={setActiveSection} threshold={0.3}>
          <Experience />
        </Section>
        <Section id="projects" setActiveSection={setActiveSection} threshold={0.2}>
          <Projects />
        </Section>
        <Section id="skills" setActiveSection={setActiveSection} threshold={0.4}>
          <Skills />
        </Section>
        <Section id="certifications" setActiveSection={setActiveSection} threshold={0.5}>
          <Certifications />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
