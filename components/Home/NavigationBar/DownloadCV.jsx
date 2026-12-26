import React from 'react';

const DownloadCV = () => {
  return (
    <div className='w-full flex justify-end px-4 pt-6 md:px-6 md:pt-8'>
      <a
        href='/Ahmad_Muizzuddin_CV.pdf'
        download='Ahmad_Muizzuddin_CV'
        className='inline-flex items-center gap-2.5 rounded-xl border-[3px] border-black bg-[#FFFCE0] px-5 py-2.5 md:px-6 md:py-3 text-xs md:text-sm font-black uppercase tracking-wide text-black shadow-[5px_5px_0_0_#000] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FFD60A] hover:shadow-[7px_7px_0_0_#000] active:translate-y-0.5 active:shadow-[2px_2px_0_0_#000]'
      >
        <svg
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2.5'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='h-4 w-4 md:h-5 md:w-5'
        >
          <path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' />
          <polyline points='7 10 12 15 17 10' />
          <line x1='12' y1='15' x2='12' y2='3' />
        </svg>
        <span>Download Resume</span>
      </a>
    </div>
  );
};

export default DownloadCV;