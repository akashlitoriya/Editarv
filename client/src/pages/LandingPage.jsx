import React, { useEffect } from 'react';
import Home from '@components/Home';
import Projects from '@components/Projects';
import Services from '@components/Services';
import Pricing from '@components/Pricing';
import About from '@components/About';
import Contact from '@components/Contact';

const LandingPage = () => {
  // Handle hash navigation on mount and hash changes
  useEffect(() => {
    const scrollToSection = () => {
      const hash = window.location.hash;
      if (hash) {
        const sectionId = hash.substring(1); // Remove the '#'
        const element = document.getElementById(sectionId);
        if (element) {
          // Small delay to ensure page is fully rendered
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      }
    };

    // Scroll to section on initial load
    scrollToSection();

    // Listen for hash changes
    window.addEventListener('hashchange', scrollToSection);

    return () => {
      window.removeEventListener('hashchange', scrollToSection);
    };
  }, []);

  return (
    <div className="scroll-container">
      {/* Home Section */}
      <section id="home" className="min-h-screen scroll-section">
        <Home />
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen scroll-section">
        <Projects />
      </section>

      {/* Services Section */}
      <section id="services" className="min-h-screen scroll-section">
        <Services />
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="min-h-screen scroll-section">
        <Pricing />
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen scroll-section">
        <About />
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen scroll-section">
        <Contact />
      </section>
    </div>
  );
};

export default LandingPage;
