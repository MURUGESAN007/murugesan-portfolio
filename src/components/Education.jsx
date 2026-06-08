import React from 'react';
import { EDUCATION, ACHIEVEMENTS } from '../data/portfolioData';
import { FiBook, FiAward, FiMapPin } from 'react-icons/fi';

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-28 bg-white dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="font-mono text-emerald-600 dark:text-emerald-400 text-sm uppercase tracking-wider block mb-3 text-center">Background</span>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-4 text-center">
          Education
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-center max-w-xl mx-auto mb-16 text-base">
          Academic foundation in Computer Science enriched by professional Java Full Stack training at QSpiders Institute.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Education Timeline */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-3">
              <FiBook className="text-emerald-500" /> Academic Timeline
            </h3>
            <div className="relative">
              {/* Vertical Timeline Line */}
              <div className="absolute left-5 top-2 bottom-2 w-px bg-linear-to-b from-emerald-500 via-indigo-500 to-transparent dark:from-emerald-500/40 dark:via-indigo-500/20 dark:to-transparent"></div>

              <div className="space-y-8 pl-14">
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="relative">
                    {/* Timeline dot */}
                    <div
                      className="absolute -left-9 top-5 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 shadow-md"
                      style={{ backgroundColor: edu.accent }}
                    ></div>

                    <div className="glass p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm hover:border-emerald-500/20 dark:hover:border-emerald-400/10 hover:shadow-md transition-all duration-300">
                      {/* Year Badge */}
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-xs font-bold uppercase tracking-wider mb-3"
                        style={{ backgroundColor: `${edu.accent}12`, color: edu.accent, border: `1px solid ${edu.accent}30` }}
                      >
                        {edu.year}
                      </div>

                      <h3 className="text-xl font-display font-extrabold text-slate-900 dark:text-white mb-1">
                        {edu.degree}
                      </h3>
                      <p className="flex items-center gap-1.5 text-indigo-500 dark:text-indigo-400 font-mono text-sm font-semibold mb-2">
                        <FiMapPin className="w-3.5 h-3.5" />
                        {edu.inst}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-lg font-mono text-xs font-bold"
                          style={{ backgroundColor: `${edu.accent}10`, color: edu.accent, border: `1px solid ${edu.accent}25` }}>
                          {edu.score}
                        </span>
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mt-3">
                        {edu.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Certifications */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-3">
              <FiAward className="text-amber-500" /> Certifications & Training
            </h3>
            <div className="space-y-4">
              {/* QSpiders Certification */}
              <div className="glass p-6 rounded-2xl border border-emerald-500/15 dark:border-emerald-500/10 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-emerald-500 to-teal-500"></div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-2xl shrink-0">
                    📘
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-base">Java Full Stack Development</h4>
                    <p className="text-emerald-600 dark:text-emerald-400 font-mono text-sm font-semibold">QSpiders Training Institute</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 leading-relaxed">
                      Comprehensive curriculum covering Core Java, Spring Boot, Hibernate, JDBC, Servlets, JSP, MySQL, and REST API development.
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Hibernate'].map(t => (
                        <span key={t} className="px-2.5 py-1 rounded-lg bg-emerald-500/8 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* TCS NQT */}
              <div className="glass p-6 rounded-2xl border border-violet-500/15 dark:border-violet-500/10 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-violet-500 to-indigo-500"></div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-2xl shrink-0">
                    🏆
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-base">TCS NQT — National Qualifier Test</h4>
                    <p className="text-violet-600 dark:text-violet-400 font-mono text-sm font-semibold">Tata Consultancy Services</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 leading-relaxed">
                      Scored <strong className="text-violet-600 dark:text-violet-400">73%</strong> in the national aptitude and technical coding exam — July 2022. Assessed on quantitative reasoning, verbal ability, and programming logic.
                    </p>
                  </div>
                </div>
              </div>

              {/* LeetCode */}
              <div className="glass p-6 rounded-2xl border border-amber-500/15 dark:border-amber-500/10 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-amber-500 to-orange-500"></div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-2xl shrink-0">
                    🧠
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-base">100+ LeetCode DSA Solutions</h4>
                    <p className="text-amber-600 dark:text-amber-400 font-mono text-sm font-semibold">Algorithmic Problem Solving</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 leading-relaxed">
                      Solved 100+ data structure & algorithm challenges covering arrays, binary search, sliding window, and two-pointer techniques.
                    </p>
                    <a href="https://leetcode.com/u/murugesan_dev/" target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-amber-500 hover:underline mt-2">
                      View Profile ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
