'use client';

import React, { useState } from 'react';
import { AlertCircle, FileText, Upload } from 'lucide-react';

interface ResumeUploadProps {
  onAnalyze: (file: File, jobDescription: string) => Promise<void>;
  isLoading: boolean;
  /** Error from the last analysis, if it failed. */
  error: string | null;
}

export default function ResumeUpload({ onAnalyze, isLoading, error }: ResumeUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [fileError, setFileError] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    e.target.value = ''; // so picking the same file again still fires a change
    if (!selected) return;
    if (selected.type !== 'application/pdf' && !selected.name.toLowerCase().endsWith('.pdf')) {
      setFileError('That file is not a PDF. Save your resume as a PDF and choose it again.');
      return;
    }
    // Must match MAX_FILE_BYTES in the API route
    if (selected.size > 4 * 1024 * 1024) {
      setFileError('That PDF is over 4 MB. Choose a smaller one.');
      return;
    }
    setFileError(null);
    setFile(selected);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setFileError('Choose your resume first.');
      return;
    }
    onAnalyze(file, jobDescription);
  };

  const message = fileError ?? error;
  const Icon = file ? FileText : Upload;

  return (
    <div className="mt-8 w-full max-w-[1040px] text-left text-ink">
      {message && !isLoading && (
        <p role="alert" className="mb-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-base font-medium text-danger">
          <AlertCircle aria-hidden="true" className="h-5 w-5 shrink-0" />
          {message}
        </p>
      )}

      {isLoading ? (
        <div role="status" className="overflow-hidden rounded-3xl bg-white p-7 shadow-sheet ring-[6px] ring-white/20">
          <p className="text-xl font-semibold tracking-[-0.02em]">Reading your resume</p>
          <p className="mt-1 text-base text-mute">This can take up to a minute. Keep this page open.</p>
          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-sky-soft">
            <div className="loading-bar h-full w-1/3 rounded-full bg-sun" />
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="rounded-[32px] bg-white p-5 shadow-sheet ring-[6px] ring-white/20 md:p-7">
          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col">
              <p className="mb-2.5 text-[17px] font-semibold">Your resume</p>
              {/* The invisible input covers the whole box, so clicking and dropping both work natively. */}
              <div className="relative flex min-h-[190px] flex-1 flex-col items-center justify-center gap-4 rounded-[20px] border-2 border-dashed border-[#8fabc8] bg-[#f5f9fc] p-6 text-center hover:border-sky hover:bg-sky-soft has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[18px] bg-sky text-white">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <div className="w-full">
                  <label htmlFor="resume-file-input" className="block break-words text-lg font-semibold leading-snug">
                    {file ? file.name : 'Choose your resume'}
                  </label>
                  <span id="resume-file-hint" className="mt-1 block text-base text-mute">
                    {file ? 'Click or drop to use a different file' : 'or drop it here. PDF, up to 4 MB'}
                  </span>
                </div>
                <input
                  id="resume-file-input"
                  type="file"
                  accept=".pdf"
                  aria-describedby="resume-file-hint"
                  onChange={handleFile}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="job-description-input" className="mb-2.5 text-[17px] font-semibold">
                Job description <span className="font-normal text-mute">(optional)</span>
              </label>
              <textarea
                id="job-description-input"
                placeholder="Paste the posting to see how well you match and which skills are missing"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="block min-h-[190px] w-full flex-1 resize-none rounded-[20px] border border-[#7b9097] bg-white p-5 text-[17px] leading-normal placeholder:text-mute placeholder:opacity-100"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <p className="flex-[1_1_300px] text-[15px] leading-normal text-mute">
              Your resume and job description are sent to Google Gemini for analysis. ResumeIQ does not save them.
            </p>
            <button
              type="submit"
              className="min-h-14 w-full cursor-pointer rounded-2xl bg-sun px-8 text-lg font-semibold shadow-button hover:bg-[#ffc05f] md:w-auto"
            >
              Check my resume
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
