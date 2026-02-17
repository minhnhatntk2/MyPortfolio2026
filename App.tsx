
import React, { useState, useEffect } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import Toolkit from './components/Toolkit.tsx';
import Proof from './components/Proof.tsx';
import EducationSection from './components/EducationSection.tsx';
import Chatbot from './components/Chatbot.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Initial theme check
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme ? savedTheme === 'dark' : prefersDark;
    setIsDark(initialTheme);
    
    if (initialTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const handleScroll = () => {
      const sections = ['home', 'toolkit', 'experience', 'education'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="min-h-screen selection:bg-cyan-500/30 selection:text-cyan-200 transition-colors duration-300">
      <Header activeSection={activeSection} isDark={isDark} toggleTheme={toggleTheme} />
      
      <main>
        <section id="home" className="pt-20">
          <Hero />
        </section>

        <section id="toolkit" className="py-24 px-6 md:px-12 lg:px-24">
          <Toolkit />
        </section>

        <section id="experience" className="py-24 px-6 md:px-12 lg:px-24 bg-black/5 dark:bg-white/5 transition-colors">
          <Proof />
        </section>

        <section id="education" className="py-24 px-6 md:px-12 lg:px-24">
          <EducationSection />
        </section>
      </main>

      <Chatbot />
      <Footer />
    </div>
  );
};

export default App;
