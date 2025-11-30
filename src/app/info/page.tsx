import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X, Sparkles, Bot, Rocket, ShieldCheck, HelpCircle } from 'lucide-react';

const comparisonPoints = [
  { 
    feature: "Ease of Use",
    humanizer: "One-click conversion",
    chatGPT: "Requires prompt engineering",
    humanizerIcon: Rocket,
    chatGPTIcon: HelpCircle
  },
  {
    feature: "Writing Style",
    humanizer: "Adds human imperfections and natural flow",
    chatGPT: "Structured sentences, predictable patterns",
    humanizerIcon: Sparkles,
    chatGPTIcon: Bot
  },
  {
    feature: "AI Detection",
    humanizer: "Specifically designed to bypass detectors",
    chatGPT: "Can still be flagged as AI-generated",
    humanizerIcon: ShieldCheck,
    chatGPTIcon: Bot
  },
    {
    feature: "Account Needed",
    humanizer: "No account required",
    chatGPT: "Requires an OpenAI account",
    humanizerIcon: Check,
    chatGPTIcon: X
  },
];

const faqs = [
    {
        question: "Why should I use this instead of ChatGPT?",
        answer: "ChatGPT is powerful, but it creates text that still sounds like AI. Our humanizer is trained specifically to rewrite text with natural human variations, emotional flow, and sentence randomness — making it undetectable by AI detectors."
    },
    {
        question: "Can ChatGPT do the same thing?",
        answer: "Not without advanced prompts, repeated attempts, and fine-tuned output. Our tool does it instantly."
    },
    {
        question: "Does the humanizer change the meaning?",
        answer: "No. It rewrites your text clearly while keeping your original message intact."
    },
    {
        question: "Will it pass AI detection tools?",
        answer: "Yes, it is specifically designed to make text look like it was written by a human, increasing the chances of passing detection systems."
    }
]

export default function InfoPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-5xl space-y-16">
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Turn AI text into natural human writing in one click.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              No prompts, no ChatGPT accounts, no complexity. Just paste,
              click, and get human-style content instantly.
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
                                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-foreground sm:pl-0">Feature</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-foreground">AI Humanizer Pro</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-foreground">ChatGPT</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {comparisonPoints.map((point) => (
                                    <tr key={point.feature}>
                                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-foreground sm:pl-0">{point.feature}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-muted-foreground">
                                            <div className='flex items-center gap-2'>
                                                <point.humanizerIcon className="h-5 w-5 text-green-500" />
                                                <span>{point.humanizer}</span>
                                            </div>
                                        </td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-muted-foreground">
                                            <div className='flex items-center gap-2'>
                                                <point.chatGPTIcon className="h-5 w-5 text-red-500" />
                                                <span>{point.chatGPT}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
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
                {faqs.map((faq) => (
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
    </div>
  );
}
