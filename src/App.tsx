import React, { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { About } from './components/About';
import { Impact } from './components/Impact';
import { Expertise } from './components/Expertise';
import { Experience } from './components/Experience';
import { Research } from './components/Research';
import { Patent } from './components/Patent';
import { Awards } from './components/Awards';
import { Speaking } from './components/Speaking';
import { Mentoring } from './components/Mentoring';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function PortfolioContent() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const sectionIds = [
      'hero',
      'about',
      'expertise',
      'experience',
      'research',
      'patent',
      'speaking',
      'mentoring',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      {/* Sticky Top Navigation */}
      <Navbar activeSection={activeSection} />

      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Trust / Organization Strip */}
        <TrustStrip />

        {/* 3. Impact Statistics */}
        <Impact />

        {/* 4. About Section + Interactive Education Timeline */}
        <About />

        {/* 5. Expertise Section ("What I work on") */}
        <Expertise />

        {/* 6. Experience Vertical Timeline */}
        <Experience />

        {/* 7. Research & Publications */}
        <Research />

        {/* 8. Patent Section */}
        <Patent />

        {/* 9. Awards & Honors */}
        <Awards />

        {/* 10. Speaking & Community */}
        <Speaking />

        {/* 11. Career Coaching & Mentoring */}
        <Mentoring />

        {/* 12. Certifications */}
        <Certifications />

        {/* 13. Contact & Direct Connect */}
        <Contact />
      </main>

      {/* 14. Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}
