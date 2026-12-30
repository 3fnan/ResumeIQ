import type { Metadata, Viewport } from 'next';
import { Host_Grotesk } from 'next/font/google';
import './globals.css';

const host = Host_Grotesk({ variable: '--font-host', subsets: ['latin'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'ResumeIQ: check your resume before you send it',
  description:
    'Upload your resume to see its score, stronger wording for weak lines, the skills a job asks for that you left out, practice interview questions and a cover letter draft.',
  keywords: ['resume checker', 'resume score', 'ATS check', 'interview practice', 'cover letter'],
  authors: [{ name: 'Afnan Abdul Rahiman' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${host.variable} antialiased`}
    >
      <body className="bg-white font-sans text-ink">
        {children}
        <footer className="no-print flex flex-wrap justify-between gap-x-6 gap-y-1 px-8 pb-8 pt-4 text-base text-mute">
          <p>ResumeIQ. Built by Afnan Abdul Rahiman.</p>
          <a
            href="https://github.com/3fnan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky underline underline-offset-4 hover:text-ink"
          >
            GitHub: @3fnan
          </a>
        </footer>
      </body>
    </html>
  );
}
