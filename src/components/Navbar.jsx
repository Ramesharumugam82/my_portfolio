import React, { useState, useEffect } from 'react';

const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('about');
  const [isOpen, setIsOpen] = useState(false);

  // Intersection Observer to track which section is currently on screen
  useEffect(() => {
    const observers = [];
    
    const callback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const options = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // Triggers when section occupies the sweet spot of the viewport
      threshold: 0
    };

    const observer = new IntersectionObserver(callback, options);

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-950/75 border-b border-slate-900 px-6 py-4 transition-all duration-300">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        
        {/* Brand Logo with micro-interaction */}
        <a href="#about" className="text-xl font-black tracking-wider text-white group">
          RAMESH<span className="text-sky-400 group-hover:text-sky-300 transition-colors duration-200">.ENG</span>
        </a>

        {/* Desktop Route / Navigation System */}
        <div className="hidden md:flex items-center gap-1 bg-slate-900/40 p-1 rounded-full border border-slate-800/60">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20 scale-105'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none z-50"
          aria-label="Toggle Menu"
        >
          <span className={`block w-6 h-0.5 bg-slate-300 transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-slate-300 transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-slate-300 transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Drawer Menu Layout */}
      <div className={`fixed inset-0 bg-slate-950/98 z-40 flex flex-col justify-center items-center gap-8 md:hidden transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setIsOpen(false)}
            className={`text-xl uppercase tracking-widest font-bold ${
              activeSection === link.id ? 'text-sky-400' : 'text-slate-400'
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}