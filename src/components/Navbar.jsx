import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Practice', href: '#practice' },
  { name: 'Contact', href: '#contact' }
];

const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'practice', 'contact'];

export default function Navbar({ onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection('contact');
        return;
      }

      const scrollPosition = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const el = document.getElementById(section);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#080D18]/95 backdrop-blur-md border-b border-slate-800/90 py-3'
            : 'bg-[#080D18]/60 backdrop-blur-sm border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Brand */}
            <a
              href="#hero"
              className="flex items-center gap-2.5 text-white min-w-0 rounded-lg focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:outline-none"
              aria-label="Rupam Ghosh Home"
            >
              <div className="w-9 h-9 rounded-lg bg-[#0E1525] border border-slate-700/80 flex items-center justify-center shrink-0">
                <span className="font-mono font-semibold text-sky-400 text-xs tracking-wide">RG</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-semibold tracking-tight text-slate-100 text-sm sm:text-[15px] leading-tight truncate">
                  {personalInfo.name}
                </span>
                <span className="text-[10px] font-mono text-slate-400 leading-tight truncate hidden xs:block sm:block">
                  MERN Developer
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-sky-300 bg-sky-500/10'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile (opens in new tab)"
                title="GitHub"
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/70 rounded-md transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile (opens in new tab)"
                title="LinkedIn"
                className="p-2 text-slate-400 hover:text-sky-300 hover:bg-slate-800/70 rounded-md transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenResume}
                className="sm:hidden inline-flex items-center gap-1 px-2.5 py-2 rounded-md bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CV</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                className="p-2 text-slate-200 hover:text-white rounded-md bg-slate-800/70 border border-slate-700/80 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden absolute top-full left-0 right-0 bg-[#0A101E] border-b border-slate-800 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto animate-fadeIn"
          >
            <div className="px-4 py-4 space-y-4">
              <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.slice(1);
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={closeMobileMenu}
                      className={`px-3.5 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-sky-500/10 text-sky-300 border border-sky-500/20'
                          : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
                      }`}
                    >
                      <span>{link.name}</span>
                      <span className="text-xs text-slate-500">&rarr;</span>
                    </a>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    onOpenResume();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>View / Download CV</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-200 hover:text-white"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-200 hover:text-sky-300"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/65 backdrop-blur-[2px]"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
}
