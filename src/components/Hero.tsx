import React from 'react';
import Navbar from './Navbar';
import { Hills, Sky } from './Scenery';

interface HeroProps {
  onShowSample: () => void;
  /** The upload form. */
  children: React.ReactNode;
}

export default function Hero({ onShowSample, children }: HeroProps) {
  return (
    <section className="on-dark relative overflow-hidden rounded-[28px] bg-[#28609c] text-white">
      <Sky />
      <Hills className="h-[170px]" />
      <Navbar>
        <button type="button" onClick={onShowSample} className="cursor-pointer py-3 underline-offset-4 hover:underline">
          See a sample report
        </button>
      </Navbar>

      {/* The bottom padding is the room the hills need, so the form can grow without covering them. */}
      <div className="relative flex flex-col items-center px-3 pb-[200px] pt-6 text-center md:px-8">
        <h1 className="text-balance text-[clamp(34px,3.6vw,54px)] font-semibold leading-[1.05] tracking-[-0.035em]">
          Get your resume ready to send
        </h1>
        <p className="mt-3 text-balance text-lg leading-normal">
          See your score, stronger wording for weak lines, and what the job asks for that you left out.
        </p>
        {children}
      </div>
    </section>
  );
}

const FEATURES = [
  ['Rewritten lines', 'Weak lines reworded, with brackets where your own facts go.'],
  ['Job match', 'How well you fit a posting, and which skills are missing.'],
  ['Interview practice', 'Ten likely questions, each with a suggested answer.'],
  ['Cover letter', 'A first draft from your resume that you can edit.'],
];

/** Everything below the hero on the home page. */
export function Features() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-16 md:px-6">
      <h2 className="text-3xl font-semibold tracking-[-0.03em]">What you get</h2>
      <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(([name, text]) => (
          <div key={name}>
            <dt className="text-lg font-semibold">{name}</dt>
            <dd className="mt-1.5 text-[17px] leading-normal text-mute">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
