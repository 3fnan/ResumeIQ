'use client';

import React, { useState } from 'react';
import {
  Award, BookOpen, Briefcase, CheckCircle2, ChevronDown, FileText, Mail,
  MessageSquare, PenLine, Printer, RefreshCw, Star, TriangleAlert, type LucideIcon,
} from 'lucide-react';
import { ResumeAnalysisResult } from '../types';
import Navbar from './Navbar';

interface DashboardProps {
  /** What was checked, e.g. the file name. */
  title: string;
  data: ResumeAnalysisResult;
  onReset: () => void;
}

const READY_SCORE = 80;

const button =
  'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line bg-white px-4 text-base font-semibold hover:bg-sky-soft';

const FILTERS = [
  ['all', 'All'],
  ['technical', 'Technical'],
  ['personal', 'HR and behavioral'],
] as const;

export default function Dashboard({ title, data, onReset }: DashboardProps) {
  const [tab, setTab] = useState('Overview');
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>('all');
  const [coverLetterText, setCoverLetterText] = useState(data.cover_letter);

  const score = data.ats_score;
  const match = data.job_match;
  const questions = data.interview_prep;
  // Job-specific rewrites first: they matter most for this application.
  const jobRewrites = match?.resume_improvements ?? [];
  const rewrites = [
    ...jobRewrites,
    ...data.resume_improvements.filter((item) => !jobRewrites.some((job) => job.original === item.original)),
  ];

  const skills: Record<string, string[]> = {};
  data.categorized_skills.forEach((s) => (skills[s.category] ??= []).push(s.name));

  const tabs = [
    'Overview', 'ATS insights', 'Skills', ...(match ? ['Job match'] : []), 'Improvements', 'Interview prep', 'Cover letter',
  ];
  const stats = [
    [data.categorized_skills.length, 'Skills found'],
    [data.grammar_issues.length, 'Grammar issues'],
    [questions.length, 'Practice questions'],
    [match ? `${match.match_percentage}%` : 'None', 'Job match'],
  ];

  const downloadQuestions = () =>
    downloadText(
      questions
        .map(
          (q, i) =>
            `${i + 1}. ${q.question}\nSuggested answer: ${q.suggested_answer}\nLikely follow-up: ${q.follow_up_question}\n`
        )
        .join('\n'),
      'interview_questions.txt'
    );

  // Every section stays in the page so that printing can show them all.
  // Long cards print as plain blocks: browsers overlap text when they split a grid or flex box across pages.
  const panel = (name: string) => `${tab === name ? 'grid' : 'hidden'} mt-6 gap-6 print:mt-5 print:gap-5`;

  return (
    <>
      <div className="no-print border-b border-line">
        <div className="mx-auto max-w-[1280px]">
          <Navbar />
        </div>
      </div>
      <main className="mx-auto min-h-[80vh] max-w-[1280px] px-5 pb-16 pt-10 md:px-10 print:min-h-0 print:max-w-none">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-b border-line pb-7 print:pb-4">
          <div className="min-w-0">
            <h1 className="text-[2rem] font-bold leading-tight tracking-[-0.03em]">Analysis report</h1>
            <p className="mt-1 break-words text-[1.0625rem] text-mute">{title}</p>
          </div>
          <div className="no-print flex flex-wrap gap-3">
            <button type="button" onClick={onReset} className={button}>
              <RefreshCw aria-hidden="true" className="h-[18px] w-[18px]" />
              Check another resume
            </button>
            <button type="button" onClick={() => window.print()} className={`${button} !border-sky !bg-sky text-white hover:!bg-[#163d6b]`}>
              <Printer aria-hidden="true" className="h-[18px] w-[18px]" />
              Print or save PDF
            </button>
          </div>
        </div>

        <nav aria-label="Report sections" className="no-print mt-7 flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-line bg-mist p-1">
          {tabs.map((name) => (
            <button
              key={name}
              type="button"
              aria-current={tab === name ? 'true' : undefined}
              onClick={() => setTab(name)}
              className={`min-h-11 cursor-pointer rounded-lg px-3.5 text-base font-medium ${
                tab === name ? 'bg-white text-ink shadow-sm' : 'text-mute hover:text-ink'
              }`}
            >
              {name}
            </button>
          ))}
        </nav>

        <section aria-label="Overview" className={`${panel('Overview')} md:grid-cols-6 print:grid print:grid-cols-6`}>
          <Card icon={Award} title="Resume score" className="md:col-span-2 print:col-span-2">
            <Gauge value={score} unit="/ 100" color={score >= READY_SCORE ? '#2b7a55' : score >= 60 ? '#e09410' : '#a3241b'} />
            <Verdict>{score >= READY_SCORE ? 'Ready to send' : score >= 60 ? 'Needs some work' : 'Needs a lot of work'}</Verdict>
          </Card>
          <Card icon={FileText} title="Summary" className="md:col-span-4 print:col-span-4">
            <div className="flex h-full flex-col justify-between gap-6">
              <p className="text-lg leading-relaxed">{data.resume_summary}</p>
              <dl className="grid grid-cols-2 gap-5 border-t border-line pt-5 sm:grid-cols-4 print:grid-cols-4">
                {stats.map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="text-[0.9375rem] text-mute">{label}</dt>
                    <dd className="text-2xl font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Card>
          <Card icon={BookOpen} title="Why this score" className="md:col-span-3 print:col-span-3">
            <p className="whitespace-pre-line leading-relaxed">{data.ats_explanation}</p>
          </Card>
          <Card icon={Star} title="Top tips" className="md:col-span-3 print:col-span-3">
            <dl className="space-y-4">
              {data.improvement_tips.map((tip, i) => (
                <div key={i}>
                  <dt className="font-semibold text-sky">{tip.category}</dt>
                  <dd className="mt-0.5 leading-normal">{tip.description}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </section>

        <section aria-label="ATS insights" className={`${panel('ATS insights')} md:grid-cols-6 print:grid print:grid-cols-6`}>
          <Card icon={CheckCircle2} title="Strengths" tone="good" className="md:col-span-3 print:col-span-3">
            <Points items={data.strengths} empty="Nothing listed." icon={CheckCircle2} iconClass="text-good" />
          </Card>
          <Card icon={TriangleAlert} title="Weaknesses" tone="bad" className="md:col-span-3 print:col-span-3">
            <Points items={data.weaknesses} empty="Nothing listed." icon={TriangleAlert} iconClass="text-danger" />
          </Card>
          <Card title="Missing keywords" className="md:col-span-2 print:col-span-2">
            <Chips items={data.missing_keywords} empty="None missing." />
          </Card>
          <Card title="Grammar" className="md:col-span-2 print:col-span-2">
            <Points items={data.grammar_issues} empty="No problems found." />
          </Card>
          <Card title="Layout" className="md:col-span-2 print:col-span-2">
            <Points items={data.formatting_suggestions} empty="No changes suggested." />
          </Card>
        </section>

        <section aria-label="Skills" className={`${panel('Skills')} print:block`}>
          <Card icon={Star} title="Skills on your resume">
            {data.categorized_skills.length === 0 && <p className="text-mute">No skills found.</p>}
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 print:grid-cols-3">
              {Object.entries(skills).map(([category, names]) => (
                <div key={category} className="break-inside-avoid rounded-xl border border-line p-5">
                  <h3 className="mb-3.5 border-b border-line pb-2.5 font-semibold">{category}</h3>
                  <Chips items={names} empty="" />
                </div>
              ))}
            </div>
          </Card>
        </section>

        {match && (
          <section aria-label="Job match" className={`${panel('Job match')} md:grid-cols-3 print:grid print:grid-cols-3`}>
            <Card icon={Briefcase} title="Match score">
              <Gauge value={match.match_percentage} unit="%" color="#1d4d86" />
              <Verdict>
                {match.match_percentage >= 80 ? 'Strong match' : match.match_percentage >= 60 ? 'Fair match' : 'Weak match'}
              </Verdict>
            </Card>
            <Card icon={TriangleAlert} title="Missing skills" note="The job asks for these. Add the ones you have.">
              <Chips items={match.missing_skills} empty="Nothing the job asks for is missing." />
            </Card>
            <Card icon={Star} title="Recommended skills" note="These would strengthen your application.">
              <Chips items={match.recommended_skills} empty="No other suggestions." />
            </Card>
          </section>
        )}

        <section aria-label="Improvements" className={`${panel('Improvements')} print:block`}>
          <Card
            long
            icon={PenLine}
            title="Rewritten lines"
            note="AI wrote these. Check every claim, and replace the words in [brackets] with your own facts."
          >
            {rewrites.length === 0 && <p className="text-mute">No lines to rewrite.</p>}
            <div className="space-y-5">
              {rewrites.map((item, i) => (
                <article key={i} className="break-inside-avoid rounded-xl border border-line p-5">
                  <div className="grid gap-x-8 gap-y-5 md:grid-cols-2 print:grid-cols-2">
                    <div>
                      <h3 className="text-[0.9375rem] font-semibold text-mute">Original</h3>
                      <p className="mt-1 leading-relaxed">{item.original}</p>
                    </div>
                    <div>
                      <h3 className="text-[0.9375rem] font-semibold text-good">Improved</h3>
                      <p className="mt-1 font-medium leading-relaxed">{item.improved}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-4">
                    <p className="flex-[1_1_300px] text-[0.9375rem] leading-normal text-mute">{item.rationale}</p>
                    <CopyButton text={item.improved} label="Copy line" />
                  </div>
                </article>
              ))}
            </div>
          </Card>
        </section>

        <section aria-label="Interview prep" className={`${panel('Interview prep')} print:block`}>
          <Card long icon={MessageSquare} title="Practice questions" note="Answer out loud first, then open the question to compare.">
            <div className="no-print mb-5 flex flex-wrap gap-2">
              {FILTERS.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                  className={filter === value ? `${button} !border-sky !bg-sky text-white` : button}
                >
                  {label}
                </button>
              ))}
              <button type="button" onClick={downloadQuestions} className={`${button} md:ml-auto`}>
                Download questions
              </button>
            </div>
            <ol className="space-y-3">
              {/* Filtered-out questions stay in the page, so numbers do not change and print shows them all. */}
              {questions.map((q, i) => (
                <li
                  key={i}
                  className={`break-inside-avoid rounded-xl border border-line print:list-item ${
                    filter === 'all' || (q.type === 'technical') === (filter === 'technical') ? '' : 'hidden'
                  }`}
                >
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-start gap-3 rounded-xl p-4 text-[1.0625rem] font-medium leading-snug hover:bg-mist [&::-webkit-details-marker]:hidden">
                      <span className="w-6 shrink-0 text-mute">{i + 1}</span>
                      <span className="flex-1">{q.question}</span>
                      <ChevronDown aria-hidden="true" className="no-print h-5 w-5 shrink-0 group-open:rotate-180" />
                    </summary>
                    <div className="max-w-[48em] space-y-3 pb-5 pl-[52px] pr-5 pt-2 leading-relaxed print:pt-0">
                      <p className="whitespace-pre-line">{q.suggested_answer}</p>
                      {q.follow_up_question && (
                        <p>
                          <strong className="font-semibold">They may follow up with: </strong>
                          {q.follow_up_question}
                        </p>
                      )}
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </Card>
        </section>

        <section aria-label="Cover letter" className={`${panel('Cover letter')} print:mt-0 print:block print:break-before-page`}>
          <div className="no-print">
            <Card icon={Mail} title="Cover letter" note="Check every claim, and fill in anything in [brackets]. You can edit the text here.">
              <div className="mb-4 flex flex-wrap gap-2">
                <CopyButton text={coverLetterText} label="Copy letter" />
                <button type="button" onClick={() => downloadText(coverLetterText, 'cover_letter.txt')} className={button}>
                  Download letter
                </button>
              </div>
              <textarea
                aria-label="Cover letter"
                className="block min-h-[440px] w-full resize-y rounded-xl border border-[#7b9097] bg-white p-5 leading-relaxed [field-sizing:content] md:p-7"
                value={coverLetterText}
                onChange={(e) => setCoverLetterText(e.target.value)}
              />
            </Card>
          </div>
          {/* A textarea prints only its visible rows, so print the full text instead. */}
          <div className="hidden whitespace-pre-wrap text-base leading-normal print:block">{coverLetterText}</div>
        </section>
      </main>
    </>
  );
}

interface CardProps {
  icon?: LucideIcon;
  title: string;
  note?: string;
  tone?: 'good' | 'bad';
  /** Too long for one printed page, so it may split. */
  long?: boolean;
  className?: string;
  children: React.ReactNode;
}

function Card({ icon: Icon, title, note, tone, long, className = '', children }: CardProps) {
  const header = { good: 'bg-[#e8f4ed] text-good', bad: 'bg-[#fbeceb] text-danger', plain: '' }[tone ?? 'plain'];
  return (
    <div className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white print:block print:overflow-visible ${long ? '' : 'break-inside-avoid'} ${className}`}>
      <div className={`border-b border-line px-6 py-4 print:px-4 print:py-2.5 ${header}`}>
        <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-[-0.015em]">
          {Icon && <Icon aria-hidden="true" className={`h-5 w-5 shrink-0 ${tone ? '' : 'text-sky'}`} />}
          {title}
        </h2>
        {note && <p className="no-print mt-1 text-[0.9375rem] text-mute">{note}</p>}
      </div>
      <div className="flex-1 p-6 print:p-4">{children}</div>
    </div>
  );
}

function Gauge({ value, unit, color }: { value: number; unit: string; color: string }) {
  return (
    <div className="relative mx-auto h-36 w-36">
      <svg aria-hidden="true" viewBox="0 0 144 144" className="h-full w-full -rotate-90" fill="none" strokeWidth="11">
        <circle cx="72" cy="72" r="62" stroke="#e3e9eb" />
        <circle cx="72" cy="72" r="62" stroke={color} strokeLinecap="round" pathLength="100" strokeDasharray={`${value} 100`} />
      </svg>
      <p className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold leading-none">{value}</span>
        <span className="mt-1 text-[0.9375rem] text-mute">{unit}</span>
      </p>
    </div>
  );
}

function Verdict({ children }: { children: React.ReactNode }) {
  return <p className="mx-auto mt-5 w-fit rounded-full border border-line px-4 py-1.5 font-semibold">{children}</p>;
}

function Chips({ items, empty }: { items: string[]; empty: string }) {
  if (items.length === 0) return <p className="text-mute">{empty}</p>;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <li key={i} className="rounded-lg border border-line bg-mist px-3 py-1 text-[0.9375rem] font-medium">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Points({ items, empty, icon: Icon, iconClass }: { items: string[]; empty: string; icon?: LucideIcon; iconClass?: string }) {
  if (items.length === 0) return <p className="text-mute">{empty}</p>;
  return (
    <ul className={`space-y-3 leading-normal ${Icon ? '' : 'list-disc pl-5 marker:text-mute'}`}>
      {items.map((item, i) =>
        Icon ? (
          <li key={i} className="flex items-start gap-3">
            <Icon aria-hidden="true" className={`mt-1 h-[18px] w-[18px] shrink-0 ${iconClass}`} />
            {item}
          </li>
        ) : (
          <li key={i}>{item}</li>
        )
      )}
    </ul>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API unavailable (non-secure context / permission denied)
      fallbackCopy(text);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" onClick={handleCopy} aria-live="polite" className={`${button} no-print`}>
      {copied ? 'Copied' : label}
    </button>
  );
}

// Trigger a client-side download of plain text.
function downloadText(content: string, filename: string) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Fallback for browsers/contexts where navigator.clipboard is unavailable.
function fallbackCopy(text: string) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } finally {
    ta.remove();
  }
}
