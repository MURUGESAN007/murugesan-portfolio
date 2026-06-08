import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaReact, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiSpringboot, SiMysql } from 'react-icons/si';
import { FiLayers, FiDownload, FiArrowRight, FiMail } from 'react-icons/fi';
import { PERSONAL } from '../data/portfolioData';

const TYPING_ROLES = [
  'Java Full Stack Developer',
  'Spring Boot Engineer',
  'Microservices Developer',
  'RESTful API Architect'
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = TYPING_ROLES[roleIndex];
      if (!isDeleting) {
        setRoleText(currentRole.substring(0, roleText.length + 1));
        setTypingSpeed(100);

        if (roleText === currentRole) {
          setIsDeleting(true);
          setTypingSpeed(1500); // Wait before deleting
        }
      } else {
        setRoleText(currentRole.substring(0, roleText.length - 1));
        setTypingSpeed(50);

        if (roleText === '') {
          setIsDeleting(false);
          setRoleIndex((prevIndex) => (prevIndex + 1) % TYPING_ROLES.length);
          setTypingSpeed(300); // Short pause before typing next
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIndex, typingSpeed]);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDownloadResume = () => {
    handleScrollTo('resume');
    // Also trigger window printing or downloading placeholder
    const link = document.createElement('a');
    link.href = '/MURUGESAN_JAVA_FULLSTACK.pdf';
    link.download = 'Murugesan_S_Java_Full_Stack.pdf';
    // If pdf exists it downloads, otherwise they print the resume section.
  };

  return (
    <section 
      id="about" 
      className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden dot-grid"
    >
      {/* Background radial overlays for a premium Vercel/SaaS dark vibe */}
      <div className="absolute inset-0 pointer-events-none z-0" style={{background: 'radial-gradient(ellipse at top right, rgba(16,185,129,0.06) 0%, transparent 60%)'}}></div>

      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl animate-blob-float pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-3xl animate-blob-float pointer-events-none z-0" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Status Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-500/20 dark:border-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-wider mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow"></span>
            Active Candidate | Chennai, IN
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-4xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight mb-4"
          >
            Java Full Stack Developer<br/>
            <span className="bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
            Building Modern Web Applications
            </span> <br />
            with Spring Boot & React.js
          </motion.h1>

          {/* Animated Subtitle */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="h-8 mb-6 font-mono text-lg md:text-xl text-slate-700 dark:text-slate-300 flex items-center font-semibold"
          >
            <span>I am a&nbsp;</span>
            <span className="text-emerald-500 dark:text-emerald-400 border-r-2 border-emerald-500 dark:border-emerald-400 pr-1 animate-blink-caret">
              {roleText}
            </span>
          </motion.div>

          {/* Bio text */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed max-w-xl mb-8"
          >
            {PERSONAL.objective}
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-10 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold py-3.5 px-7 rounded-xl shadow-lg shadow-emerald-500/10 cursor-pointer transition-all duration-200"
            >
              View Projects 
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300/80 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-semibold py-3.5 px-7 rounded-xl border border-slate-300/50 dark:border-slate-800 cursor-pointer transition-all duration-200"
            >
              Contact Me
            </button>
            <button
              onClick={handleDownloadResume}
              className="flex items-center gap-2 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold py-3.5 px-6 rounded-xl border border-slate-300 dark:border-slate-800 cursor-pointer transition-all duration-200"
            >
              <FiDownload /> Download Resume
            </button>
          </motion.div>

          {/* Core Stack Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="w-full"
          >
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">Featured Core Stack</h3>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <FaJava className="w-5 h-5 text-amber-500" />
                <span className="text-sm font-semibold">Java</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <SiSpringboot className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-semibold">Spring Boot</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <FiLayers className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-semibold">Microservices</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <FaReact className="w-5 h-5 text-cyan-400" />
                <span className="text-sm font-semibold">React.js</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <SiMysql className="w-6 h-6 text-blue-500" />
                <span className="text-sm font-semibold">MySQL</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Illustration */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96"
          >
            {/* Background animated rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-slate-300 dark:border-slate-800 animate-spin-slow pointer-events-none z-0"></div>
            <div className="absolute -inset-4 rounded-full border border-dashed border-emerald-500/10 dark:border-emerald-500/5 animate-spin-reverse pointer-events-none z-0"></div>

            {/* Main Image in glassmorphic shell */}
            <div className="w-full h-full rounded-2xl overflow-hidden glass p-3 relative z-10 shadow-2xl">
              <img 
                src="/assets/developer_avatar.png" 
                alt="Developer Illustration" 
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            {/* Small floating widgets to emphasize fullstack backend developer */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-3 -left-3 glass px-3.5 py-2 rounded-xl shadow-lg border border-white/20 dark:border-slate-800/50 flex items-center gap-2 z-20"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-400"></span>
              <span className="font-mono text-xs font-semibold">Eureka Discovery</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-5 -right-5 glass px-3.5 py-2 rounded-xl shadow-lg border border-white/20 dark:border-slate-800/50 flex items-center gap-2 z-20"
            >
              <span className="font-mono text-xs font-semibold">REST API: 200 OK</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
