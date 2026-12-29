import React, { useState, useEffect } from 'react';
import {
  Github,
  ExternalLink,
  CheckCircle2,
  X,
  Layers,
  AlertCircle
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const filterCategories = ['All', 'Full Stack', 'Frontend', 'Java', 'Python'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  const featuredProject =
    filter === 'All' || filter === 'Full Stack'
      ? filteredProjects.find((p) => p.featured)
      : null;

  const secondaryProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">Projects</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Selected projects
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2.5 leading-relaxed">
              Verified repositories across full-stack MERN, React frontend, Java data structures, and Python API development.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Project Categories"
          >
            {filterCategories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    active
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'bg-[#0E1525] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Featured Project Spotlight: Debi Paints */}
        {featuredProject && (
          <article className="surface-card rounded-2xl overflow-hidden border border-sky-500/30 mb-8 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Screenshot Side */}
              <div className="lg:col-span-6 bg-[#0A101E] border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col">
                <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600 shrink-0" />
                    <span className="ml-2 truncate">mern-paint-shop.vercel.app</span>
                  </div>
                  <span className="text-sky-400 shrink-0">Featured</span>
                </div>
                {featuredProject.image && (
                  <a
                    href={featuredProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center flex-grow bg-[#0A101E] p-3 sm:p-4 lg:p-5 group"
                    aria-label={`Open live demo for ${featuredProject.title}`}
                  >
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.imageAlt || `${featuredProject.title} screenshot`}
                      className="w-full h-auto rounded-lg border border-slate-800/80 shadow-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                      loading="eager"
                    />
                  </a>
                )}
              </div>

              {/* Details Side */}
              <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between min-w-0">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300 text-[11px] font-mono font-medium">
                      Primary Project
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] font-mono">
                      {featuredProject.projectType}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {featuredProject.title}
                  </h3>
                  <p className="text-sm font-medium text-sky-400 mt-1">
                    {featuredProject.subtitle}
                  </p>

                  <p className="text-sm text-slate-300 leading-relaxed mt-3">
                    {featuredProject.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {featuredProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {featuredProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs font-medium text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800/90 flex flex-wrap items-center gap-2.5">
                  <a
                    href={featuredProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-100 border border-slate-700 text-xs font-medium transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveProject(featuredProject)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-transparent hover:bg-slate-800/70 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5 text-sky-400" />
                    <span>Details & APIs</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="surface-card surface-card-hover rounded-xl p-5 sm:p-6 flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded bg-slate-800/90 text-slate-300 border border-slate-700/70 text-[11px] font-mono">
                    {project.projectType}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-sky-400 mt-0.5">
                  {project.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-3">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {project.highlights.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400/90 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-100 border border-slate-700 text-xs font-medium transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-xs font-medium transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="text-xs font-medium text-sky-400 hover:text-sky-300 py-1 px-1.5 rounded transition-colors"
                >
                  Details &rarr;
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#0E1525] border border-slate-700/80 rounded-2xl shadow-2xl text-slate-200 max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-slate-800 flex items-start justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono text-sky-400 uppercase tracking-wide">
                    {activeProject.projectType}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-white break-words"
                >
                  {activeProject.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{activeProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project modal"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-sm">
              {activeProject.image && (
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                  <img
                    src={activeProject.image}
                    alt={activeProject.imageAlt || `${activeProject.title} screenshot`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
                {activeProject.summary}
              </p>

              {activeProject.deploymentNote && (
                <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-200 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{activeProject.deploymentNote}</span>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {activeProject.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeProject.architecture && (
                <div className="p-4 rounded-xl bg-[#0A101E] border border-slate-800 space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400">
                    Technical Overview
                  </h4>
                  <div className="space-y-2">
                    {activeProject.architecture.layers.map((layer) => (
                      <div key={layer.label} className="text-xs">
                        <span className="font-semibold text-white">{layer.label}: </span>
                        <span className="text-slate-300">{layer.value}</span>
                      </div>
                    ))}
                  </div>
                  {activeProject.architecture.endpoints && (
                    <div className="pt-3 border-t border-slate-800">
                      <p className="text-xs font-semibold text-white mb-2">
                        {activeProject.id === 'technova-store' ? 'Application Routes' : 'API Endpoints'}
                      </p>
                      <ul className="space-y-1.5 font-mono text-[11px] text-sky-300 bg-slate-950 p-3 rounded-lg border border-slate-800 overflow-x-auto">
                        {activeProject.architecture.endpoints.map((ep, i) => (
                          <li key={i} className="break-words">{ep}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 sm:p-5 border-t border-slate-800 flex flex-wrap items-center justify-end gap-2.5 shrink-0 bg-[#0A101E]">
              {activeProject.demoUrl && (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-100 border border-slate-700 text-xs font-medium transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View on GitHub</span>
              </a>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-4 py-2 rounded-lg bg-transparent hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 text-xs font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
