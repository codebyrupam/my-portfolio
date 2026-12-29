import React from 'react';
import {
  ShieldCheck,
  Server,
  Database,
  Mail,
  UploadCloud,
  CreditCard,
  Zap,
  Layers,
  FileCode2,
  Container,
  Cpu
} from 'lucide-react';
import { practiceModules } from '../data/portfolioData';

const iconMap = {
  ShieldCheck,
  Server,
  Database,
  Mail,
  UploadCloud,
  CreditCard,
  Zap,
  Layers,
  FileCode2,
  Container,
  Cpu
};

export default function CurrentlyPracticing() {
  return (
    <section id="practice" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">
            Hands-On Exploration
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Additional Development Practice
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2.5 leading-relaxed">
            Focused backend, full-stack, and infrastructure practice modules built in my local development workspace while learning new concepts. These are standalone learning exercises, not deployed production applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {practiceModules.map((item) => {
            const Icon = iconMap[item.icon] || Server;
            return (
              <div
                key={item.title}
                className="surface-card surface-card-hover rounded-xl p-5 flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-slate-800/90 text-sky-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wide px-2 py-0.5 rounded bg-slate-800/80 text-slate-400 border border-slate-700/70">
                      Practice Module
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed mt-2">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono break-words">
                    Folders: {item.modules.join(', ')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
