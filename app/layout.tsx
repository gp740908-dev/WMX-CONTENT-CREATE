import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'WMX CONTENT CREATE | Premium AI Content Studio',
  description: 'Turn one idea into a premium multi-platform content package with one guided AI workflow.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`}>
      <body className="min-h-screen bg-background text-text-primary antialiased selection:bg-accent-violet/30 selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
