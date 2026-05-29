import React from 'react';

const projectData = [
  {
    title: "Enterprise ECO Automation Engine",
    context: "Capgemini / Supply Chain Infrastructure",
    description: "Streamlined and automated the end-to-end Engineering Change Order (ECO) lifecycle—including routing, tracking, and validation mechanisms.",
    metrics: "Slashed ECO processing duration by 40% and wiped out manual data discrepancies.",
    tech: ["Python", "VBA", "Oracle Fusion Cloud", "Oracle EBS", "SQL"],
    type: "Automation System"
  },
  {
    title: "Full-Stack Predictive E-Commerce Platform",
    context: "Capgemini / Full-Stack Initiative",
    description: "Architected a responsive full-stack online application featuring secure, modern user authentication workflows and scalable payment gateway integrations.",
    metrics: "Delivered an optimized product layer that boosted overall customer interface stability.",
    tech: ["Django", "React", "Vite", "PostgreSQL"],
    type: "Web Application"
  },
  {
    title: "Flask Business Process Workflow Engine",
    context: "Flextronics / GBS Engineering",
    description: "Engineered high-availability internal Flask platforms designed to automate highly repetitive, manual corporate tasks.",
    metrics: "Mitigated manual effort by 30% while securing a 20% contraction in system downtime.",
    tech: ["Python", "Flask", "MSSQL", "PYODBC"],
    type: "Internal Tooling"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto py-20 px-6">
      {/* Section Header Layout */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white tracking-tight">Featured Engineering Projects</h2>
        <p className="text-slate-400 text-sm mt-1">
          Production systems, automated pipelines, and full-stack architectures built for real-world impact.
        </p>
        <div className="h-[1px] bg-gradient-to-r from-sky-500/50 to-transparent mt-4 w-1/3" />
      </div>

      {/* Grid Layout System */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {projectData.map((project, index) => (
          <div 
            key={index} 
            className="flex flex-col justify-between bg-slate-900/60 border border-slate-800/80 p-6 rounded-xl hover:border-slate-700 hover:bg-slate-900 transition-all duration-300 shadow-xl group"
          >
            {/* Upper Content Group */}
            <div>
              {/* Context Header Layout */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono tracking-widest uppercase text-sky-400 bg-sky-400/5 px-2 py-0.5 rounded border border-sky-500/10">
                  {project.type}
                </span>
                <span className="text-xs text-slate-500 font-medium">{project.context}</span>
              </div>

              {/* Project Title */}
              <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors duration-200">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                {project.description}
              </p>

              {/* High-Impact Metric Box Layout */}
              <div className="mt-4 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-lg text-xs text-emerald-400/90 leading-normal font-medium">
                <strong className="text-emerald-400 uppercase tracking-wide font-bold mr-1">Impact:</strong> 
                {project.metrics}
              </div>
            </div>

            {/* Bottom Content Group (Badge Layout) */}
            <div className="mt-6 pt-4 border-t border-slate-800/60">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((badge, idx) => (
                  <span 
                    key={idx} 
                    className="bg-slate-950 text-slate-400 text-[11px] px-2.5 py-1 rounded-md border border-slate-800/80 font-mono"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}