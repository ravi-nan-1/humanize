import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Database, Shield, Cookie, Users, Lock, Trash2, HelpCircle } from 'lucide-react';

const sections = [
    { 
        icon: FileText,
        title: "Information We Collect",
        points: [
            "Text submitted for humanization or plagiarism checking.",
            "Basic usage data like device information and browser type.",
            "Optional information if you contact us (name, email).",
            "⚠️ We do NOT store or save your content permanently."
        ]
    },
    { 
        icon: Shield,
        title: "How We Use Your Information",
        points: [
            "To provide and improve our AI services.",
            "To enhance user experience and prevent abuse.",
            "To respond to support requests.",
            "We never sell your data."
        ]
    },
    { 
        icon: Lock,
        title: "Text & Document Processing",
        points: [
            "Your text is processed temporarily for the task.",
            "It is not stored permanently or shared with third parties.",
            "Content is automatically deleted after task completion."
        ]
    },
     { 
        icon: Cookie,
        title: "Cookies",
        points: [
            "We use essential cookies for website functions.",
            "Analytics cookies help us improve the user experience.",
            "You may disable cookies in your browser anytime."
        ]
    },
    { 
        icon: Users,
        title: "Third-Party Services",
        points: [
            "We may use Google Analytics, Firebase hosting, and payment gateways.",
            "These services collect their own data under their respective privacy policies."
        ]
    },
    { 
        icon: HelpCircle,
        title: "Your Rights",
        points: [
            "You can request data deletion or ask what data we hold.",
            "You may opt out of analytics.",
            "Contact us at support@all2ool.com for any requests."
        ]
    }
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl space-y-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Privacy Policy
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Last Updated: {new Date().getFullYear()}. Your privacy is our priority.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {sections.map((section) => (
                    <Card key={section.title}>
                        <CardHeader className="flex-row items-center gap-4">
                           <section.icon className="h-8 w-8 text-primary" />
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
                ))}
            </div>

            <Card className="bg-card/50">
                 <CardHeader>
                    <CardTitle className="text-center font-headline text-2xl">Policy Changes</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                     <p>
                        We may update this Privacy Policy occasionally. Continued use of
                        our platform indicates acceptance of any changes.
                    </p>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
