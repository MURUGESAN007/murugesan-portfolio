import React, { useState, useEffect } from 'react';
import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi';
import { PERSONAL, NAV_LINKS } from '../data/portfolioData';

const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      window.scrollTo({ top: elementRect - bodyRect - offset, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-display font-extrabold text-white mb-3">
              Murugesan<span className="text-emerald-500">.</span>S
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              Java Full Stack Developer specializing in Spring Boot microservices, REST APIs, and scalable backend architectures.
            </p>
            <div className="flex gap-3">
              <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all">
                <FiGithub className="w-4 h-4" />
              </a>
              <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all">
                <FiLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-slate-500 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link)}
                    className="text-slate-400 hover:text-emerald-400 text-sm font-medium transition-colors cursor-pointer"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-slate-500 mb-5">Contact</h4>
            <div className="space-y-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-600 mb-0.5">Email</p>
                <a href={`mailto:${PERSONAL.email}`} className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                  {PERSONAL.email}
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-600 mb-0.5">Phone</p>
                <a href={`tel:${PERSONAL.phone}`} className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                  {PERSONAL.phone}
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-600 mb-0.5">Location</p>
                <p className="text-sm text-slate-400">{PERSONAL.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider + Bottom Bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-slate-600 text-center md:text-left">
            © {new Date().getFullYear()} Murugesan S · Java Full Stack Developer · Chennai, Tamil Nadu, India
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <p className="font-mono text-xs text-slate-600">Available for Java Developer Roles</p>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 cursor-pointer transition-all"
          aria-label="Back to top"
        >
          <FiArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
