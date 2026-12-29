import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060A13] border-t border-slate-800/80 py-12 text-slate-400 text-xs sm:text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-800/80">
          <div className="lg:col-span-5 space-y-3 min-w-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0E1525] border border-slate-700/80 flex items-center justify-center shrink-0">
                <span className="font-mono font-semibold text-sky-400 text-[11px]">RG</span>
              </div>
              <span className="text-base font-semibold text-white">{personalInfo.name}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Entry-level MERN Stack Web Developer based in {personalInfo.location}.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-300">Sections</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="#about" className="hover:text-sky-300 transition-colors">About</a>
              <a href="#skills" className="hover:text-sky-300 transition-colors">Skills</a>
              <a href="#projects" className="hover:text-sky-300 transition-colors">Projects</a>
              <a href="#experience" className="hover:text-sky-300 transition-colors">Experience</a>
              <a href="#education" className="hover:text-sky-300 transition-colors">Education</a>
              <a href="#practice" className="hover:text-sky-300 transition-colors">Practice</a>
              <a href="#contact" className="hover:text-sky-300 transition-colors">Contact</a>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-3">Connect</p>
              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile (opens in new tab)"
                  className="p-2.5 rounded-lg bg-[#0E1525] border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile (opens in new tab)"
                  className="p-2.5 rounded-lg bg-[#0E1525] border border-slate-800 text-slate-300 hover:text-sky-300 hover:border-slate-700 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send email"
                  className="p-2.5 rounded-lg bg-[#0E1525] border border-slate-800 text-slate-300 hover:text-sky-300 hover:border-slate-700 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="self-start inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0E1525] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-sky-400" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} {personalInfo.name}</span>
          <a
            href={personalInfo.portfolioRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-300 transition-colors"
          >
            Source on GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
