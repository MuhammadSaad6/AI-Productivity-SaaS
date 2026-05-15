import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import ThemeProvider from '@/components/common/ThemeProvider';

export const metadata: Metadata = {
  title: 'AI Productivity SaaS',
  description: 'A modern AI productivity platform for chat, summarization, grammar, code explanation, and image generation.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'AI Productivity SaaS',
    description: 'A modern AI productivity platform for chat, summarization, grammar, code explanation, and image generation.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
