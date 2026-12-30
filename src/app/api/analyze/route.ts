export const runtime = 'nodejs';
// Gemini analysis of a full resume can take a while; give the function headroom on Vercel.
export const maxDuration = 60;

import { NextRequest, NextResponse } from 'next/server';
import { extractTextFromPdf } from '@/utils/pdf';
import { analyzeResumeWithGemini, NOT_A_RESUME } from '@/utils/gemini';
import { allowRequest } from '@/utils/rateLimit';

const MAX_FILE_BYTES = 4 * 1024 * 1024; // must match ResumeUpload; Vercel rejects bodies over 4.5MB

const errorMessage = (e: unknown) => (e instanceof Error ? e.message : String(e));

export async function POST(request: NextRequest) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid upload. Please try again.' }, { status: 400 });
  }

  const file = formData.get('file');
  const jobDescriptionRaw = formData.get('jobDescription');
  const jobDescription = typeof jobDescriptionRaw === 'string' ? jobDescriptionRaw : undefined;

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Missing file. Please upload a PDF resume.' }, { status: 400 });
  }

  if (file.size > MAX_FILE_BYTES) {
    return NextResponse.json({ error: 'File size must be under 4MB.' }, { status: 413 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  // Check the actual bytes rather than trusting the client-supplied name/MIME type.
  if (buffer.subarray(0, 5).toString('latin1') !== '%PDF-') {
    return NextResponse.json(
      { error: 'Invalid file type. Only PDF files are supported.' },
      { status: 400 }
    );
  }

  const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (!allowRequest(clientIp)) {
    return NextResponse.json(
      { error: 'Too many analyses in a short time. Please try again in 10 minutes.' },
      { status: 429, headers: { 'Retry-After': '600' } }
    );
  }

  // Step 1: Parse PDF text
  let resumeText = '';
  try {
    resumeText = await extractTextFromPdf(buffer);
  } catch (parseError) {
    console.error('PDF parsing failed:', parseError);
    return NextResponse.json(
      { error: 'Could not read this PDF. It may be corrupted or password-protected.' },
      { status: 422 }
    );
  }

  if (resumeText.trim().length === 0) {
    return NextResponse.json(
      {
        error:
          'No readable text found in this PDF. If it is a scanned image, export it as a text-based PDF and try again.',
      },
      { status: 422 }
    );
  }

  // Step 2: Query Gemini API for analysis
  try {
    const analysisResult = await analyzeResumeWithGemini(resumeText, jobDescription);
    return NextResponse.json(analysisResult, { status: 200 });
  } catch (error) {
    console.error('API Error in /api/analyze:', error);
    const msg = errorMessage(error);
    // Don't leak configuration details to the browser.
    const publicMsg = msg.includes('GEMINI_API_KEY')
      ? 'The analysis service is not configured. Please contact the site owner.'
      : msg || 'An unexpected error occurred during analysis.';
    return NextResponse.json({ error: publicMsg }, { status: msg === NOT_A_RESUME ? 422 : 502 });
  }
}
