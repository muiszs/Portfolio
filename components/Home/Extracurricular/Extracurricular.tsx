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
  { event: 'Usta Fighter 4.0 (FSSOUF 4.0)', level: 'Gold', year: '2025', category: 'Artistic Male Tunggal' },
  { event: 'Kejuaraan Silat Kebangsaan-21', level: 'Bronze', year: '2025', category: 'Artistic Male Tunggal' },
  { event: 'SUKAN IPT (SUKIPT 2024)', level: 'Silver', year: '2024', category: 'Artistic Male Regu' },
  { event: 'Malaysian Varsity International Silat Championship 2024', level: 'Bronze', year: '2024', category: 'Artistic Male Regu' },
  { event: 'Majlis Sukan Universiti Malaysia (MASUM 2024)', level: 'Silver', year: '2024', category: 'Artistic Male Regu' },
  { event: 'Kejuaraan Silat Sirkit 2 Sukma Negeri Sembilan 2024', level: 'Silver', year: '2024', category: 'Artistic Male Tunggal' },
  { event: 'Kejuaraan Silat Sirkit Sukma Negeri Sembilan 2023', level: 'Silver', year: '2023', category: 'Artistic Male Tunggal' },
  // Add your remaining 6 medals here...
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
              President • 2024 – 2025
            </span>
          </div>

          <div className="p-4 sm:p-6">
            {/* TOP SPLIT: Photo (left) + Leadership Summary (right) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

              {/* LEFT: Photo Frame */}
              <div className="md:col-span-4 flex flex-col items-center">
                <div className="relative w-full max-w-[240px] aspect-[4/5] rounded-xl border-[3px] border-black bg-[#C7B8EA] shadow-[6px_6px_0_0_#000] overflow-hidden -rotate-1">
                  <Image
                    src="/muiz-w-flag.jpeg"
                    alt="Ahmad Muizzuddin wearing Pencak Silat medals"
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-md border-2 border-black bg-[#FFD60A] px-2.5 py-0.5 text-[10px] font-black uppercase shadow-[2px_2px_0_0_#000]">
                    Medalist
                  </span>
                </div>

                <p className="font-serif italic text-base sm:text-lg text-blue-950 mt-2 -rotate-1">
                  Pencak Silat Athlete
                </p>
              </div>

              {/* RIGHT: Leadership Summary */}
              <div className="md:col-span-8 flex flex-col justify-center">
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-wide">
                  Club President & Team Captain
                </h3>
                <p className="text-xs sm:text-sm font-medium text-black/90 text-justify leading-relaxed mt-1.5">
                  Served as Team Captain across multiple tournaments, combining coaching and team leadership with operations, fundraising, and community building. Directed weekly training sessions, including stepping in as interim coach to maintain focus and discipline, while managing end-to-end tournament logistics across equipment, medical supplies, nutrition, accommodation, readiness, and punctuality. Strengthened club financial reserves by securing corporate sponsorships, designing and retailing custom merchandise, and running high-turnover tournaments, while expanding engagement through friendly matches, inter-university networking events, and extracurricular activities such as hiking trips, fitness testing, external training camps, and public demonstrations.
                </p>
              </div>

            </div>

            {/* BOTTOM FULL-WIDTH: Medal Cabinet */}
            <div className="mt-6 border-t-2 border-dashed border-black/30 pt-4">
              <h4 className="text-xs sm:text-sm font-black uppercase tracking-widest text-black/60 mb-3">
                Medal Cabinet ({medals.length} Total)
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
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
  );
};

export default Extracurricular;