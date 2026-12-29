import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  MapPin,
  Mail,
  Check,
  Copy,
  Github,
  Linkedin,
  ExternalLink
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored silently
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-subtle-lines border-b border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-xs font-medium text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span>{personalInfo.status}</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.12]">
                {personalInfo.name}
              </h1>
              <p className="text-lg sm:text-2xl font-medium text-sky-400 leading-snug">
                MERN Stack Web Developer <span className="text-slate-600 mx-1">|</span>{' '}
                <span className="whitespace-nowrap">Entry-Level</span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              {personalInfo.summary}
            </p>

            {/* Contact Meta Row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{personalInfo.location}</span>
              </span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{personalInfo.email}</span>
              </a>
            </div>

            {/* CTAs */}
            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0E1525] hover:bg-slate-800 text-slate-100 font-medium text-sm border border-slate-700 transition-colors"
              >
                <Download className="w-4 h-4 text-sky-400" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-transparent hover:bg-slate-800/60 text-slate-300 hover:text-white font-medium text-sm border border-slate-800 transition-colors"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Socials */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github.com/codebyrupam</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Developer Summary Card */}
          <div className="lg:col-span-5 min-w-0">
            <div className="surface-card rounded-xl overflow-hidden shadow-xl">
              <div className="px-4 py-2.5 bg-[#0A101E] border-b border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600 shrink-0" />
                  <span className="ml-2 text-xs font-mono text-slate-400 truncate">developer-profile.js</span>
                </div>
                <span className="text-[11px] font-mono text-sky-400 shrink-0">MERN</span>
              </div>

              <div className="p-4 sm:p-5 overflow-x-auto">
                <pre className="text-xs leading-relaxed font-mono text-slate-300 whitespace-pre">
                  <code>
<span className="text-sky-400">const</span> developer = {'{\n'}
{'  '}<span className="text-slate-400">name</span>: <span className="text-emerald-300">"{personalInfo.name}"</span>,{'\n'}
{'  '}<span className="text-slate-400">role</span>: <span className="text-emerald-300">"MERN Stack Developer"</span>,{'\n'}
{'  '}<span className="text-slate-400">level</span>: <span className="text-emerald-300">"Entry-Level"</span>,{'\n'}
{'  '}<span className="text-slate-400">education</span>: <span className="text-emerald-300">"Diploma CST, 2026 (85%)"</span>,{'\n'}
{'  '}<span className="text-slate-400">internship</span>: <span className="text-emerald-300">"NexCent Ecommerce"</span>,{'\n'}
{'  '}<span className="text-slate-400">featured</span>: <span className="text-amber-300">"Debi Paints (MERN)"</span>,{'\n'}
{'  '}<span className="text-slate-400">stack</span>: [<span className="text-sky-300">"React"</span>, <span className="text-sky-300">"Node"</span>, <span className="text-sky-300">"Express"</span>, <span className="text-sky-300">"MongoDB"</span>]{'\n'}
{'};'}
                  </code>
                </pre>
              </div>

              <div className="px-4 py-3 bg-[#0A101E] border-t border-slate-800 flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-slate-400 truncate">
                  {personalInfo.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copy Email Address"
                  aria-label={copiedEmail ? 'Email copied to clipboard' : 'Copy email address'}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/80 text-[11px] font-medium transition-colors shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-sky-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Factual Snapshot Row */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              {personalInfo.highlights.map((item) => (
                <div
                  key={item.label}
                  className="surface-card rounded-lg px-3.5 py-3 min-w-0"
                >
                  <p className="text-[11px] text-slate-400 truncate">{item.label}</p>
                  <p className="text-sm font-semibold text-slate-100 mt-0.5 truncate">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
