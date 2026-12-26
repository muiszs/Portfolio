'use client';

import React from 'react';

interface Project {
  number: string;
  title: string;
  category: string;
  date: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Automated ETL Pipeline for Supply Chain WIP',
    category: 'Data Engineering',
    date: '2025',
    description:
      'Built an end-to-end ETL pipeline pulling data from Denodo Marketplace, cleansing WIP records in Python, and loading curated datasets for downstream reconciliation.',
    tech: ['Python', 'SQL', 'Docker', 'GitLab CI/CD'],
    github: 'https://github.com/YOUR_USERNAME/project-1',
  },
  {
    number: '02',
    title: 'Enterprise WIP Dashboard (SAP / MES Integration)',
    category: 'Full-Stack / Cloud',
    date: '2026',
    description:
      'Developed a responsive web dashboard integrating SAP, MES, and GPN systems, deployed on Red Hat OpenShift with OIDC sidecar authentication and Helm charts.',
    tech: ['Next.js', 'TypeScript', 'Kubernetes', 'OpenShift', 'Helm'],
    github: 'https://github.com/YOUR_USERNAME/project-2',
  },
  {
    number: '03',
    title: 'Machine Learning API for Predictive Maintenance',
    category: 'Machine Learning',
    date: '2024',
    description:
      'Trained a classification model on sensor telemetry and served predictions via a containerized FastAPI endpoint with automated tests and model versioning.',
    tech: ['Python', 'Scikit-learn', 'FastAPI', 'Docker'],
    github: 'https://github.com/YOUR_USERNAME/project-3',
    demo: 'https://your-demo-link.com',
  },
  {
    number: '04',
    title: 'University Course Planner & Recommendation System',
    category: 'Web App / Algorithms',
    date: '2024',
    description:
      'Created a full-stack web application that helps students plan semesters by recommending courses based on prerequisites, CGPA trends, and specialization tracks.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'TailwindCSS'],
    github: 'https://github.com/YOUR_USERNAME/project-4',
  },
];

const Projects = () => {
  return (
    <div id='projects' className="bg-slate-900 flex justify-center px-3 pb-20 sm:px-6 md:px-8 scroll-mt-20">
      <div className="relative w-full max-w-4xl mt-4 sm:mt-8">
        
        {/* Section Header */}
        <div className="mb-5 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl text-yellow-400 font-black uppercase tracking-wider border-b-[3px] border-yellow-400 inline-block pb-1">
            Academic Projects
          </h2>
          <p className="text-slate-400 font-semibold text-sm sm:text-base mt-2">
            End-to-end builds across data engineering, cloud infrastructure, and machine learning.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project) => (
            <div
              key={project.number}
              className="relative flex flex-col justify-between rounded-2xl border-[3px] border-black bg-[#FFFCE0] text-black shadow-[6px_6px_0_0_#000] overflow-hidden transition-transform duration-150 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#000]"
            >
              {/* Top yellow dossier header */}
              <div>
                <div className="flex items-center justify-between border-b-[3px] border-black bg-[#FFD60A] px-4 py-2">
                  <span className="text-xs font-black uppercase tracking-widest">
                    Project #{project.number}
                  </span>
                  <span className="rounded border-2 border-black bg-white px-2 py-0.5 text-[10px] font-black uppercase shadow-[2px_2px_0_0_#000]">
                    {project.category}
                  </span>
                </div>

                {/* Body */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-black uppercase leading-tight">
                      {project.title}
                    </h3>
                    <span className="shrink-0 text-xs font-bold text-black/50">
                      {project.date}
                    </span>
                  </div>

                  <p className="mt-2 text-xs sm:text-sm font-medium text-black/90 text-justify leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border-2 border-black bg-white px-2 py-0.5 text-[10px] font-black uppercase shadow-[1px_1px_0_0_#000]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="flex items-center gap-2 border-t-2 border-dashed border-black/30 px-4 py-3 bg-[#FFFCE0]">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border-2 border-black bg-black px-3 py-1 text-[10px] sm:text-xs font-black uppercase text-[#FFD60A] shadow-[2px_2px_0_0_#000] hover:bg-[#FFD60A] hover:text-black transition-colors"
                  >
                    GitHub ↗
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border-2 border-black bg-white px-3 py-1 text-[10px] sm:text-xs font-black uppercase text-black shadow-[2px_2px_0_0_#000] hover:bg-[#FFD60A] transition-colors"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Projects;