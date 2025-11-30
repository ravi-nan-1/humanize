
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X, Sparkles, Bot, Rocket, ShieldCheck, HelpCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { translations } from '@/lib/translations';

const comparisonIcons = [
  { humanizerIcon: Rocket, chatGPTIcon: HelpCircle },
  { humanizerIcon: Sparkles, chatGPTIcon: Bot },
  { humanizerIcon: ShieldCheck, chatGPTIcon: Bot },
  { humanizerIcon: Check, chatGPTIcon: X },
];

export default function InfoPage() {
    const searchParams = useSearchParams();
    const lang = searchParams.get('lang') || 'en';
    const t = translations[lang]?.info || translations['en'].info;

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-5xl space-y-16">
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Turn AI Text Into Human Writing in One Click
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Our AI text humanizer requires no prompts or complex configurations. Just paste your content from ChatGPT or Gemini, click, and get human-like text instantly.
            </p>
          </div>

          <div>
             <h2 className="font-headline text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              AI Humanizer vs. ChatGPT
            </h2>
            <div className="mt-8 flow-root">
                <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                    <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                        <table className="min-w-full divide-y divide-border">
                            <thead>
                                <tr>
                                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-foreground sm:pl-0">{t.comparisonHeaders[0]}</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-foreground">{t.comparisonHeaders[1]}</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-foreground">{t.comparisonHeaders[2]}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {t.comparisonPoints.map((point, index) => {
                                    const { humanizerIcon: HumanizerIcon, chatGPTIcon: ChatGPTIcon } = comparisonIcons[index];
                                    return (
                                        <tr key={point.feature}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-foreground sm:pl-0">{point.feature}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-muted-foreground">
                                                <div className='flex items-center gap-2'>
                                                    <HumanizerIcon className="h-5 w-5 text-green-500" />
                                                    <span>{point.humanizer}</span>
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-muted-foreground">
                                                <div className='flex items-center gap-2'>
                                                    <ChatGPTIcon className="h-5 w-5 text-red-500" />
                                                    <span>{point.chatGPT}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
          </div>
          
           <div>
            <h2 className="font-headline text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Frequently Asked Questions
            </h2>
             <div className="mt-8 grid gap-6 md:grid-cols-2">
                {t.faqs.map((faq) => (
                    <Card key={faq.question}>
                        <CardHeader>
                            <CardTitle>{faq.question}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{faq.answer}</p>
                        </CardContent>
                    </Card>
                ))}
             </div>
           </div>

        </div>
      </main>
  );
}
