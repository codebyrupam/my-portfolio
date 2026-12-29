import React, { useState } from 'react';
import {
  Code,
  Server,
  Database,
  Wrench,
  Terminal,
  BookOpen
} from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

const iconByGroup = {
  frontend: Code,
  backend: Server,
  database: Database,
  tools: Wrench,
  other: Terminal,
  learning: BookOpen
};

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'projects', label: 'Used in Projects' },
    { id: 'learning', label: 'Currently Learning' }
  ];

  const visibleGroups = skillGroups.filter((group) => {
    if (activeFilter === 'projects') return !group.isLearning;
    if (activeFilter === 'learning') return Boolean(group.isLearning);
    return true;
  });

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 bg-[#0A101E]/60 border-y border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">Technical Skills</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Technologies & tools
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2.5 leading-relaxed">
              Skills are grouped honestly by technologies used in completed projects and coursework versus topics currently being practised.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 shrink-0"
            role="group"
            aria-label="Filter skills"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors ${
                    active
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'bg-[#0E1525] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleGroups.map((group) => {
            const Icon = iconByGroup[group.id] || Code;
            const isLearning = Boolean(group.isLearning);

            return (
              <div
                key={group.id}
                className={`surface-card rounded-xl p-5 sm:p-6 flex flex-col min-w-0 ${
                  isLearning ? 'border-slate-700/80 bg-[#0C1322] md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        isLearning
                          ? 'bg-amber-500/10 text-amber-300'
                          : 'bg-sky-500/10 text-sky-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-semibold text-white leading-snug break-words">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <span
                  className={`inline-flex self-start items-center px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wide mb-3 ${
                    isLearning
                      ? 'bg-amber-500/10 text-amber-300 border border-amber-500/25'
                      : 'bg-sky-500/10 text-sky-300 border border-sky-500/20'
                  }`}
                >
                  {group.status}
                </span>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {group.description}
                </p>

                <ul className="flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium border break-words ${
                        isLearning
                          ? 'bg-slate-900/90 text-slate-300 border-slate-700/80 border-dashed'
                          : 'bg-slate-900/90 text-slate-200 border-slate-800'
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
