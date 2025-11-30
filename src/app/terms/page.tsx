import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Scale, ShieldBan, ShieldCheck, BookCopy, ServerCrash, CreditCard, RefreshCcw, Mail } from 'lucide-react';

const termsSections = [
    {
        icon: ShieldCheck,
        title: "Use of Our Service",
        content: "You agree to use our platform responsibly and not for illegal activities, academic misconduct, or system abuse. Our tools are for writing improvement and educational purposes."
    },
    {
        icon: ShieldBan,
        title: "Accuracy Disclaimer",
        content: "While our AI tools strive for accuracy, no tool is 100% perfect. Results should be used as guidance, not absolute authority. You are responsible for verifying your final output."
    },
    {
        icon: BookCopy,
        title: "Intellectual Property",
        content: "All features, content, design, and code belong to AI Humanizer Pro. Users may not copy, modify, or redistribute without permission."
    },
    {
        icon: ServerCrash,
        title: "Limitations of Liability",
        content: "We are not responsible for misuse of services, losses from inaccurate results, or academic/professional consequences from tool usage."
    },
    {
        icon: CreditCard,
        title: "Subscription & Billing",
        content: "If you use premium plans, payments are recurring unless canceled. Refunds follow platform policy. Misuse may result in account termination."
    },
    {
        icon: RefreshCcw,
        title: "Changes to Terms",
        content: "We may update these terms anytime. Using the site after updates means you accept the new terms."
    }
];

export default function TermsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl space-y-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Terms & Conditions
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Welcome to AI Humanizer Pro. By using our website or tools, you agree to these terms.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {termsSections.map((section) => (
                    <Card key={section.title}>
                        <CardHeader className="items-center text-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <section.icon className="h-6 w-6" />
                            </div>
                            <CardTitle className="pt-2">{section.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground text-center">{section.content}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Mail className="h-6 w-6 text-primary" />
                        <span>Contact</span>
                    </CardTitle>
                </CardHeader>
                 <CardContent>
                    <p className="text-muted-foreground">
                        For questions or concerns, email: <a href="mailto:support@all2ool.com" className="text-primary hover:underline">support@all2ool.com</a>
                    </p>
                </CardContent>
            </Card>

        </div>
      </main>
    </div>
  );
}
