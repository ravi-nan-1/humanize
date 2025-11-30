
'use client';

import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Shield, Lock, Cookie, Users, HelpCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { translations } from '@/lib/translations';

const sectionIcons = [FileText, Shield, Lock, Cookie, Users, HelpCircle];

export default function PrivacyPage() {
  const searchParams = useSearchParams();
  const lang = searchParams.get('lang') || 'en';
  const t = translations[lang]?.privacy || translations['en'].privacy;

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
                    {t.lastUpdated}: {new Date().getFullYear()}. {t.subtitle}
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {t.sections.map((section, sectionIndex) => {
                    const Icon = sectionIcons[sectionIndex];
                    return(
                    <Card key={section.title}>
                        <CardHeader className="flex-row items-center gap-4">
                           <Icon className="h-8 w-8 text-primary" />
                           <CardTitle>{section.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 text-muted-foreground">
                                {section.points.map((point, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary/50"></span>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                )})}
            </div>

            <Card className="bg-card/50">
                 <CardHeader>
                    <CardTitle className="text-center font-headline text-2xl">{t.policyChangesTitle}</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                     <p>
                        {t.policyChangesDesc}
                    </p>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}

    