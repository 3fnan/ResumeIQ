# Project Walkthrough - ResumeIQ AI

This document summarizes the changes, codebase architecture, and verification results for **ResumeIQ AI**, a premium AI-powered Resume Analyzer and Interview Preparation platform.

---

## 🛠️ Created File Structure

Main project files:

- **Configuration Files**:
  - `package.json`: Contains workspace dependencies, script bindings (development, compilation, tests).
  - `tsconfig.json`: Controls TypeScript compilation targets and root directories.
  - `.env.example`: Template for `.env.local`, which holds the `GEMINI_API_KEY`.
  - `playwright.config.js`: Automated config to boot the server and test routes.

- **Utilities & Types**:
  - `src/types/index.ts`: TypeScript specifications for API JSON schemas and component props.
  - `src/utils/pdf.ts`: Converts uploaded binary buffers into text utilizing `pdf-parse`.
  - `src/utils/gemini.ts`: Integrates with the `@google/genai` SDK, feeds strict JSON prompt structures to `gemini-3.5-flash-lite`.

- **Next.js Routing & Layouts**:
  - `src/app/api/analyze/route.ts`: API route coordinates file uploads, parsing, and Gemini SDK integration.
  - `src/app/layout.tsx`: Loads the fonts and sets the page title, description and footer.
  - `src/app/globals.css`: Daybreak colours, fonts, shadows and print styles.
  - `src/app/page.tsx`: Manages React states (upload inputs, loader indicators, dashboard results).

- **Component Tree**:
  - `src/components/Navbar.tsx`: Logo and header links.
  - `src/components/Hero.tsx`: Home page: hero, feature tiles and closing section.
  - `src/components/ResumeUpload.tsx`: Upload form with file checks, plus the loading and error states.
  - `src/components/Dashboard.tsx`: The report, one tab per section: overview, ATS insights, skills, job match, improvements, interview practice, cover letter editor, print and downloads.
  - `src/components/Scenery.tsx`: Sky and hills on the home page.
  - `src/data/sampleReport.ts`: Invented example behind "See a sample report".

---

## 🧪 E2E Verification Results

We configured and executed Playwright tests across multiple browsers (Chromium & Firefox) headlessly:

- **Command executed**: `npm run test`
- **Result**: 14 tests pass (7 in each browser).

The tests cover:
1. The home page, its upload form and keyboard access to it.
2. File checks, a full analysis with a mocked reply, and the report it produces.
3. A failed analysis, and the sample report.
4. The API's handling of unreadable PDFs and its request limit.

---

## 🚀 Step-by-Step Validation Guide

Follow these steps to run the application locally:

1. **Prerequisites Check**:
   Ensure Node.js and NPM are installed on your command line:
   ```cmd
   node -v
   npm -v
   ```

2. **Add API Key**:
   Open the file `.env.local` inside the project root and add your Google Gemini API Key:
   ```env
   GEMINI_API_KEY=AIzaSy...
   ```
   *(You can obtain a free key instantly from [Google AI Studio](https://aistudio.google.com/))*

3. **Start local Server**:
   Start the Next.js dev server:
   ```cmd
   npm run dev
   ```
   Open your browser to [http://localhost:3000](http://localhost:3000) to view the live dashboard.

4. **Verify E2E Suite**:
   Execute the automated E2E tests in Command Prompt:
   ```cmd
   npm run test
   ```
