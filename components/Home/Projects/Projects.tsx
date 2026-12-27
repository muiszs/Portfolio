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
    title: 'IIUM PalmaCount: UAV-Based Tree Counting and Area Estimation in Palm Oil Plantations Using Deep Learning',
    category: 'Data Science',
    date: '2025',
    description:
      'End-to-end plantation monitoring system using YOLOv8 and Python to automate tree counting, age classification, and area estimation from UAV imagery, served via a FastAPI backend and visualized in a responsive Flask/TailwindCSS dashboard.',
    tech: ['Python', 'Flask', 'FastAPI', 'YOLOv8', 'PostgreSQL', 'TailwindCSS', 'OpenCV', 'JavaScript'],
    github: 'https://github.com/yapludin/IIUM-PalmaCount',
  },
  {
    number: '02',
    title: 'RecycleMate Smart Recycling Helper App',
    category: 'Mobile Application Development',
    date: '2025',
    description:
      'A cross-platform Flutter mobile app leveraging Firebase Authentication, Cloud Firestore, and Google Cloud Vision API to classify recyclable items via camera scanning, provide disposal guidance, and track user recycling activity with visual charts. Responsible for Firebase authentication, session management, form validation, and auth UI screens.',
    tech: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Google Cloud Vision API', 'REST API'],
    github: 'https://github.com/AmirZarieff/RecycleMate',
  },
  {
    number: '03',
    title: 'Chest X-Ray Pneumonia Transfer Learning',
    category: 'Machine Learning',
    date: '2025',
    description:
      'Transfer Learning pipeline using ResNet (50/101/152) and ResNeXt architectures to classify pneumonia from chest X-ray images, fine-tuned on limited medical datasets with TensorFlow/Keras to achieve 86% accuracy and 0.94 AUC.',
    tech: ['Python', 'TensorFlow/Keras', 'ResNet', 'ResNeXt', 'OpenCV', 'scikit-learn', 'Pandas'],
    // github: 'https://github.com/YOUR_USERNAME/project-3',
    // demo: 'https://your-demo-link.com',
  },
  {
    number: '04',
    title: 'Quantifying the Impact of Substance Addiction on Daily Lifestyle',
    category: 'Data Science',
    date: '2024',
    description:
      'Data-driven statistical and machine learning analysis quantifying the impact of substance addiction on daily lifestyle, using OLS regression, correlation analysis, and decision trees in Python to uncover mental health correlations and key risk factors.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Decision Trees', 'OLS Regression', 'Matplotlib', 'Seaborn'],
    // github: 'https://github.com/YOUR_USERNAME/project-4',
  },
  {
    number: '05',
    title: 'Sentiment Analysis on Amazon Product Reviews',
    category: 'NLP / Machine Learning',
    date: '2024',
    description:
      'Developed and compared traditional machine learning (Logistic Regression, Naive Bayes) and deep learning models (DistilBERT, Bi-LSTM) to classify Amazon product review polarity, achieving a top accuracy of 96.8%.',
    tech: ['Python', 'DistilBERT', 'TensorFlow', 'Scikit-learn', 'TF-IDF', 'NLTK', 'Pandas'],
    // github: 'https://github.com/YOUR_USERNAME/project-4',
  },
  {
    number: '06',
    title: 'Gold Price Prediction: XGBoost vs. LSTM',
    category: 'Machine Learning / Forecasting',
    date: '2024',
    description:
      'Engineered an XGBoost regression model to forecast daily gold closing prices from Open, High, Low, and Volume features (R² = 0.9996, RMSE = 8.81), and benchmarked its forecasting performance against an LSTM neural network.',
    tech: ['Python', 'XGBoost', 'LSTM', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    // github: 'https://github.com/YOUR_USERNAME/project-4',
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