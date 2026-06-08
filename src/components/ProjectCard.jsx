import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaChevronDown, FaChevronUp, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { FiExternalLink, FiCpu, FiServer, FiChevronRight } from 'react-icons/fi';

const ProjectCard = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(project.isHero);
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = (e) => {
    e.stopPropagation();
    if (project.screenshots) {
      setActiveSlide((prev) => (prev + 1) % project.screenshots.length);
    }
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    if (project.screenshots) {
      setActiveSlide((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
    }
  };

  return (
    <div 
      className={`glass rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md ${
        isExpanded 
          ? 'border-emerald-500/20 dark:border-emerald-400/10 ring-1 ring-emerald-500/5' 
          : 'border-slate-200/50 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-800'
      }`}
    >
      {/* Header (Clickable for toggle) */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-6 md:p-8 flex items-center justify-between cursor-pointer select-none bg-white/30 dark:bg-slate-900/10 hover:bg-white/60 dark:hover:bg-slate-900/30 transition-colors"
      >
        <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
          {/* Accent Number Badge */}
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-sm border shadow-inner shrink-0"
            style={{ 
              backgroundColor: `${project.accent}10`, 
              borderColor: `${project.accent}30`, 
              color: project.accent 
            }}
          >
            {project.num}
          </div>

          <div className="flex-1 min-w-0">
            {/* Status tag for Hero */}
            {project.isHero && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] uppercase tracking-wider mb-1.5 font-bold">
                <FiCpu className="animate-spin-slow" /> Hero Project
              </span>
            )}
            <h3 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 dark:text-white truncate">
              {project.title}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm font-semibold uppercase font-mono tracking-wider mt-0.5">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Expand indicator */}
        <div className="flex items-center gap-3 shrink-0 ml-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
            title="View Code on GitHub"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <button 
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-400 dark:text-slate-600 hover:text-emerald-500 dark:hover:text-emerald-400 hover:border-emerald-500/30 transition-all cursor-pointer"
            aria-label="Expand project details"
          >
            {isExpanded ? <FaChevronUp className="w-4 h-4" /> : <FaChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Accordion Body */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="border-t border-slate-200/40 dark:border-slate-800/40"
          >
            <div className="p-6 md:p-8 bg-slate-50/30 dark:bg-slate-950/20">
              {/* Grid content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Description + Bullets */}
                <div className={`${project.screenshots ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-6`}>
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">Project Overview</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">Key Features & Architecture</h4>
                    <ul className="space-y-3">
                      {project.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex gap-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                          <FiChevronRight className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">Tech Stack Utilized</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, tIdx) => (
                        <span 
                          key={tIdx} 
                          className="px-3 py-1 rounded-lg font-mono text-[11px] font-semibold border shadow-sm"
                          style={{
                            color: project.accent,
                            borderColor: `${project.accent}30`,
                            backgroundColor: `${project.accent}08`
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Screenshots Slider (Only if screenshots exist, e.g. Hero Project) */}
                {project.screenshots && (
                  <div className="lg:col-span-6 space-y-4">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                      System Screenshots & Flow API ({activeSlide + 1}/{project.screenshots.length})
                    </h4>
                    
                    {/* Main Image Slider Frame */}
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-300 dark:border-slate-800 shadow-lg group">
                      <img 
                        src={`/assets/screenshots/${project.screenshots[activeSlide].file}`} 
                        alt={project.screenshots[activeSlide].title} 
                        className="w-full h-full object-contain"
                      />

                      {/* Hover Info Overlay */}
                      <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 backdrop-blur-sm border-t border-slate-800 p-3 flex flex-col justify-center">
                        <p className="text-white text-sm font-semibold text-center font-display truncate">
                          {project.screenshots[activeSlide].title}
                        </p>
                        <p className="text-slate-400 text-[10px] text-center font-mono mt-0.5">
                          API Request/Relational Schema Verification
                        </p>
                      </div>

                      {/* Navigation buttons */}
                      <button 
                        onClick={prevSlide}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-slate-950/50 hover:bg-slate-950 text-white cursor-pointer transition-colors border border-slate-800"
                        aria-label="Previous screenshot"
                      >
                        <FaChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={nextSlide}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-slate-950/50 hover:bg-slate-950 text-white cursor-pointer transition-colors border border-slate-800"
                        aria-label="Next screenshot"
                      >
                        <FaChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Miniature selector tabs */}
                    <div className="grid grid-cols-5 gap-1.5 overflow-x-auto py-1">
                      {project.screenshots.map((shot, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => setActiveSlide(sIdx)}
                          className={`aspect-video rounded border overflow-hidden shrink-0 transition-all ${
                            activeSlide === sIdx 
                              ? 'border-emerald-500 scale-102 shadow-sm' 
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 opacity-60'
                          }`}
                        >
                          <img 
                            src={`/assets/screenshots/${shot.file}`} 
                            alt={shot.title} 
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectCard;
