
'use client';

import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, LifeBuoy, Zap, Handshake, MessageSquareHeart, Globe } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { translations } from '@/lib/translations';

const contactIcons = [LifeBuoy, Zap, Handshake, MessageSquareHeart];

export default function ContactPage() {
  const searchParams = useSearchParams();
  const lang = searchParams.get('lang') || 'en';
  const t = translations[lang]?.contact || translations['en'].contact;

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl space-y-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    {t.title}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    {t.subtitle}
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex-row items-center gap-4">
                        <Mail className="h-8 w-8 text-primary"/>
                        <CardTitle className="font-headline text-2xl">{t.emailSupportTitle}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-2">{t.emailSupportDesc}</p>
                        <a href={`mailto:${t.email}`} className="font-medium text-primary hover:underline">
                            {t.email}
                        </a>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex-row items-center gap-4">
                        <Globe className="h-8 w-8 text-primary"/>
                        <CardTitle className="font-headline text-2xl">{t.websiteTitle}</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground mb-2">{t.websiteDesc}</p>
                        <a href={t.websiteUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                            {t.websiteUrl}
                        </a>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="font-headline text-3xl font-bold text-center mb-6">
                    {t.helpWithTitle}
                </h2>
                <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
                    {t.contactPoints.map((point, index) => {
                        const Icon = contactIcons[index];
                        return (
                            <div key={point.text} className="flex flex-col items-center gap-2">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <p className="text-sm font-medium text-muted-foreground">{point.text}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
             <Card className="text-center">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">{t.feedbackTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        {t.feedbackDesc}
                    </p>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}

    