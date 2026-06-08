import React from 'react';
import { SKILLS } from '../data/portfolioData';

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="font-mono text-emerald-600 dark:text-emerald-400 text-sm uppercase tracking-wider block mb-3 text-center">Expertise</span>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-4 text-center">
          Technical Skills
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-center max-w-xl mx-auto mb-16 text-base">
          A categorized overview of programming languages, backend frameworks, databases, front-end layers, and tools I use to build scalable full stack projects.
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((category, idx) => (
            <div 
              key={idx} 
              className="glass p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 hover:border-emerald-500/20 dark:hover:border-emerald-400/10 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative group flex flex-col justify-between"
            >
              {/* Category Number */}
              <span className="absolute top-6 right-6 font-mono text-xs text-slate-400 dark:text-slate-600 font-semibold">
                0{idx + 1}
              </span>

              <div>
                {/* Header Icon + Title */}
                <div className="flex items-center gap-3.5 mb-6">
                  <div 
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-lg border shadow-sm transition-transform group-hover:scale-110"
                    style={{ 
                      backgroundColor: `${category.color}15`, 
                      borderColor: `${category.color}35`, 
                      color: category.color 
                    }}
                  >
                    {category.icon}
                  </div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                    {category.cat}
                  </h3>
                </div>

                {/* Tag Badges */}
                <div className="flex flex-wrap gap-2.5">
                  {category.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-3.5 py-1.5 rounded-lg font-mono text-xs text-slate-700 dark:text-slate-400 bg-white/70 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 hover:border-emerald-500/30 dark:hover:border-emerald-400/20 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-default transition-all duration-200 shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative Accent Line */}
              <div 
                className="w-0 group-hover:w-full h-0.5 mt-8 transition-all duration-300 rounded-full"
                style={{ backgroundColor: category.color }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
