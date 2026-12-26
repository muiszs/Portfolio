"use client";
import React, { useState } from 'react';
import Image from 'next/image';

type TabType = 'experience' | 'education';

const TripleESection = () => {
  const [activeTab, setActiveTab] = useState<TabType>('experience');

  const tabs: { id: TabType; label: string }[] = [
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
  ];

  return (
    <div id='experience' className="bg-slate-900 flex justify-center px-3 pb-16 sm:px-6 md:px-8 scroll-mt-20">
      <div className="relative w-full max-w-4xl mt-4 sm:mt-8 md:mt-12">

        {/* TABS CONTAINER */}
        <div className="flex items-end px-2 sm:px-4 relative z-20 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative flex-1 sm:flex-none whitespace-nowrap
                  px-4 py-2 sm:px-8 sm:py-3 md:px-10 md:py-3
                  text-sm sm:text-base md:text-lg font-black capitalize
                  rounded-t-2xl transition-all duration-200
                  border-t-2 border-l-2 border-r-2
                  ${isActive
                    ? 'bg-yellow-400 border-black text-black z-30 -mb-[2px] pb-2 sm:pb-3'
                    : 'bg-yellow-300 border-black/60 text-black/70 hover:bg-yellow-400/80 z-10'
                  }
                `}
                style={{
                  borderBottomRightRadius: isActive ? 0 : '1rem',
                  borderBottomLeftRadius: isActive ? 0 : '1rem',
                  borderBottomWidth: isActive ? 0 : '2px',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* FOLDER BODY */}
        <div className="relative bg-yellow-400 border-2 border-black rounded-b-2xl sm:rounded-b-3xl rounded-tr-2xl sm:rounded-tr-3xl p-4 sm:p-6 md:p-8 shadow-[4px_4px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_rgba(0,0,0,1)] z-10 min-h-[300px] sm:min-h-[400px]">

          <div className="absolute inset-0 rounded-b-2xl sm:rounded-b-3xl rounded-tr-2xl sm:rounded-tr-3xl border-b-4 border-r-4 border-yellow-500/50 pointer-events-none"></div>

          <div className="relative z-20">
            {/* ================= EXPERIENCE TAB ================= */}
            {activeTab === 'experience' && (
            <div className="animate-fade-in">
              <h2 className="text-2xl sm:text-3xl text-black font-black mb-4 sm:mb-6 uppercase tracking-wider border-b-[3px] border-black inline-block pb-1">
                Experience
              </h2>

              <div className="space-y-6 text-black">

                {/* Watson */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
                  <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 border-black bg-[#FFFCE0] shadow-[4px_4px_0_0_#000] flex items-center justify-center overflow-hidden p-2">
                    <Image
                      src="/logo/logo_watsons_mobile.avif"
                      alt="Watsons Logo"
                      width={64}
                      height={64}
                      className="object-contain w-full h-full"
                    />
                  </div>

                  <div className="text-center sm:text-left flex-1 min-w-0">
                    <h3 className="text-lg sm:text-2xl font-black text-black">
                      Warehouse Assistant (Part-time)
                    </h3>

                    <p className="text-black font-semibold text-sm sm:text-base mt-0.5">
                      Watsons{' '}
                      <span className="text-black/60 font-medium">• Nov. 2026 - Present</span>
                    </p>

                    <ul className="list-disc list-outside pl-5 mt-2 space-y-1.5 marker:text-black/70 text-sm sm:text-base text-black/90 font-medium text-justify">
                      <li>
                        Assist with general daily warehouse operations including sorting, packing, counting and arranging inventory.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Infineon */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
                  <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 border-black bg-[#FFFCE0] shadow-[4px_4px_0_0_#000] flex items-center justify-center overflow-hidden p-2">
                    <Image
                      src="/logo/infineon-logo.png"
                      alt="Infineon Technologies"
                      width={64}
                      height={64}
                      className="object-contain w-full h-full"
                    />
                  </div>

                  <div className="text-center sm:text-left flex-1 min-w-0">
                    <h3 className="text-lg sm:text-2xl font-black text-black">
                      Industrial Trainee - Data Scientist
                    </h3>

                    <p className="text-black font-semibold text-sm sm:text-base mt-0.5">
                      Infineon Technologies AG{' '}
                      <span className="text-black/60 font-medium">• Mar. 2026 - Sep. 2026</span>
                    </p>

                    <ul className="list-disc list-outside pl-5 mt-2 space-y-1.5 marker:text-black/70 text-sm sm:text-base text-black/90 font-medium text-justify">
                      <li>
                        Developed a responsive enterprise web dashboard integrating SAP, MES, and GPN Work-in-Progress (WIP) systems.
                      </li>
                      <li>
                        Orchestrated end-to-end cloud deployments on Red Hat OpenShift by authoring Kubernetes YAML manifests, utilizing Docker multi-stage builds, Podman, and automated webhook GitLab CI/CD pipelines across build, staging, and production namespaces.
                      </li>
                      <li>
                        Implemented secure OIDC sidecar authentication via Helm charts to enforce role-based access control and retrieve user identity details through MIAMI integration.
                      </li>
                      <li>
                        Executed robust ETL pipelines from Denodo Marketplace, performing data cleansing and mapping in Python to reconcile WIP data and deliver curated datasets for downstream supply chain optimization.
                      </li>
                      <li>
                        Authored comprehensive system documentation detailing development deployment architectures and ETL processes.
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          )}

            {/* ================= EDUCATION TAB ================= */}
            {activeTab === 'education' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl sm:text-3xl text-black font-black mb-4 sm:mb-6 uppercase tracking-wider border-b-[3px] border-black inline-block pb-1">
                  Education
                </h2>

                <div className="space-y-4 sm:space-y-6 text-black">
                  {/* Bachelor Degree */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
                    <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl border-2 border-black bg-[#FFFCE0] shadow-[4px_4px_0_0_#000] flex items-center justify-center overflow-hidden p-2">
                      <Image
                        src="/logo/iiumlogo.png"
                        alt="IIUM Logo"
                        width={80}
                        height={80}
                        className="object-contain w-full h-full"
                      />
                    </div>

                    <div className="text-center sm:text-left">
                      <h3 className="text-lg sm:text-2xl font-black text-black">
                        Bachelor of Computer Science (Honours)
                      </h3>

                      <p className="text-black font-semibold text-sm sm:text-base mt-0.5">
                        International Islamic University Malaysia{' '}
                        <span className="text-black/60 font-medium">• Oct. 2022 - Sep. 2026</span>
                      </p>

                      <p className="text-black/90 font-medium text-sm sm:text-base mt-1">
                        Specialized in Data Science and Computational Intelligence
                      </p>

                      <span className="inline-block mt-2 rounded-md border-2 border-black bg-[#FFFCE0] px-3 py-1 text-xs sm:text-sm font-black uppercase text-black shadow-[2px_2px_0_0_#000]">
                        CGPA: 3.58
                      </span>
                    </div>
                  </div>

                  {/* Foundation Studies */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
                    <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl border-2 border-black bg-[#FFFCE0] shadow-[4px_4px_0_0_#000] flex items-center justify-center overflow-hidden p-2">
                      <Image
                        src="/logo/iiumlogo.png"
                        alt="IIUM Logo"
                        width={80}
                        height={80}
                        className="object-contain w-full h-full"
                      />
                    </div>

                    <div className="text-center sm:text-left">
                      <h3 className="text-lg sm:text-2xl font-black text-black">
                        Foundation Studies in Engineering and Computer Science
                      </h3>

                      <p className="text-black font-semibold text-sm sm:text-base mt-0.5">
                        International Islamic University Malaysia{' '}
                        <span className="text-black/60 font-medium">• Aug. 2021 - Jul. 2022</span>
                      </p>

                      <span className="inline-block mt-2 rounded-md border-2 border-black bg-[#FFFCE0] px-3 py-1 text-xs sm:text-sm font-black uppercase text-black shadow-[2px_2px_0_0_#000]">
                        CGPA: 3.39
                      </span>
                    </div>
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