import React from 'react';
import { GraduationCap, Languages } from 'lucide-react';
import { educationData, personalInfo } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 bg-[#0A101E]/60 border-y border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">Education</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Academic background
          </h2>
        </div>

        <div className="max-w-4xl space-y-4">
          {educationData.map((edu) => (
            <article
              key={edu.degree}
              className={`surface-card rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                edu.primary ? 'border-sky-500/30' : ''
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className={`p-2.5 rounded-lg shrink-0 ${edu.primary ? 'bg-sky-500/15 text-sky-400' : 'bg-slate-800/90 text-slate-400'}`}>
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    {edu.institution}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-slate-300">{edu.year}</span>
                    <span className="text-slate-600">&bull;</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      {edu.status}
                    </span>
                  </div>
                </div>
              </div>

              {edu.score && (
                <div className="sm:text-right pl-12 sm:pl-0 shrink-0">
                  <span className="inline-flex flex-col sm:items-end px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-lg font-bold text-sky-400 leading-none">{edu.score}</span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mt-1">Score</span>
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Languages */}
        <div className="max-w-4xl mt-6 surface-card rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Languages className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="text-sm font-semibold text-white">Languages</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {personalInfo.languages.map((lang) => (
              <span
                key={lang}
                className="px-3 py-1.5 rounded-md bg-slate-900 border border-slate-800 text-xs font-medium text-slate-200"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
