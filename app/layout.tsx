import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://koda.care'),
  title: 'Koda — AI Care Planning Assistant',
  description:
    'Help patient advocates prepare personalized care plans faster with AI-powered conversation analysis.',
  openGraph: {
    title: 'Koda — AI Care Planning Assistant',
    description:
      'Help patient advocates prepare personalized care plans faster with AI-powered conversation analysis.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
