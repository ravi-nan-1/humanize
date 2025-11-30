import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const features = [
  'Humanize AI-generated text',
  'Rewrite content into natural human language',
  'Remove AI writing patterns',
  'Increase originality',
  'Improve clarity and tone',
  'Pass AI detection tools',
  'Provide plagiarism & originality checks',
  'Offer professional, simplified, and creative rewrites',
];

const whatWeDo = [
    { title: 'AI Humanizer Tool', description: 'Converts AI-generated text into human-sounding writing with natural flow and variations.' },
    { title: 'AI Plagiarism Checker', description: 'Detects copied patterns, paraphrasing, structure similarity, and originality issues.' },
    { title: 'Rewrite & Paraphrasing Engine', description: 'Produces human, professional, academic, or simplified rewrites.' },
    { title: 'SEO Rewriter', description: 'Optimizes content for search engines without losing meaning.' },
];

const whyWeExist = [
    'AI detection tools',
    'Robotic AI tone',
    'Overly perfect grammar',
    'Repetitive patterns',
    'Academic or professional originality requirements',
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl space-y-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    About AI Humanizer Pro
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Your trusted partner for creating natural, human-like content with guaranteed originality and clarity.
                </p>
            </div>

            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                    <blockquote className="border-l-4 border-primary pl-4 text-xl italic text-foreground">
                        To help you write content that is natural, human, and 100% original.
                    </blockquote>
                </CardContent>
            </Card>

            <div className="space-y-6">
                 <h2 className="font-headline text-3xl font-bold text-center">What We Help You Achieve</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-6 w-6 flex-shrink-0 text-primary" />
                            <p className="text-muted-foreground">{feature}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                <h2 className="font-headline text-3xl font-bold text-center">What We Do</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {whatWeDo.map((item) => (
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
                <h2 className="font-headline text-3xl font-bold text-center">Why We Exist</h2>
                 <p className="text-center text-muted-foreground">We created a solution that makes writing easier, more human, and more natural—instantly. We solve common struggles like:</p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {whyWeExist.map((item) => (
                        <Card key={item} className="p-4">
                            <p className="text-center font-medium">{item}</p>
                        </Card>
                    ))}
                </div>
            </div>
            
            <div className="text-center space-y-4">
                <h2 className="font-headline text-3xl font-bold">Our Vision</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    To build the most reliable, secure, and advanced humanization & originality platform trusted worldwide.
                </p>
            </div>
        </div>
      </main>
    </div>
  );
}
