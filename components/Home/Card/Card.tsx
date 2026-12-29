'use client';

import React, { useState } from 'react';
import ProfilePic from '@/components/Home/Card/profilePic';
import Image from 'next/image';

const technologies = [
  { src: '/logo/python.png', alt: 'Python', label: 'Python' },
  { src: '/logo/sql-file.png', alt: 'SQL', label: 'SQL' },
  { src: '/logo/html.png', alt: 'Html', label: 'HTML' },
  { src: '/logo/css-3.png', alt: 'CSS', label: 'CSS' },
  { src: '/logo/js.png', alt: 'JavaScript', label: 'JavaScript' },
  { src: '/logo/typescript.png', alt: 'TypeScript', label: 'TypeScript' },
  { src: '/logo/tailwindcss-icon.svg', alt: 'TailwindCSS', label: 'TailwindCSS' },
  { src: '/logo/docker.png', alt: 'Docker', label: 'Docker' },
  { src: '/logo/kubernetes-logo.png', alt: 'Kubernetes', label: 'Kubernetes' },
  { src: '/logo/red-hat.svg', alt: 'RedHatOpenshift', label: 'Red Hat Openshift' },
  { src: '/logo/git-logo.png', alt: 'Git', label: 'Git' },
  { src: '/logo/powerbi-logo.jpeg', alt: 'PowerBI', label: 'PowerBI' },
  { src: '/logo/pandas-logo.png', alt: 'Numpy', label: 'Numpy' },
  { src: '/logo/mexcel-logo.jpeg', alt: 'MicrosoftExcel', label: 'Microsoft Excel' },
  { src: '/logo/flask-logo.png', alt: 'Flask', label: 'Flask' },
  { src: '/logo/scikit-logo.png', alt: 'ScikitLearn', label: 'Scikit-learn' },
];

