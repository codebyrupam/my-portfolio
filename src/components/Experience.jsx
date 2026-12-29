import React from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 bg-[#0A101E]/60 border-y border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">Experience</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Internship experience
          </h2>
        </div>

        <div className="max-w-4xl space-y-5">
          {experienceData.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className="surface-card rounded-xl p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-slate-800/90">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 mb-2">
                    <Briefcase className="w-3.5 h-3.5 shrink-0" />
                    <span>{exp.type}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-slate-300 mt-1">
                    {exp.company}
                  </p>
                </div>
              </div>

              <ul className="py-5 space-y-3">
                {exp.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
