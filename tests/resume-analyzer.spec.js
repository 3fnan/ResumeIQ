import { test, expect } from '@playwright/test';

test.describe('ResumeIQ AI Integration Tests', () => {
  test('should render landing page elements correctly', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Get your resume ready to send');
    await expect(page.getByLabel('Choose your resume')).toBeAttached();
    await expect(page.getByLabel(/^Job description/)).toBeVisible();
    await expect(page.locator('form')).toContainText('sent to Google Gemini');
  });

  test('should complete end-to-end resume analysis with mock responses', async ({ page }) => {
    // Mock Next.js POST request to /api/analyze
    await page.route('**/api/analyze', async (route) => {
      const mockPayload = {
        ats_score: 87,
        ats_explanation: 'Your resume features robust industry alignment. Formatting and syntax score high.',
        strengths: [
          'Excellent use of active metrics and XYZ structures.',
          'Comprehensive frontend stack profiling (React, Tailwind CSS).',
        ],
        weaknesses: [
          'Limited Devops and deployment exposure.',
          'Missing professional cert section.',
        ],
        missing_keywords: ['Docker', 'AWS ECS', 'CI/CD'],
        grammar_issues: ['Passive structure in job 2 bullets.'],
        formatting_suggestions: ['Margins could be compressed to 0.75in.'],
        categorized_skills: [
          { name: 'React', category: 'Frontend' },
          { name: 'TypeScript', category: 'Languages' },
          { name: 'Tailwind CSS', category: 'CSS Frameworks' },
          { name: 'Node.js', category: 'Backend' },
        ],
        job_match: {
          match_percentage: 84,
          missing_skills: ['Docker', 'CI/CD'],
          recommended_skills: ['GraphQL', 'Kubernetes'],
          resume_improvements: [
            {
              original: 'Built website features using React.',
              improved: 'Architected 15+ responsive components in Next.js, boosting lighthouse ratings by 24%.',
              rationale: 'Includes quantifiable metrics and target tech terminology.',
            },
          ],
        },
        interview_prep: [
          {
            question: 'Explain how you optimized Next.js performance.',
            type: 'technical',
            suggested_answer: 'Used image optimization, font caching, and dynamic route loading.',
            follow_up_question: 'How does layout shift affect rendering scores?',
          },
          {
            question: 'Describe a conflict resolution scenario with teammates.',
            type: 'hr',
            suggested_answer: 'Emphasize structured communication, design docs, and align on project goals.',
            follow_up_question: 'How did you handle the eventual feedback?',
          },
        ],
        resume_improvements: [
          {
            original: 'Fixed bugs.',
            improved: 'Resolved [number] defects in the checkout flow.',
            rationale: 'Shows scale.',
          },
          {
            original: 'Built website features using React.',
            improved: 'General version of the React line.',
            rationale: 'Same line as the job-specific rewrite.',
          },
        ],
        cover_letter: '# Application Cover Letter\n\nDear Hiring Representative,\n\nI am writing to express my eager candidacy...',
        resume_summary: 'Energetic fullstack builder with 3+ years experience designing React and Node apps.',
        improvement_tips: [
          {
            category: 'Action Verbs',
            description: 'Begin experience bullets with words like Designed, Spearheaded, or Engineered.',
          },
        ],
      };

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockPayload),
      });
    });

    await page.goto('/');

    // Submitting without a file explains what is missing
    await page.getByRole('button', { name: 'Check my resume' }).click();
    await expect(page.locator('form').locator('..').getByRole('alert')).toContainText('Choose your resume first');

    // A file that is not a PDF is refused, a PDF is accepted
    const input = page.locator('#resume-file-input');
    await input.setInputFiles({ name: 'cv.docx', mimeType: 'application/msword', buffer: Buffer.from('x') });
    await expect(page.locator('form').locator('..').getByRole('alert')).toContainText('not a PDF');
    await input.setInputFiles({
      name: 'my_resume.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4...'),
    });
    await expect(page.getByLabel('my_resume.pdf')).toBeAttached();

    // A multi-line posting keeps its line breaks
    const posting = 'Wanted: React developer\nDocker and CI/CD skills.';
    await page.getByLabel(/^Job description/).fill(posting);
    await expect(page.getByLabel(/^Job description/)).toHaveValue(posting);
    await page.getByRole('button', { name: 'Check my resume' }).click();

    // Report
    await expect(page.locator('h1')).toContainText('Analysis report');
    await expect(page.getByText('Ready to send')).toBeVisible();
    await expect(page.getByText('my_resume.pdf')).toBeVisible();
    // One section at a time
    await expect(page.getByText('CSS Frameworks')).toBeHidden();
    await page.getByRole('button', { name: 'Job match' }).click();
    await expect(page.getByText('Strong match')).toBeVisible();
    await page.getByRole('button', { name: 'Skills' }).click();
    await expect(page.getByText('CSS Frameworks')).toBeVisible();
    await page.getByRole('button', { name: 'ATS insights' }).click();
    await expect(page.getByText('AWS ECS')).toBeVisible();
    await expect(page.getByText('Passive structure in job 2 bullets.')).toBeVisible();
    await page.getByRole('button', { name: 'Improvements' }).click();
    // Both the general and the job-specific rewrites are listed
    await expect(page.getByText('Resolved [number] defects in the checkout flow.')).toBeVisible();
    await expect(page.getByText('Architected 15+ responsive components')).toBeVisible();
    // A line rewritten in both lists is shown once, in its job-specific version
    await expect(page.getByText('General version of the React line.')).toHaveCount(0);

    // Interview questions open, and the filter keeps the original numbering
    await page.getByRole('button', { name: 'Interview prep' }).click();
    await page.getByText(/Describe a conflict/).click();
    await expect(page.getByText('Emphasize structured communication')).toBeVisible();
    await page.getByRole('button', { name: 'HR and behavioral' }).click();
    await expect(page.locator('ol > li:visible')).toHaveCount(1);
    await expect(page.locator('ol > li:visible')).toContainText('2');

    await page.getByRole('button', { name: 'Cover letter' }).click();
    await expect(page.getByRole('textbox', { name: 'Cover letter' })).toHaveValue(/Dear Hiring Representative/);

    // Print shows every section and every answer, with the letter starting its own page
    await page.emulateMedia({ media: 'print' });
    await expect(page.getByText('Limited Devops and deployment exposure.')).toBeVisible();
    await expect(page.getByText('Explain how you optimized Next.js performance.')).toBeVisible();
    await expect(page.getByText('Used image optimization, font caching')).toBeVisible();
    await expect(page.locator('main > section').last()).toHaveCSS('break-before', 'page');
    await page.emulateMedia({ media: 'screen' });

    // Reset flow
    await page.getByRole('button', { name: 'Check another resume' }).click();
    await expect(page.locator('h1')).toContainText('Get your resume ready');
  });

  test('shows the reason when the analysis fails and keeps the chosen file', async ({ page }) => {
    await page.route('**/api/analyze', (route) =>
      route.fulfill({ status: 502, contentType: 'application/json', body: '{"error":"The AI service is busy."}' })
    );
    await page.goto('/');
    await page.locator('#resume-file-input').setInputFiles({
      name: 'my_resume.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4...'),
    });
    await page.getByRole('button', { name: 'Check my resume' }).click();
    await expect(page.getByText('The AI service is busy.')).toBeVisible();
    await expect(page.getByLabel('my_resume.pdf')).toBeAttached();
  });

  test('opens the sample report without calling the API', async ({ page }) => {
    let called = false;
    await page.route('**/api/analyze', (route) => {
      called = true;
      return route.abort();
    });
    await page.goto('/');
    await page.getByRole('button', { name: 'See a sample report' }).click();
    await expect(page.getByText('Sample report: Nadia Rahman')).toBeVisible();
    await page.getByRole('button', { name: 'Interview prep' }).click();
    await expect(page.locator('ol > li:visible')).toHaveCount(10);
    expect(called).toBe(false);
  });
});

