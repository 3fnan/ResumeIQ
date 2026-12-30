'use client';

import React, { useEffect, useState } from 'react';
import Hero, { Features } from '@/components/Hero';
import ResumeUpload from '@/components/ResumeUpload';
import Dashboard from '@/components/Dashboard';
import { SAMPLE_REPORT } from '@/data/sampleReport';
import { ResumeAnalysisResult } from '@/types';

interface Report {
  title: string;
  data: ResumeAnalysisResult;
}

export default function Home() {
  const [report, setReport] = useState<Report | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // The report and the home page replace each other, so start each one at its top.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [report]);

  const handleAnalyze = async (file: File, jobDescription: string) => {
    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);
    if (jobDescription) {
      formData.append('jobDescription', jobDescription);
    }

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        // Error bodies from the host (timeouts, 413s) may be HTML, not JSON.
        const errData = await response.json().catch(() => null);
        throw new Error(
          errData?.error ||
            (response.status === 504
              ? 'The analysis took too long. Please try again.'
              : `Failed to analyze resume (HTTP ${response.status}). Please try again.`)
        );
      }

      setReport({ title: file.name, data: await response.json() });
    } catch (err) {
      console.error('Analysis error:', err);
      setError(
        (err instanceof Error && err.message) ||
          'An error occurred while communicating with the AI service.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (report) {
    return <Dashboard title={report.title} data={report.data} onReset={() => setReport(null)} />;
  }

  return (
    <main className="p-3">
      <Hero onShowSample={() => setReport({ title: 'Sample report: Nadia Rahman for Supply Chain Analyst', data: SAMPLE_REPORT })}>
        <ResumeUpload onAnalyze={handleAnalyze} isLoading={isLoading} error={error} />
      </Hero>
      <Features />
    </main>
  );
}
