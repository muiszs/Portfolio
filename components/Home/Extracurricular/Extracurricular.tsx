'use client';

import React from 'react';
import Image from 'next/image';

interface Medal {
  event: string;
  level: 'Gold' | 'Silver' | 'Bronze';
  year: string;
  category?: string;
}

const medals: Medal[] = [
  { event: 'National Pencak Silat Championship', level: 'Gold', year: '2024', category: 'Artistic Singles' },
  { event: 'Inter-University Martial Arts Cup', level: 'Gold', year: '2023', category: 'Tanding Class B' },
  { event: 'State Pencak Silat Open', level: 'Silver', year: '2022', category: 'Team Seni' },
  { event: 'University Sports Carnival', level: 'Bronze', year: '2021', category: 'Sparring' },
];

const medalStyles: Record<Medal['level'], string> = {
  Gold: 'bg-[#FFD60A] text-black',
  Silver: 'bg-[#E2E8F0] text-black',
  Bronze: 'bg-[#D97706] text-white',
};

const Extracurricular = () => {
  return (
    <div id='achievements' className="bg-slate-900 flex justify-center px-3 pb-20 sm:px-6 md:px-8 scroll-mt-20">
      <div className="relative w-full max-w-4xl mt-4 sm:mt-8">

        {/* Section Header */}
        <div className="mb-5 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl text-yellow-400 font-black uppercase tracking-wider border-b-[3px] border-yellow-400 inline-block pb-1">
            Leadership & Achievements
          </h2>
          <p className="text-slate-400 font-semibold text-sm sm:text-base mt-2">
            Pencak Silat athlete and former club president — disciplined, competitive, and community-driven.
          </p>
        </div>

        {/* Main Split Card */}
        <div className="relative rounded-2xl border-[3px] border-black bg-[#FFFCE0] text-black shadow-[8px_8px_0_0_#000] overflow-hidden">
          
          {/* Top Yellow Stripe */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-black bg-[#FFD60A] px-4 sm:px-6 py-2.5">
            <span className="text-xs sm:text-sm font-black uppercase tracking-widest">
              Pencak Silat Sport Club
            </span>
            <span className="rounded border-2 border-black bg-white px-2.5 py-0.5 text-[10px] sm:text-xs font-black uppercase shadow-[2px_2px_0_0_#000]">
              President • 2022 – 2024
            </span>
          </div>

          {/* Content Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 p-4 sm:p-6">

            {/* LEFT: Medal Photo Frame (5 cols on desktop) */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[260px] aspect-[4/5] rounded-xl border-[3px] border-black bg-[#C7B8EA] shadow-[6px_6px_0_0_#000] overflow-hidden -rotate-1">
                <Image
                  src="/images/silat-medal.jpg" // <-- replace with your photo path in /public
                  alt="Ahmad Muizzuddin wearing Pencak Silat medals"
                  fill
                  className="object-cover"
                />
                
                {/* Top-left "GOLD MEDALIST" stamp */}
                <span className="absolute top-3 left-3 rounded-md border-2 border-black bg-[#FFD60A] px-2.5 py-0.5 text-[10px] font-black uppercase shadow-[2px_2px_0_0_#000]">
                  Medalist
                </span>
              </div>

              {/* Photo caption / signature style */}
              <p className="font-serif italic text-base sm:text-lg text-blue-950 mt-2 -rotate-1">
                Pencak Silat Athlete
              </p>
            </div>

            {/* RIGHT: Leadership & Medal Cabinet (7 cols on desktop) */}
            <div className="md:col-span-7 flex flex-col justify-between gap-4">

              {/* Leadership Summary */}
              <div>
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-wide">
                  Club President & Active Athlete
                </h3>
                <p className="text-xs sm:text-sm font-medium text-black/90 text-justify leading-relaxed mt-1.5">
                  Led the university Pencak Silat club, organizing training sessions, mentoring new members, and coordinating national-level tournament logistics. Competed actively in both artistic (Seni) and sparring (Tanding) categories, bringing home multiple medals while maintaining academic excellence.
                </p>
              </div>

              {/* Medal Cabinet Grid */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-black/60 mb-2 border-b-2 border-dashed border-black/30 pb-1">
                  Medal Cabinet
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {medals.map((m) => (
                    <div
                      key={m.event}
                      className="flex items-start gap-2.5 rounded-xl border-2 border-black bg-white p-2.5 shadow-[3px_3px_0_0_#000]"
                    >
                      {/* Medal Badge */}
                      <span
                        className={`shrink-0 mt-0.5 inline-flex items-center justify-center rounded-md border-2 border-black px-2 py-0.5 text-[10px] font-black uppercase shadow-[1px_1px_0_0_#000] ${medalStyles[m.level]}`}
                      >
                        {m.level}
                      </span>

                      <div className="min-w-0">
                        <p className="text-xs font-black uppercase leading-tight">
                          {m.event}
                        </p>
                        <p className="text-[10px] font-bold text-black/60 mt-0.5">
                          {m.category} • {m.year}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Extracurricular;