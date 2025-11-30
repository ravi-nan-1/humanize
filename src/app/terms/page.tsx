
'use client';

import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Scale, ShieldBan, ShieldCheck, BookCopy, ServerCrash, CreditCard, RefreshCcw, Mail } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { translations } from '@/lib/translations';

const termsIcons = [ShieldCheck, ShieldBan, BookCopy, ServerCrash, CreditCard, RefreshCcw];

export default function TermsPage() {
    const searchParams = useSearchParams();
    const lang = searchParams.get('lang') || 'en';
    const t = translations[lang]?.terms || translations['en'].terms;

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

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {t.termsSections.map((section, index) => {
                    const Icon = termsIcons[index];
                    return (
                        <Card key={section.title}>
                            <CardHeader className="items-center text-center">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <CardTitle className="pt-2">{section.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground text-center">{section.content}</p>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Mail className="h-6 w-6 text-primary" />
                        <span>{t.contactTitle}</span>
                    </CardTitle>
                </CardHeader>
                 <CardContent>
                    <p className="text-muted-foreground">
                        {t.contactDesc} <a href={`mailto:${t.contactEmail}`} className="text-primary hover:underline">{t.contactEmail}</a>
                    </p>
                </CardContent>
            </Card>

        </div>
      </main>
    </div>
  );
}

    