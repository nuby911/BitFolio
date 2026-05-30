import type {Metadata} from 'next';
import { VT323, Space_Mono, Press_Start_2P, Orbitron } from 'next/font/google';
import './globals.css';
import LanguageWrapper from '@/components/LanguageWrapper';

const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-vt323',
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
});

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-press-start-2p',
});

const orbitron = Orbitron({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-orbitron',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ais-pre-h4e7qj4izl7tak5jiho3sd-796560710417.asia-east1.run.app'),
  title: 'BitFolio | Cyber-Arcade Portfolio',
  description: 'Construct your pixel perfect portfolio in the digital void.',
  openGraph: {
    title: 'BitFolio | Cyber-Arcade Portfolio',
    description: 'Construct your pixel perfect portfolio in the digital void.',
    url: 'https://ais-pre-h4e7qj4izl7tak5jiho3sd-796560710417.asia-east1.run.app',
    siteName: 'BitFolio',
    images: [
      {
        url: '/bitfolio_og_preview.png',
        width: 1200,
        height: 630,
        alt: 'BitFolio - Cyber-Arcade Portfolio Showcase',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BitFolio | Cyber-Arcade Portfolio',
    description: 'Construct your pixel perfect portfolio in the digital void.',
    images: ['/bitfolio_og_preview.png'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${vt323.variable} ${spaceMono.variable} ${pressStart2P.variable} ${orbitron.variable}`}>
      <body className="font-mono bg-[#05050A] text-[#e4e1ea] antialiased suppressHydrationWarning">
        <LanguageWrapper>{children}</LanguageWrapper>
      </body>
    </html>
  );
}
