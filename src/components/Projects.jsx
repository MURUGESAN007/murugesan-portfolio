import React from 'react';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-28 bg-white dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="font-mono text-emerald-600 dark:text-emerald-400 text-sm uppercase tracking-wider block mb-3 text-center">Work</span>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-4 text-center">
          Featured Projects
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-center max-w-xl mx-auto mb-16 text-base">
          A showcase of backend systems, monolithic services, and distributed architectures I have engineered. Click a project card to inspect the codebase design, key features, and API flows.
        </p>

        {/* Projects list */}
        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