// A valid one-page PDF with no text, like a scanned image.
const BLANK_PDF = Buffer.from(
  '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n' +
    '2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n' +
    '3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]>>endobj\n' +
    'trailer<</Root 1 0 R>>\n%%EOF'
);
const postPdf = (request, ip) =>
  request.post('/api/analyze', {
    headers: { 'x-forwarded-for': ip },
    multipart: { file: { name: 'cv.pdf', mimeType: 'application/pdf', buffer: BLANK_PDF } },
  });

test.describe('Analyze API', () => {
  test('rejects a PDF with no readable text', async ({ request }, { project }) => {
    const response = await postPdf(request, `blank-${project.name}`);
    expect(response.status()).toBe(422);
    expect((await response.json()).error).toContain('No readable text');
  });

  test('limits repeated requests from one address only', async ({ request }, { project }) => {
    for (let i = 0; i < 5; i++) {
      expect((await postPdf(request, `busy-${project.name}`)).status()).toBe(422);
    }
    expect((await postPdf(request, `busy-${project.name}`)).status()).toBe(429);
    expect((await postPdf(request, `other-${project.name}`)).status()).toBe(422);
  });
});

test('upload control is reachable by keyboard', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'See a sample report' }).focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('#resume-file-input')).toBeFocused();
});
