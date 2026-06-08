import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';

// DSA Topics details for visual representation
const DSA_TOPICS = [
  { topic: 'Arrays', solved: 28, max: 35, color: 'bg-emerald-500' },
  { topic: 'Binary Search', solved: 18, max: 25, color: 'bg-blue-500' },
  { topic: 'Sliding Window', solved: 16, max: 20, color: 'bg-amber-500' },
  { topic: 'Two Pointers', solved: 14, max: 20, color: 'bg-cyan-500' },
  { topic: 'Strings', solved: 14, max: 20, color: 'bg-indigo-500' },
  { topic: 'Other Patterns', solved: 12, max: 15, color: 'bg-violet-500' },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="font-mono text-emerald-600 dark:text-emerald-400 text-sm uppercase tracking-wider block mb-3 text-center">Milestones</span>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-4 text-center">
          Achievements & Certifications
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-center max-w-xl mx-auto mb-16 text-base">
          Proven quantitative skills, structured programming training, and algorithmic coding practices verified by national exams and platform challenges.
        </p>

        {/* Grid layout splitting Stats & LeetCode details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: 3 Achievements Cards */}
          <div className="lg:col-span-7 space-y-6">
            {ACHIEVEMENTS.map((item, index) => (
              <div 
                key={index} 
                className="glass p-6 md:p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm hover:border-emerald-500/20 dark:hover:border-emerald-400/10 hover:shadow transition-all duration-300 flex items-start gap-5 group"
              >
                {/* Large Icon Box */}
                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform duration-200">
                  {item.icon}
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-display font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: DSA Topic Breakdown (Recruiter-friendly LeetCode details) */}
          <div className="lg:col-span-5 glass p-6 md:p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm relative overflow-hidden">
            
            {/* Visual LeetCode Header badge */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/30 dark:border-slate-800/30">
              <div>
                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg">
                  LeetCode DSA Breakdown
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-mono mt-0.5">
                  100+ Solved Problems
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-[10px] font-bold uppercase tracking-wider">
                Algorithms verified
              </span>
            </div>

            {/* Slider Bars */}
            <div className="space-y-4">
              {DSA_TOPICS.map((topic, idx) => {
                const percentage = (topic.solved / topic.max) * 100;
                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                      <span className="font-bold text-slate-700 dark:text-slate-300">{topic.topic}</span>
                      <span>{topic.solved} solved</span>
                    </div>
                    {/* Bar track */}
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${topic.color} rounded-full`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Info Footer */}
            <div className="mt-8 pt-4 border-t border-slate-200/30 dark:border-slate-800/30 text-center">
              <a 
                href="https://leetcode.com/u/murugesan_dev/"
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 hover:underline"
              >
                View LeetCode Profile ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
