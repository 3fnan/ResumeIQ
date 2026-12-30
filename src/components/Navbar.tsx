import React from 'react';

/** Brand on the left, any page-specific links on the right. */
export default function Navbar({ children }: { children?: React.ReactNode }) {
  return (
    <header className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-6 md:px-10">
      <span className="inline-flex items-center gap-2.5 text-[21px] font-bold tracking-[-0.03em]">
        {/* Same mark as src/app/icon.svg */}
        <svg aria-hidden="true" width="28" height="28" viewBox="0 0 32 32" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 7h24M4 16h11" stroke="currentColor" />
          <path d="M13 22.5l5 5 10-11" stroke="#ffb23e" />
        </svg>
        ResumeIQ
      </span>
      {children && (
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-7 gap-y-1 text-base font-medium">
          {children}
        </nav>
      )}
    </header>
  );
}