const Card = () => {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);

  // Helper so clicks on links never trigger the card flip
  const stopFlip = (e: React.MouseEvent | React.PointerEvent) => {
    e.stopPropagation();
  };

  return (
    <div id='home' className='flex justify-center px-4 pt-6 pb-8 scroll-mt-20'>
      {/* FLIP WRAPPER */}
      <div
        role='button'
        tabIndex={0}
        aria-label='Flip profile card'
        aria-pressed={flipped}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        }}
        className='w-full max-w-[55rem] [perspective:1200px] flex items-center justify-center cursor-pointer select-none touch-manipulation'
      >
        {/* Card Container — fixed height keeps the compact ID-card feel */}
        <div
          className={`relative w-full h-[52rem] md:h-[31rem] rounded-[1.75rem] border-[3px] border-black shadow-[10px_10px_0_0_#000] transition-transform duration-500 [transform-style:preserve-3d] md:-rotate-1 ${
            flipped ? '[transform:rotateY(180deg)]' : ''
          }`}
        >
          {/* ================= FRONT SIDE ================= */}
          <div className='absolute inset-0 h-full w-full rounded-[1.75rem] bg-[#FFFCE0] text-black [backface-visibility:hidden] border-[3px] border-black overflow-hidden'>
            {/* Gloss + lines */}
            <div className='pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.55)_45%,rgba(255,255,255,0.15)_52%,transparent_60%)]' />
            <div className='pointer-events-none absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(0deg,#000_0px,#000_1px,transparent_1px,transparent_4px)]' />

            {/* Header */}
            <div className='relative border-b-[3px] border-black bg-[#FFD60A] px-4 md:px-5 py-3 flex items-start justify-between gap-2'>
              <div className='min-w-0'>
                <h2 className='text-sm sm:text-xl md:text-3xl font-black uppercase tracking-tight leading-tight break-words'>
                  Ahmad Muizzuddin Ahmad Ridzuan
                </h2>
                <p className='text-xs sm:text-sm md:text-xl font-extrabold uppercase tracking-widest text-black/80'>
                  Data Engineer / Data Scientist
                </p>
              </div>
              <div className='flex flex-col items-end gap-1 text-[9px] md:text-xs font-black uppercase shrink-0'>
                <span>CLASS: FIRST</span>
                <span className='rounded border-2 border-black bg-white px-2 py-0.5 shadow-[2px_2px_0_0_#000]'>
                  A1356021
                </span>
              </div>
            </div>

            {/* Body — STACK on mobile, ROW on desktop */}
            <div className='relative flex flex-col md:flex-row p-4 md:p-5 gap-4 md:gap-5'>
              {/* LEFT: Picture + signature */}
              <div className='flex flex-col items-center md:items-start shrink-0 gap-1.5'>
                <span className='text-[9px] md:text-xs font-black text-red-600 uppercase tracking-tighter'>
                  EXPIRES: UPON SUCCESS
                </span>

                <div className='relative w-28 h-28 md:w-48 md:h-52 rounded-xl overflow-hidden border-[3px] border-black bg-[#C7B8EA] shadow-[5px_5px_0_0_#000]'>
                  <ProfilePic />
                </div>

                <p className='font-serif italic text-base md:text-2xl text-blue-950 -rotate-3'>
                  Ahmad Muizzuddin
                </p>
              </div>

              {/* RIGHT: Fields + bio + links */}
              <div className='flex flex-col flex-1 min-w-0 gap-2'>
                <div>
                  <p className='text-sm md:text-lg font-black uppercase tracking-wide'>
                    Building ETL Pipelines & Cloud Data Systems
                  </p>
                  <p className='text-xs md:text-base font-bold text-black/80'>
                    Seeking Job Opportunity
                  </p>
                </div>

                <div className='flex flex-col gap-1 text-[10px] md:text-sm font-bold border-t-2 border-dashed border-black/40 pt-2'>
                  <div>
                    <span className='text-black/50 mr-1'>AGE:</span> 23
                  </div>
                  <div>
                    <span className='text-black/50 mr-1'>STATUS:</span>{' '}
                    <span className='text-red-600'>OPEN TO WORK</span>
                  </div>
                  <div>
                    <span className='text-black/50 mr-1'>EMAIL:</span>{' '}
                    <a
                      href='mailto:ahmadmuizzuddin037@gmail.com?subject=Job%20Opportunity%20for%20Ahmad%20Muizzuddin'
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        window.location.href = 'mailto:ahmadmuizzuddin037@gmail.com?subject=Job%20Opportunity%20for%20Ahmad%20Muizzuddin';
                      }}
                      onPointerDown={(e) => e.stopPropagation()}
                      className='text-blue-700 underline decoration-2 underline-offset-2 hover:text-blue-900 break-all'
                    >
                      ahmadmuizzuddin037@gmail.com
                    </a>
                  </div>
                </div>

                <p className='text-[11px] md:text-xs font-medium text-black/80 text-left md:text-justify leading-relaxed'>
                  Data engineering and cloud deployment focused Computer Science graduate with hands-on experience in ETL pipelines, enterprise web dashboards, and containerized infrastructure. Skilled in Python, SQL, Docker, Kubernetes, and Red Hat OpenShift, with a strong foundation in data reconciliation and automated CI/CD workflows. Passionate about building reliable data pipelines and scalable systems for operational efficiency. Proven track record through an internship at Infineon Technologies AG and multiple end-to-end machine learning and API projects.
                </p>

                {/* Links */}
                <div className='flex flex-wrap gap-2 mt-1'>
                  <a
                    href='https://www.linkedin.com/in/ahmad-muizzuddin-353536253'
                    target='_blank'
                    rel='noopener noreferrer'
                    onClick={stopFlip}
                    onPointerDown={stopFlip}
                    className='inline-flex items-center gap-1 rounded-md border-2 border-black bg-white px-3 py-1 text-[10px] md:text-xs font-black uppercase shadow-[3px_3px_0_0_#000] hover:bg-[#FFD60A] transition-colors'
                  >
                    LinkedIn
                  </a>
                  <a
                    href='https://github.com/muiszs'
                    target='_blank'
                    rel='noopener noreferrer'
                    onClick={stopFlip}
                    onPointerDown={stopFlip}
                    className='inline-flex items-center gap-1 rounded-md border-2 border-black bg-white px-3 py-1 text-[10px] md:text-xs font-black uppercase shadow-[3px_3px_0_0_#000] hover:bg-[#FFD60A] transition-colors'
                  >
                    GitHub
                  </a>
                </div>

                {/* Bottom hint */}
                <div className='mt-1 flex justify-between items-center'>
                  <span className='inline-block rounded-md border-2 border-black bg-black text-[#FFD60A] px-3 py-1 text-[10px] md:text-xs font-black uppercase shadow-[3px_3px_0_0_#000]'>
                    Tap to flip
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= BACK SIDE ================= */}
          <div className='absolute inset-0 h-full w-full rounded-[1.75rem] bg-[#FFFCE0] p-4 md:p-6 text-black [transform:rotateY(180deg)] [backface-visibility:hidden] border-[3px] border-black flex flex-col overflow-y-auto back-scroll'>
            <div className='pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(255,255,255,0.4)_48%,transparent_56%)]' />

            <div className='relative border-b-[3px] border-black bg-[#FFD60A] -mx-4 md:-mx-6 -mt-4 md:-mt-6 px-5 py-3 mb-4 flex justify-between items-center'>
              <h3 className='text-lg md:text-2xl font-black uppercase tracking-wide'>
                Technologies
              </h3>
              <span className='text-xs font-black border-2 border-black bg-white px-2 py-0.5'>
                BACK
              </span>
            </div>

            <p className='text-xs md:text-sm font-bold text-black/70 mb-4'>
              Authorized technical stack & tools:
            </p>

            <div className='relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3'>
              {technologies.map((tech) => (
                <div
                  key={tech.label}
                  className='flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border-2 border-black bg-white shadow-[4px_4px_0_0_#000]'
                >
                  <Image
                    src={tech.src}
                    alt={tech.alt}
                    width={28}
                    height={28}
                    className='object-contain'
                  />
                  <span className='text-[11px] text-center font-black uppercase leading-tight'>
                    {tech.label}
                  </span>
                </div>
              ))}
            </div>

            

            {/* Bottom fade hint so it's clear there's more to scroll */}
            <div className='pointer-events-none sticky bottom-0 -mx-4 md:-mx-6 h-10 bg-gradient-to-t from-[#FFFCE0] to-transparent' />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Card;