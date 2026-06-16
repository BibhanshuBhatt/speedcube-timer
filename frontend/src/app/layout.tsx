import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'SpeedCube Timer - Professional Rubik\'s Cube Timer',
    template: '%s | SpeedCube Timer',
  },
  description:
    'A premium, production-ready speedcubing timer with WCA scrambles for 2x2-5x5, Pyraminx, Skewb, and Megaminx. Track your solves, view statistics, and improve your times.',
  keywords: [
    'speedcube', 'timer', 'rubiks cube', 'cubing', 'WCA', 'scramble',
    'speedsolving', '3x3', '2x2', '4x4', '5x5', 'pyraminx', 'skewb', 'megaminx',
    'ao5', 'ao12', 'cube timer', 'cstimer alternative',
  ],
  authors: [{ name: 'SpeedCube Timer' }],
  creator: 'SpeedCube Timer',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://speedcube-timer.vercel.app',
    siteName: 'SpeedCube Timer',
    title: 'SpeedCube Timer - Professional Rubik\'s Cube Timer',
    description:
      'Premium speedcubing timer with WCA scrambles, live statistics, solve history, and beautiful graphs.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'SpeedCube Timer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpeedCube Timer',
    description: 'Premium speedcubing timer with WCA scrambles and live statistics.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  metadataBase: new URL('https://speedcube-timer.vercel.app'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'SpeedCube Timer',
    description: 'Professional speedcubing timer with WCA scrambles and statistics.',
    url: 'https://speedcube-timer.vercel.app',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
