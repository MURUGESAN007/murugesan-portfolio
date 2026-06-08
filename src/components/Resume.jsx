import React from 'react';
import { PERSONAL } from '../data/portfolioData';
import { FiDownload, FiPrinter, FiCheckCircle } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiSpringboot } from 'react-icons/si';
import { FaJava } from 'react-icons/fa';

const Resume = () => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/MURUGESAN-JAVA-FULLSTACK.pdf';
    link.download = 'Murugesan_S_Java_FullStack_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="font-mono text-emerald-600 dark:text-emerald-400 text-sm uppercase tracking-wider block mb-3 text-center">Resume</span>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-4 text-center">
          Resume / CV
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-center max-w-xl mx-auto mb-12 text-base">
          ATS-optimized resume structured for Java Backend, Spring Boot & Full Stack developer roles.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <button
            onClick={handlePrint}
            className="no-print flex items-center gap-2 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold py-3 px-6 rounded-xl border border-slate-300 dark:border-slate-700 shadow-sm cursor-pointer transition-all"
          >
            <FiPrinter /> Print / Save as PDF
          </button>
          <button
            onClick={handleDownload}
            className="no-print flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-6 rounded-xl shadow-md shadow-emerald-600/20 cursor-pointer transition-all"
          >
            <FiDownload /> Download Resume
          </button>
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-sm font-bold">
            <FiCheckCircle /> ATS Optimized
          </div>
        </div>

        {/* ===== ATS RESUME DOCUMENT ===== */}
        <div className="print-page bg-white text-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 max-w-4xl mx-auto overflow-hidden">
          {/* Header Band */}
          <div className="bg-linear-to-r from-slate-900 to-slate-800 text-white p-8 md:p-10">
            <h1 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight">{PERSONAL.name}</h1>
            <p className="text-emerald-400 font-mono font-bold text-lg mt-1">{PERSONAL.title}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-slate-400 font-mono text-xs">
              <span>📍 {PERSONAL.location}</span>
              <a href={`mailto:${PERSONAL.email}`} className="hover:text-white">✉️ {PERSONAL.email}</a>
              <a href={`tel:${PERSONAL.phone}`} className="hover:text-white">📞 {PERSONAL.phone}</a>
              <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub: MURUGESAN007</a>
              <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn: murugesan-s-java-dev</a>
            </div>
          </div>

          <div className="p-8 md:p-10 space-y-8">
            {/* Objective */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 border-b border-slate-200 pb-2 mb-3">Career Objective</h2>
              <p className="text-slate-700 text-sm leading-relaxed">{PERSONAL.objective}</p>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 border-b border-slate-200 pb-2 mb-3">Technical Skills</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div><span className="font-bold text-slate-800">Programming Language:</span> <span className="text-slate-700">Java</span></div>
                <div><span className="font-bold text-slate-800">Backend Frameworks:</span> <span className="text-slate-700">Spring Boot, Spring, Hibernate, JDBC, Servlets, JSP, REST APIs, Microservices</span></div>
                <div><span className="font-bold text-slate-800">Frontend Technologies:</span> <span className="text-slate-700">HTML5, CSS3, JavaScript, React.js, Tailwind CSS</span></div>
                <div><span className="font-bold text-slate-800">Databases:</span> <span className="text-slate-700">MySQL, Oracle SQL</span></div>
                <div><span className="font-bold text-slate-800">Tools & IDE:</span> <span className="text-slate-700">Git, GitHub, Maven, Postman, Eclipse, VS Code</span></div>
                <div><span className="font-bold text-slate-800">Concepts:</span> <span className="text-slate-700">OOP, Collections, Exception Handling, Multithreading, Data Structures & Algorithms</span></div>
              </div>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 border-b border-slate-200 pb-2 mb-4">Projects</h2>
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <h3 className="font-bold text-slate-900 text-base">Microservices-Based Quiz Application</h3>
                    <a href="https://github.com/MURUGESAN007/springboot-quiz-microservices" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-emerald-600 hover:underline">GitHub ↗</a>
                  </div>
                  <p className="text-slate-500 font-mono text-xs mb-2">Java · Spring Boot · Spring Cloud · Eureka · OpenFeign · Hibernate · JPA · MySQL · Maven</p>
                  <ul className="text-slate-700 text-sm space-y-1 list-disc list-inside">
                    <li>Migrated monolithic QuizApp to distributed microservices using Spring Boot & Spring Cloud</li>
                    <li>Built API Gateway, Eureka Service Registry, Question Service, and Quiz Service</li>
                    <li>Implemented Database Per Service pattern and OpenFeign for inter-service communication</li>
                    <li>Developed custom REST APIs for random question generation, answer validation, and scoring</li>
                  </ul>
                </div>
                <div>
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <h3 className="font-bold text-slate-900 text-base">Employee Management System</h3>
                    <a href="https://github.com/MURUGESAN007/employee-management-system" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-emerald-600 hover:underline">GitHub ↗</a>
                  </div>
                  <p className="text-slate-500 font-mono text-xs mb-2">Java · Spring Boot · Spring Data JPA · Hibernate · MySQL · REST APIs · Maven</p>
                  <ul className="text-slate-700 text-sm space-y-1 list-disc list-inside">
                    <li>Developed RESTful APIs for CRUD operations with Controller-Service-Repository architecture</li>
                    <li>Integrated Spring Data JPA for database operations and entity mapping</li>
                    <li>Implemented global exception handling and input validation using Spring annotations</li>
                  </ul>
                </div>
                <div>
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <h3 className="font-bold text-slate-900 text-base">Quiz Application (Spring Boot)</h3>
                    <a href="https://github.com/MURUGESAN007/quiz-app-spring-boot" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-emerald-600 hover:underline">GitHub ↗</a>
                  </div>
                  <p className="text-slate-500 font-mono text-xs mb-2">Java · Spring Boot · Hibernate · JPA · MySQL · Maven</p>
                  <ul className="text-slate-700 text-sm space-y-1 list-disc list-inside">
                    <li>Built REST APIs for quiz management, answer evaluation, and score calculation</li>
                    <li>Mapped entities using Hibernate ORM and tested APIs with Postman</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 border-b border-slate-200 pb-2 mb-4">Education</h2>
              <div className="space-y-3">
                <div className="flex justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900">B.Sc Computer Science</h3>
                    <p className="text-slate-500 text-sm">Thiruvalluvar University, Vellore</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-slate-500">2020 – 2023</span>
                    <p className="font-bold text-emerald-600 text-sm">CGPA: 7.71</p>
                  </div>
                </div>
                <div className="flex justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900">Higher Secondary Education (Computer Science)</h3>
                    <p className="text-slate-500 text-sm">State Board, Tamil Nadu</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-slate-500">2020</span>
                    <p className="font-bold text-emerald-600 text-sm">67.17%</p>
                  </div>
                </div>
                <div className="flex justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900">Secondary School Education (SSLC)</h3>
                    <p className="text-slate-500 text-sm">State Board, Tamil Nadu</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-slate-500">2018</span>
                    <p className="font-bold text-emerald-600 text-sm">77.06%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 border-b border-slate-200 pb-2 mb-3">Achievements & Certifications</h2>
              <ul className="text-slate-700 text-sm space-y-1.5 list-disc list-inside">
                <li>Scored <strong>73%</strong> in TCS National Qualifier Test (NQT) — July 2022</li>
                <li>Completed <strong>Java Full Stack Development</strong> training at QSpiders Institute</li>
                <li>Solved <strong>100+ DSA problems</strong> on LeetCode (Arrays, Binary Search, Sliding Window, Two Pointers)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
