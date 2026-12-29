import React from 'react';
import { GraduationCap, Briefcase, MapPin, Languages } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">About</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Focused on practical full-stack web development
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed min-w-0">
            {personalInfo.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Languages className="w-4 h-4 text-sky-400" />
                <span>Languages:</span>
              </span>
              {personalInfo.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-2.5 py-1 rounded-md bg-[#0E1525] border border-slate-800 text-xs font-medium text-slate-200"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Concise Factual Cards */}
          <div className="lg:col-span-5 space-y-3.5 min-w-0">
            <div className="surface-card rounded-xl p-5 flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-slate-400">Education</p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Diploma in Computer Science & Technology
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Abacus Institute of Engineering and Management · 2026 · 85% · Completed
                </p>
              </div>
            </div>

            <div className="surface-card rounded-xl p-5 flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-slate-400">Internship</p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Web Development Intern · NexCent Ecommerce
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Responsive e-commerce page layouts, HTML/CSS/JS frontend UI, and Git/GitHub.
                </p>
              </div>
            </div>

            <div className="surface-card rounded-xl p-5 flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-slate-400">Location</p>
                <p className="text-sm font-semibold text-white mt-0.5">{personalInfo.location}</p>
                <p className="text-xs text-slate-400 mt-1">
                  Seeking an entry-level MERN Stack Web Developer position.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
