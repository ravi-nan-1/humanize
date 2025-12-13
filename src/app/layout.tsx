
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import Footer from '@/components/footer';
import { Suspense } from 'react';
import Header from '@/components/header';

const siteUrl = 'https://humanizer.all2ools.com';
const canonicalUrl = 'https://all2ools.com/tools/ai-humanizer';
const ogImage = `${siteUrl}/og-image.png`;

export const metadata: Metadata = {
  title: 'AI Humanizer - Free AI to Human Text Converter | All2ools',
  description: 'Transform AI-generated text into natural human writing. Free AI humanizer bypasses detectors. No signup, unlimited use.',
  keywords: ['ai humanizer', 'humanize ai text', 'bypass ai detector'],
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Free AI Humanizer Tool',
    description: 'Convert AI text to human writing instantly',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'AI Humanizer - Convert AI text to human writing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Humanizer – Rewrite Any Text to Sound Natural',
    description: 'Make text more human. Remove AI tone, paraphrase, rewrite professionally or simply. 100% natural output.',
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <Suspense fallback={<div>Loading...</div>}>
            <Header />
            {children}
        </Suspense>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
