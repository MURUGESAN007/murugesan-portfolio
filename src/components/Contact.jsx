import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { PERSONAL } from '../data/portfolioData';

const CONTACT_LINKS = [
  {
    icon: FiMail,
    label: 'Email',
    value: PERSONAL.email,
    href: `mailto:${PERSONAL.email}`,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/8 dark:bg-emerald-500/5',
    border: 'border-emerald-500/20 dark:border-emerald-500/10',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: PERSONAL.phone,
    href: `tel:${PERSONAL.phone}`,
    color: 'text-blue-500',
    bg: 'bg-blue-500/8 dark:bg-blue-500/5',
    border: 'border-blue-500/20 dark:border-blue-500/10',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: PERSONAL.location,
    href: null,
    color: 'text-rose-500',
    bg: 'bg-rose-500/8 dark:bg-rose-500/5',
    border: 'border-rose-500/20 dark:border-rose-500/10',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'murugesan-s-java-dev',
    href: PERSONAL.linkedin,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/8 dark:bg-indigo-500/5',
    border: 'border-indigo-500/20 dark:border-indigo-500/10',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'MURUGESAN007',
    href: PERSONAL.github,
    color: 'text-slate-600 dark:text-slate-400',
    bg: 'bg-slate-200/50 dark:bg-slate-800/30',
    border: 'border-slate-300/50 dark:border-slate-800',
  },
];

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Replace these with your actual EmailJS credentials in .env.local:
      // VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
        formRef.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY' }
      );
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS Error:', err);
      setStatus('error');
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all text-sm font-medium`;

  return (
    <section id="contact" className="py-20 md:py-28 bg-white dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="font-mono text-emerald-600 dark:text-emerald-400 text-sm uppercase tracking-wider block mb-3 text-center">Get in Touch</span>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-4 text-center">
          Let's Build Together
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-center max-w-xl mx-auto mb-16 text-base">
          Open to full-stack Java developer roles, backend engineering challenges, and exciting collaborations. Reach out and let's connect.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left — Contact Info Links */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 mb-6">
              <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-xl mb-1">Murugesan S</h3>
              <p className="text-emerald-600 dark:text-emerald-400 font-mono text-sm font-semibold">Java Full Stack Developer</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-3 leading-relaxed">
                Currently actively seeking opportunities in Java backend, Spring Boot microservices, and full-stack developer roles. Available for immediate start.
              </p>
            </div>

            {CONTACT_LINKS.map((link, idx) => {
              const Icon = link.icon;
              const content = (
                <div key={idx} className={`flex items-center gap-4 p-4 rounded-xl border ${link.border} ${link.bg} shadow-sm hover:shadow transition-all duration-200 group`}>
                  <div className={`w-10 h-10 rounded-xl border ${link.border} bg-white dark:bg-slate-900 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-5 h-5 ${link.color}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-0.5">{link.label}</p>
                    <p className={`font-semibold text-sm ${link.color} truncate`}>{link.value}</p>
                  </div>
                  {link.href && <span className={`ml-auto ${link.color} opacity-50 group-hover:opacity-100 transition-opacity`}>↗</span>}
                </div>
              );

              return link.href ? (
                <a key={idx} href={link.href} target="_blank" rel="noopener noreferrer" className="block">
                  {content}
                </a>
              ) : (
                <div key={idx}>{content}</div>
              );
            })}
          </div>

          {/* Right — EmailJS Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass p-8 md:p-10 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm">
              <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-xl mb-6">Send a Message</h3>

              {status === 'success' && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 mb-6 font-semibold text-sm">
                  <FiCheckCircle className="w-5 h-5 shrink-0" />
                  Your message has been sent! I'll get back to you soon.
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 mb-6 font-semibold text-sm">
                  <FiAlertCircle className="w-5 h-5 shrink-0" />
                  Something went wrong. Please check your EmailJS configuration or try emailing directly.
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-slate-500 mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-slate-500 mb-2">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="recruiter@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-slate-500 mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    placeholder="Java Developer Opportunity at XYZ Corp"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-slate-500 mb-2">Message *</label>
                  <textarea
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    required
                    placeholder="Hi Murugesan, I came across your portfolio and would love to discuss..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 px-8 rounded-xl shadow-lg shadow-emerald-600/20 cursor-pointer transition-all duration-200"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
