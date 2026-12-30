import { useId } from 'react';

// The Daybreak landscape. Decorative only.

export function Sky() {
  const id = useId();
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#143b6b" />
          <stop offset="0.36" stopColor="#28609c" />
          <stop offset="0.58" stopColor="#7fa9cf" />
          <stop offset="0.76" stopColor="#f3cfae" />
          <stop offset="1" stopColor="#ffc27d" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id})`} />
    </svg>
  );
}

const HILLS = [
  ['M0 190C120 150 210 96 330 120S560 214 700 176 930 70 1080 104s220 90 336 60V420H0z', '#8fb0ad', '#cfd3b8'],
  ['M0 250c150-60 260-20 400 14s250 30 390-16 300-96 420-60 140 50 206 46V420H0z', '#5d8f84', '#a9bd98'],
  ['M0 306c180-76 330-52 520-6s330 44 500-8 280-62 396-26V420H0z', '#4b8769', '#2b6356'],
  ['M0 372c220-60 420-40 640-10s460 10 776-46V420H0z', '#235a4c', '#12393a'],
];

export function Hills({ className }: { className: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1416 420"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute bottom-0 left-0 w-full ${className}`}
    >
      <defs>
        {HILLS.map(([, top, bottom], i) => (
          <linearGradient key={i} id={`${id}${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={top} />
            <stop offset=".8" stopColor={bottom} />
          </linearGradient>
        ))}
      </defs>
      {HILLS.map(([d], i) => (
        <path key={i} d={d} fill={`url(#${id}${i})`} />
      ))}
    </svg>
  );
}
