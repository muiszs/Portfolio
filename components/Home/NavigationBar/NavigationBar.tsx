'use client';

import React, { useState } from 'react';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
];

const NavigationBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/95 backdrop-blur-sm border-b-[3px] border-black">
      <nav className="mx-auto flex max-w-[55rem] items-center justify-between gap-3 px-4 py-3 md:px-6">

        {/* Left: Brand / Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-sm md:text-base font-black uppercase tracking-tight text-[#FFD60A] hover:text-white transition-colors"
        >
          Ahmad M.
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="rounded-md border-2 border-transparent px-3 py-1.5 text-xs font-black uppercase tracking-wide text-[#FFFCE0]/80 hover:text-black hover:bg-[#FFD60A] hover:border-black hover:shadow-[2px_2px_0_0_#000] transition-all"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right: Download CV + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="/Ahmad_Muizzuddin_CV.pdf"
            download="Ahmad_Muizzuddin_CV"
            className="inline-flex items-center gap-2 rounded-xl border-[3px] border-black bg-[#FFFCE0] px-3.5 py-1.5 md:px-5 md:py-2 text-[11px] md:text-xs font-black uppercase tracking-wide text-black shadow-[4px_4px_0_0_#000] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FFD60A] hover:shadow-[5px_5px_0_0_#000] active:translate-y-0.5 active:shadow-[2px_2px_0_0_#000]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 md:h-4 md:w-4"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download CV</span>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden rounded-lg border-2 border-black bg-[#FFD60A] p-2 text-black shadow-[3px_3px_0_0_#000] active:translate-y-0.5 active:shadow-[1px_1px_0_0_#000]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t-[3px] border-black bg-slate-900 px-4 py-3">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="w-full text-left rounded-md border-2 border-black bg-[#FFFCE0] px-3 py-2 text-xs font-black uppercase text-black shadow-[3px_3px_0_0_#000] hover:bg-[#FFD60A] active:translate-y-0.5 active:shadow-[1px_1px_0_0_#000] transition-all"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default NavigationBar;