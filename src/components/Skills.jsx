import React from 'react';

const skillCategories = [
  {
    title: "Backend & Systems",
    skills: ["Python", "Django", "Flask", "RESTful APIs", "OOP", "C", "C++"]
  },
  {
    title: "Frontend UI",
    skills: ["React", "Vite", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"]
  },
  {
    title: "Databases & Storage",
    skills: ["PostgreSQL", "MSSQL", "MySQL", "Oracle", "SQL Architecture"]
  },
  {
    title: "Automation & Workflows",
    skills: ["Apache Airflow", "VBA Macros", "Power Automate", "Pandas", "NumPy"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto py-16 px-6">
      <h2 className="text-2xl font-bold text-white mb-8 border-b border-slate-800 pb-2">Technical Toolbox</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category, index) => (
          <div key={index} className="bg-slate-900 border border-slate-800/60 p-5 rounded-lg hover:border-slate-700 transition-colors">
            <h3 className="text-sky-400 font-semibold text-sm tracking-wider uppercase mb-4">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, idx) => (
                <span key={idx} className="bg-slate-950 text-slate-300 border border-slate-800 text-xs px-2.5 py-1 rounded">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}