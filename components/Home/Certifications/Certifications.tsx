'use client';

import React from 'react';
import Image from 'next/image';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  link: string;
  logo: string;
  badgeColor?: string;
}

const certifications: Certification[] = [
  {
    title: 'Red Hat Certified OpenShift Administrator',
    issuer: 'Red Hat',
    date: '2025',
    credentialId: 'REDHAT-2025-XXXX',
    link: 'https://www.credly.com/',
    logo: '/logo/red-hat.svg',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2024',
    credentialId: 'AWS-CP-XXXX',
    link: 'https://www.credly.com/',
    logo: '/logo/aws.png',
  },
  {
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google / Coursera',
    date: '2024',
    credentialId: 'COURSERA-XXXX',
    link: 'https://coursera.org/',
    logo: '/logo/google.png',
  },
  {
    title: 'Microsoft Certified: Azure Data Fundamentals',
    issuer: 'Microsoft',
    date: '2024',
    credentialId: 'AZURE-DP-XXXX',
    link: 'https://learn.microsoft.com/',
    logo: '/logo/microsoft.png',
  },
];

const Certifications = () => {
  return (
    <div id='certifications' className="bg-slate-900 flex justify-center px-3 pb-20 sm:px-6 md:px-8 scroll-mt-20">
      <div className="relative w-full max-w-4xl mt-4 sm:mt-8">
        
        {/* Section Header — matches folder typography */}
        <div className="mb-5 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl text-yellow-400 font-black uppercase tracking-wider border-b-[3px] border-yellow-400 inline-block pb-1">
            Certifications
          </h2>
          <p className="text-slate-400 font-semibold text-sm sm:text-base mt-2">
            Verified cloud, data, and engineering credentials.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="relative flex flex-col sm:flex-row items-start gap-4 rounded-2xl border-[3px] border-black bg-[#FFFCE0] p-4 sm:p-5 text-black shadow-[6px_6px_0_0_#000] transition-transform duration-150 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#000]"
            >
              {/* Decorative top yellow stripe like the ID card */}
              <div className="absolute top-0 left-0 right-0 h-2.5 bg-[#FFD60A] border-b-2 border-black rounded-t-[13px]" />

              {/* Issuer Logo */}
              <div className="shrink-0 mt-2 w-14 h-14 sm:w-16 sm:h-16 rounded-xl border-2 border-black bg-white shadow-[3px_3px_0_0_#000] flex items-center justify-center overflow-hidden p-2">
                <Image
                  src={cert.logo}
                  alt={cert.issuer}
                  width={48}
                  height={48}
                  className="object-contain w-full h-full"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 min-w-0 mt-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-red-600">
                  {cert.issuer} • {cert.date}
                </span>

                <h3 className="text-base sm:text-lg font-black uppercase leading-tight mt-0.5">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <p className="text-[11px] font-bold text-black/60 mt-1">
                    Credential ID: {cert.credentialId}
                  </p>
                )}

                <div className="mt-3">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border-2 border-black bg-black px-3 py-1 text-[10px] sm:text-xs font-black uppercase text-[#FFD60A] shadow-[2px_2px_0_0_#000] hover:bg-[#FFD60A] hover:text-black transition-colors"
                  >
                    Verify Credential ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Certifications;