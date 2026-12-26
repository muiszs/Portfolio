"use client";
import React, { useState } from 'react';

type TabType = 'education' | 'experience' | 'extracurricular';

const TripleESection = () => {
  const [activeTab, setActiveTab] = useState<TabType>('education');

  const tabs: { id: TabType; label: string }[] = [
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'extracurricular', label: 'Extracurricular' },
  ];

  return (  
    <div className="bg-slate-900 flex justify-center px-3 pb-16 sm:px-6 md:px-8">
      <div className="relative w-full max-w-4xl mt-4 sm:mt-8 md:mt-12">

        {/* TABS CONTAINER
            No negative margin here. Tabs sit flush above the folder body.
            align-items: flex-end so tabs align on their bottom edge.
            overflow-visible so active tab's z-index can overlap the body. */}
        <div className="flex items-end px-2 sm:px-4 relative z-20 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative flex-1 sm:flex-none whitespace-nowrap
                  px-3 py-2 sm:px-6 sm:py-3 md:px-8 md:py-3
                  text-sm sm:text-base md:text-lg font-semibold capitalize
                  rounded-t-2xl transition-all duration-200
                  border-t-2 border-l-2 border-r-2
                  ${isActive
                    ? 'bg-yellow-400 border-black text-black z-30 -mb-[2px] pb-2 sm:pb-3'
                    : 'bg-yellow-300 border-black/50 text-black/70 hover:bg-yellow-400/80 z-10'
                  }
                `}
                style={{
                  borderBottomRightRadius: isActive ? 0 : '1rem',
                  borderBottomLeftRadius: isActive ? 0 : '1rem',
                  // Inactive tabs sit slightly behind the folder body's top border
                  borderBottomWidth: isActive ? 0 : '2px',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* FOLDER BODY
            -mt-[2px] pulls the body up under the tabs so their bottom borders meet cleanly.
            z-10 is BELOW active tab (z-30) but ABOVE inactive tabs (z-10 is same — 
            so we rely on DOM order: body comes after tabs, so it paints on top of 
            inactive tabs unless they have higher z. We give inactive tabs z-0 and body z-10.) */}
        <div className="relative bg-yellow-400 border-2 border-black rounded-b-2xl sm:rounded-b-3xl rounded-tr-2xl sm:rounded-tr-3xl p-4 sm:p-6 md:p-8 shadow-[4px_4px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_rgba(0,0,0,1)] z-10 min-h-[300px] sm:min-h-[400px]">

          <div className="absolute inset-0 rounded-b-2xl sm:rounded-b-3xl rounded-tr-2xl sm:rounded-tr-3xl border-b-4 border-r-4 border-yellow-500/50 pointer-events-none"></div>

          <div className="relative z-20">
            {activeTab === 'education' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6 uppercase tracking-wider border-b-2 border-black inline-block pb-1">
                  Education
                </h2>
                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold">B.S. Computer Science</h3>
                    <p className="text-black/70 font-medium text-sm sm:text-base">
                      University of Technology • 2018 - 2022
                    </p>
                    <p className="mt-2 text-sm sm:text-base">
                      Graduated with Honors. Specialized in Frontend Architecture and UI/UX design.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6 uppercase tracking-wider border-b-2 border-black inline-block pb-1">
                  Experience
                </h2>
                <div className="space-y-4 sm:space-y-6">
                  <div className="relative pl-5 sm:pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-0 before:w-0.5 before:bg-black/20">
                    <div className="absolute left-[-4px] top-2 w-2.5 h-2.5 bg-black rounded-full"></div>
                    <h3 className="text-lg sm:text-xl font-bold">Senior Frontend Developer</h3>
                    <p className="text-black/70 font-medium text-sm sm:text-base">
                      Tech Corp • 2022 - Present
                    </p>
                    <ul className="list-disc list-inside mt-2 space-y-1 marker:text-black/50 text-sm sm:text-base">
                      <li>Led a team of 4 developers to rebuild the core dashboard.</li>
                      <li>Improved Lighthouse performance scores by 40%.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'extracurricular' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6 uppercase tracking-wider border-b-2 border-black inline-block pb-1">
                  Extracurricular
                </h2>
                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold">Open Source Contributor</h3>
                    <p className="text-black/70 font-medium text-sm sm:text-base">
                      Various Projects • 2020 - Present
                    </p>
                    <p className="mt-2 text-sm sm:text-base">
                      Contributed UI components to popular React libraries. Organized local hackathons.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="absolute bottom-4 right-4 w-8 h-8 sm:w-12 sm:h-12 border-r-4 border-b-4 border-black/10 rounded-br-2xl sm:rounded-br-3xl"></div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default TripleESection;