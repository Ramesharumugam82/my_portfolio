import React from 'react';

const jobs = [
  {
    role: "Full Stack Engineer",
    company: "Charlee.ai",
    period: "Feb 2025 - Present",
    tech: ["Python", "Django", "React", "Vite", "PostgreSQL"],
    bullets: [
      "Designing and engineering scalable full-stack features, translating complex predictive analytics into responsive user dashboards.",
      "Optimizing database schemas and query structures in PostgreSQL to guarantee rapid real-time data retrieval."
    ]
  },
  {
    role: "Senior Associate",
    company: "Capgemini",
    period: "Dec 2021 - Aug 2023",
    tech: ["Python", "VBA", "Oracle Cloud", "SQL", "Django", "React"],
    bullets: [
      "Automated the end-to-end Engineering Change Order (ECO) lifecycle across Oracle Cloud and EBS, slashing processing time by 40%[cite: 17, 20, 25].",
      "Designed and deployed a highly responsive React and Django full-stack e-commerce platform[cite: 29, 31, 32]."
    ]
  },
  {
    role: "Technician - GBS Engineering",
    company: "Flextronics",
    period: "Sep 2018 - Dec 2021",
    tech: ["Python", "Flask", "MSSQL", "PYODBC", "VBA Architecture"],
    bullets: [
      "Engineered business-facing Flask configurations, mitigating manual processing overhead by 30% [cite: 38, 42] and scaling down system downtime by 20%[cite: 45].",
      "Programmed complex cross-application VBA frameworks to compress operational execution cycle times by 30%[cite: 47, 50, 52]."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-4xl mx-auto py-16 px-6">
      <h2 className="text-2xl font-bold text-white mb-10 border-b border-slate-800 pb-2">Engineering Journey</h2>
      <div className="relative border-l border-slate-800 ml-4 pl-6 space-y-12">
        {jobs.map((job, index) => (
          <div key={index} className="relative group">
            {/* Timeline node */}
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-sky-400 group-hover:bg-sky-400 transition-colors" />
            
            <div className="flex flex-wrap justify-between items-baseline mb-2">
              <h3 className="text-xl font-bold text-white">
                {job.role} <span className="text-sky-400 font-medium">@ {job.company}</span>
              </h3>
              <span className="text-xs font-mono text-slate-400">{job.period}</span>
            </div>
            
            <div className="flex flex-wrap gap-1.5 mb-4">
              {job.tech.map((t, idx) => (
                <span key={idx} className="bg-slate-900/50 text-sky-400/90 text-[10px] px-2 py-0.5 rounded font-mono border border-sky-500/10">
                  {t}
                </span>
              ))}
            </div>

            <ul className="list-disc pl-4 space-y-2 text-sm text-slate-300 leading-relaxed">
              {job.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}