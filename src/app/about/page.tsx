
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { translations } from '@/lib/translations';

export default function AboutPage() {
  const searchParams = useSearchParams();
  const lang = searchParams.get('lang') || 'en';
  const t = translations[lang]?.about || translations['en'].about;

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl space-y-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    About Our AI Text Humanizer
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Our AI humanizer is your trusted partner to convert AI text to human writing with guaranteed originality and clarity.
                </p>
            </div>

            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Our Mission: Human-Like Text Generation</CardTitle>
                </CardHeader>
                <CardContent>
                    <blockquote className="border-l-4 border-primary pl-4 text-xl italic text-foreground">
                        To help you rewrite AI content that is natural, authentic, and has a human writing style to bypass AI detection.
                    </blockquote>
                </CardContent>
            </Card>

            <div className="space-y-6">
                 <h2 className="font-headline text-3xl font-bold text-center">Achieve Undetectable, Human-Style Writing</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {t.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-6 w-6 flex-shrink-0 text-primary" />
                            <p className="text-muted-foreground">{feature}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                <h2 className="font-headline text-3xl font-bold text-center">What Our AI Rewriter Does</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {t.whatWeDo.map((item) => (
                        <Card key={item.title}>
                            <CardHeader>
                                <CardTitle>{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                <h2 className="font-headline text-3xl font-bold text-center">Why We Built This Human Writing Generator</h2>
                 <p className="text-center text-muted-foreground">We created a solution to make AI text human—instantly. Our tool is for anyone struggling with:</p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {t.whyWeExistItems.map((item) => (
                        <Card key={item} className="p-4">
                            <p className="text-center font-medium">{item}</p>
                        </Card>
                    ))}
                </div>
            </div>
            
            <div className="text-center space-y-4">
                <h2 className="font-headline text-3xl font-bold">{t.visionTitle}</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    {t.visionText}
                </p>
            </div>
        </div>
      </main>
  );
}
