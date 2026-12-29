import React, { useEffect } from 'react';
import { X, FileText, Download, ExternalLink, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#0E1525] border border-slate-700/80 rounded-2xl shadow-2xl text-slate-200 max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 id="resume-modal-title" className="text-lg sm:text-xl font-bold text-white">
                Curriculum Vitae
              </h3>
              <p className="text-xs text-slate-400 truncate">
                {personalInfo.name} · {personalInfo.shortRole}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          <div className="bg-[#0A101E] p-4 rounded-xl border border-slate-800 space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              CV Snapshot
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <span className="text-slate-400 block text-xs">Qualification</span>
                <span className="font-medium text-white">Diploma CST (2026, 85%, Completed)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs">Role Target</span>
                <span className="font-medium text-white">Entry-Level MERN Stack Developer</span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs">Internship</span>
                <span className="font-medium text-white">NexCent Ecommerce</span>
              </div>
              <div>
                <span className="text-slate-400 block text-xs">Location</span>
                <span className="font-medium text-white">{personalInfo.location}</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Updated resume PDF (<span className="font-mono text-slate-300">{personalInfo.resumeDownloadName}</span>) is ready to view in a new tab or download directly.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-[#0A101E] flex flex-col sm:flex-row gap-2.5 shrink-0">
          <a
            href={personalInfo.resumePath}
            download={personalInfo.resumeDownloadName}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs sm:text-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </a>
          <a
            href={personalInfo.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-100 border border-slate-700 text-xs sm:text-sm font-medium transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-sky-400" />
            <span>View PDF</span>
          </a>
          <a
            href={`mailto:${personalInfo.email}?subject=Entry-Level%20MERN%20Developer%20Opportunity`}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-transparent hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs sm:text-sm font-medium transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </div>
  );
}
