import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL, STATS, STRENGTHS } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about-details" className="py-20 md:py-28 bg-white dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <span className="font-mono text-emerald-600 dark:text-emerald-400 text-sm uppercase tracking-wider block mb-3">Profile</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-6">
              Engineering Scalable & Modular Backend Architectures
            </h2>
            
            <div className="space-y-5 text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg">
              <p>
                A <strong className="text-slate-950 dark:text-white font-semibold">B.Sc Computer Science</strong> graduate from Thiruvalluvar University, I am deeply invested in the Java ecosystem. I specialize in backend development, specifically utilizing <strong className="text-slate-950 dark:text-white font-semibold">Spring Boot, JPA/Hibernate, and MySQL</strong>.
              </p>
              <p>
                My projects reflect a strong understanding of distributed networks, having successfully decoupled monolithic applications into independent services using <strong className="text-slate-950 dark:text-white font-semibold">Microservices architecture</strong>, Eureka registries, and API Gateways.
              </p>
              <p>
                As a developer, I focus on coding with modular structures (DTO, Service, Controller patterns) and utilizing robust exception handling to ensure that APIs are secure, highly available, and reliable.
              </p>
            </div>

            <div className="h-px bg-slate-200 dark:bg-slate-800 my-8"></div>

            {/* Strengths List */}
            <h3 className="font-display font-bold text-slate-900 dark:text-white mb-4">Core Competencies</h3>
            <div className="grid grid-cols-1 gap-4">
              {STRENGTHS.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/50 transition-colors hover:border-emerald-500/20">
                  <span className="text-2xl shrink-0 mt-0.5">{item.icon}</span>
                  <div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm md:text-base font-semibold leading-snug">
                      {item.text.split(':')[0]}
                    </p>
                    {item.text.split(':')[1] && (
                      <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm mt-1 leading-normal">
                        {item.text.split(':')[1].trim()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Statistics Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="font-mono text-emerald-600 dark:text-emerald-400 text-sm uppercase tracking-wider block mb-3">Highlights</span>
            <h2 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6">Key Statistics</h2>
            
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, idx) => (
                <div 
                  key={idx} 
                  className="glass p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 relative overflow-hidden group hover:border-emerald-500/30 dark:hover:border-emerald-400/20 transition-all duration-300 shadow-sm"
                >
                  {/* Subtle color highlight accent at the bottom */}
                  <div 
                    className="absolute bottom-0 left-0 right-0 h-1.5 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: stat.color }}
                  ></div>
                  
                  <div 
                    className="text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-2"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  
                  <div className="text-slate-900 dark:text-white font-semibold text-sm tracking-wide uppercase mb-1">
                    {stat.label}
                  </div>
                  
                  <div className="text-slate-500 dark:text-slate-400 text-xs leading-normal">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
            
            {/* CTA box */}
            <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/5 border border-emerald-500/10 dark:border-emerald-500/5 shadow-sm text-center">
              <p className="text-slate-700 dark:text-slate-300 text-sm md:text-base font-semibold leading-relaxed mb-1">
                Training Completed at QSpiders
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-xs">
                Java Full Stack & Database Certification course.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
