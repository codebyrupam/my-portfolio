import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  Check,
  Copy,
  ExternalLink,
  AlertCircle,
  Globe
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [copiedField, setCopiedField] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const copyText = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyDraft = () => {
    const text = `To: ${personalInfo.email}\nSubject: ${formData.subject || 'Entry-Level MERN Stack Developer Inquiry'}\n\nHi Rupam,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    copyText(text, 'draft');
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrorMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setErrorMessage('Please provide a valid email address (e.g., name@domain.com).');
      return;
    }

    if (!formData.message.trim()) {
      setErrorMessage('Please write a message before sending.');
      return;
    }

    const subject = encodeURIComponent(
      formData.subject.trim()
        ? `[Portfolio Contact] ${formData.subject.trim()}`
        : `Job Opportunity / Inquiry for ${personalInfo.name}`
    );
    const body = encodeURIComponent(
      `Hello Rupam,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-[#0A101E]/60 border-t border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">Contact</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Get in touch
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2.5 leading-relaxed">
            Available for entry-level MERN Stack Web Developer roles and interviews. Reach out via email, phone, or LinkedIn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-3.5 min-w-0">
            <div className="surface-card rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-xs sm:text-sm font-medium text-white hover:text-sky-300 transition-colors break-all block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(personalInfo.email, 'email')}
                aria-label={copiedField === 'email' ? 'Email copied' : 'Copy email address'}
                title="Copy email"
                className="p-2 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white shrink-0 transition-colors"
              >
                {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="surface-card rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Phone</p>
                  <a
                    href={personalInfo.phoneHref}
                    className="text-xs sm:text-sm font-medium text-white hover:text-sky-300 transition-colors block break-words"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(personalInfo.phone, 'phone')}
                aria-label={copiedField === 'phone' ? 'Phone copied' : 'Copy phone number'}
                title="Copy phone"
                className="p-2 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white shrink-0 transition-colors"
              >
                {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="surface-card rounded-xl p-4 sm:p-5 flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-mono uppercase text-slate-400">Location</p>
                <p className="text-xs sm:text-sm font-medium text-white">{personalInfo.location}</p>
              </div>
            </div>

            <div className="surface-card rounded-xl p-4 sm:p-5 space-y-3">
              <p className="text-[11px] font-mono uppercase text-slate-400">Links</p>
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2.5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="w-4 h-4" />
                    GitHub
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-medium text-slate-200 hover:text-sky-300 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-sky-400" />
                    LinkedIn
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </div>
              <a
                href={personalInfo.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-medium text-slate-300 hover:text-white transition-colors min-w-0"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="truncate">Live Portfolio</span>
                </span>
                <ExternalLink className="w-3 h-3 text-slate-500 shrink-0" />
              </a>
            </div>
          </div>

          {/* Direct Mailto Form */}
          <div className="lg:col-span-7 min-w-0">
            <div className="surface-card rounded-xl p-5 sm:p-7">
              <h3 className="text-lg font-semibold text-white">Send a message</h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 mb-5">
                Composes a pre-filled email in your default mail app. You can also copy the draft for webmail.
              </p>

              {errorMessage && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {formSubmitted && (
                <div
                  aria-live="polite"
                  className="mb-5 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-xs space-y-2.5"
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Email draft opened in your mail client.</span>
                  </div>
                  <p className="text-emerald-200/80">
                    No default email app configured? Copy your formatted message below and send it to{' '}
                    <span className="font-mono break-all text-white">{personalInfo.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-100 border border-emerald-500/30 text-xs font-medium transition-colors"
                  >
                    {copiedField === 'draft' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Message Draft</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(errorMessage && !formData.name.trim())}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#080D18] border border-slate-700/90 text-white placeholder-slate-500 text-sm focus:border-sky-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Email <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errorMessage && !formData.email.trim())}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#080D18] border border-slate-700/90 text-white placeholder-slate-500 text-sm focus:border-sky-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Entry-level MERN Stack Developer role"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#080D18] border border-slate-700/90 text-white placeholder-slate-500 text-sm focus:border-sky-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share role details or interview availability..."
                    aria-invalid={Boolean(errorMessage && !formData.message.trim())}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#080D18] border border-slate-700/90 text-white placeholder-slate-500 text-sm focus:border-sky-400 focus:outline-none transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Open Email Draft</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
