
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import Footer from '@/components/footer';
import { Suspense } from 'react';
import Header from '@/components/header';

const siteUrl = 'https://humanizer.all2ools.com';
const ogImage = `${siteUrl}/og-image.png`;

export const metadata: Metadata = {
  title: 'AI Humanizer – Humanize AI Text to Sound Human | Free AI Text Humanizer',
  description: 'Use the best AI humanizer to convert AI text to human-like writing. Our AI text rewriting tool makes AI content sound natural and helps bypass AI detection.',
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'AI Humanizer – Rewrite Any AI Text to Sound Natural & Authentic',
    description: 'Transform robotic AI-generated content into natural human language. This AI paraphraser rewrites text to avoid AI detection, making your content 100% human.',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'AI Humanizer Pro - Rewrite Text Like a Human',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Humanizer – Humanize ChatGPT & Gemini Text Instantly',
    description: 'Make AI text human with our human writing generator. This undetectable writing tool improves clarity and removes AI tone for a natural, human writing style.',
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
