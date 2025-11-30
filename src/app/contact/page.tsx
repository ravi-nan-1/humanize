import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, LifeBuoy, Zap, Handshake, MessageSquareHeart, Globe } from 'lucide-react';

const contactPoints = [
  { icon: LifeBuoy, text: "Technical issues" },
  { icon: Zap, text: "Feature requests" },
  { icon: Handshake, text: "Partnerships & collaborations" },
  { icon: MessageSquareHeart, text: "Feedback & suggestions" },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl space-y-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Get in Touch
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    We’re here to help! If you have questions, feedback, or inquiries, feel free to reach out.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex-row items-center gap-4">
                        <Mail className="h-8 w-8 text-primary"/>
                        <CardTitle className="font-headline text-2xl">Email Support</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-2">For any support questions, please email us. We respond within 24-48 hours.</p>
                        <a href="mailto:support@all2ool.com" className="font-medium text-primary hover:underline">
                            support@all2ool.com
                        </a>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex-row items-center gap-4">
                        <Globe className="h-8 w-8 text-primary"/>
                        <CardTitle className="font-headline text-2xl">Official Website</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground mb-2">Visit our main hub for more tools and information.</p>
                        <a href="https://all2ools.com" target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                            https://all2ools.com
                        </a>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="font-headline text-3xl font-bold text-center mb-6">
                    What can we help you with?
                </h2>
                <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
                    {contactPoints.map((point) => (
                        <div key={point.text} className="flex flex-col items-center gap-2">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <point.icon className="h-6 w-6" />
                            </div>
                            <p className="text-sm font-medium text-muted-foreground">{point.text}</p>
                        </div>
                    ))}
                </div>
            </div>
             <Card className="text-center">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">We Value Your Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Your experience matters to us. If you have ideas, recommendations,
                        or want new features — we’d love to hear from you.
                    </p>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
