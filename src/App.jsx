import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects'; // Import the new layout layer
import Experience from './components/Experience';

export default function App() {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen selection:bg-sky-500 selection:text-slate-950">
      <Navbar />
      <main className="pb-24">
        <Hero />
        <Skills />
        <Projects /> {/* Rendered inside the main wrapper stream */}
        <Experience />
      </main>
    </div>
  );
}