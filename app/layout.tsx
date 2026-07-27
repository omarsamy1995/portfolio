import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { personalData } from '@/lib/data';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#090d16' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${personalData.fullName} | ${personalData.role}`,
    template: `%s | ${personalData.fullName}`,
  },
  description: personalData.summary,
  authors: [{ name: personalData.fullName }],
  keywords: [
    'Omar Marzouk',
    'Computer Vision Engineer',
    'LLM Deployment',
    'Deep Learning',
    'Arabic OCR',
    'FastAPI',
    'YOLOv8',
    'AI Engineer Portfolio',
    'Pharos University',
    'Machine Learning Engineer',
  ],
  metadataBase: new URL('https://omarsamy1326.getportify.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${personalData.fullName} | ${personalData.role}`,
    description: personalData.summary,
    url: 'https://omarsamy1326.getportify.com',
    siteName: `${personalData.fullName} Portfolio`,
    images: [
      {
        url: personalData.avatarUrl,
        width: 400,
        height: 400,
        alt: personalData.fullName,
      },
    ],
    locale: 'en_US',
    type: 'profile',
  },
  twitter: {
    card: 'summary',
    title: `${personalData.fullName} | ${personalData.role}`,
    description: personalData.summary,
    images: [personalData.avatarUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: personalData.avatarUrl,
    shortcut: personalData.avatarUrl,
    apple: personalData.avatarUrl,
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary selection:text-primary-foreground">
        {children}
      </body>
    </html>
  );
}
