import React from 'react';

export default function Hero() {
  return (
    <section id="about" className="max-w-4xl mx-auto pt-20 pb-16 text-center px-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-6">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        Available for Remote / Hybrid Roles
      </div>
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
        Hi, I'm <span className="text-sky-400">Ramesh Arumugam</span>
      </h1>
      <h2 className="text-2xl md:text-3xl font-bold text-slate-400 mb-6">
        Full Stack Engineer
      </h2>
      <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
        I specialize in crafting high-performance Python backends (Django, Flask) and dynamic React frontends. 
        My passion lies in bridging data-driven AI systems with highly scalable, reliable web architectures.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <a href="#contact" className="px-6 py-3 bg-sky-500 text-slate-950 font-semibold rounded-md hover:bg-sky-400 transition-colors text-sm">
          Get in Touch
        </a>
        <a href="#experience" className="px-6 py-3 bg-slate-800 text-slate-200 font-semibold rounded-md hover:bg-slate-700 transition-colors text-sm border border-slate-700">
          View My Work
        </a>
      </div>
    </section>
  );
}