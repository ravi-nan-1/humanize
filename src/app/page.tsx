
import { HumanizerForm } from '@/components/humanizer-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle, Zap, Bot, Brain, Users, Code, PenTool, Sparkles, ShieldCheck, Star, ChevronRight, Mail } from 'lucide-react';

const features = [
    {
        icon: Brain,
        title: 'Human-Like Rewrite Engine',
        description: 'Transforms AI text into natural, conversational writing with real human flow and expression.',
    },
    {
        icon: Sparkles,
        title: 'Multiple Writing Styles',
        description: 'Choose from tones like Professional, Academic, Friendly, Creative, Conversational, and Storytelling.',
    },
    {
        icon: ShieldCheck,
        title: 'AI Detector Bypass Mode',
        description: 'Optimized to avoid predictable AI signatures, improving your chances of passing all detection methods.',
    },
    {
        icon: PenTool,
        title: 'Grammar & Readability Enhancement',
        description: 'Automatic improvements to clarity, sentence structure, and flow.',
    },
];

const whoIsItFor = [
    {
        icon: Users,
        title: 'Students',
        description: 'Humanize essays, assignments, and reports while keeping them original.',
    },
    {
        icon: Code,
        title: 'Professionals',
        description: 'Improve emails, proposals, and reports with a polished human tone.',
    },
    {
        icon: Bot,
        title: 'Marketers & Creators',
        description: 'Create natural, engaging content for blogs, ads, and social media.',
    },
    {
        icon: Zap,
        title: 'Developers & Agencies',
        description: 'Generate human-quality content at scale for clients and websites.',
    },
]

const testimonials = [
    {
        quote: 'The only tool that actually makes AI content sound human!',
        author: 'Sarah, Content Strategist',
    },
    {
        quote: 'Passed every AI detector I tried. Amazing.',
        author: 'Ryan, Student',
    },
    {
        quote: 'Saved my team hours of editing every week.',
        author: 'Priya, Agency Owner',
    }
]

const faqs = [
    {
        question: 'Does AI Humanizer change the meaning of my content?',
        answer: 'No. It rewrites sentences without altering factual accuracy or intent. Our advanced rewriting engine restructures sentences, adjusts tone, and adds natural variation while preserving your core message.',
    },
    {
        question: 'Is the output unique?',
        answer: 'Yes—every result is 100% uniquely rewritten. Our AI paraphraser avoids common AI patterns to produce original content, so you don\'t have to worry about plagiarism.',
    },
    {
        question: 'Can it bypass AI detection tools?',
        answer: 'Yes, it is designed to maximize human-like structure and randomness to help you pass most major detectors, including GPTZero, Turnitin, Copyleaks, and Originality.ai.',
    }
]

export default function Home() {
  return (
      <main className="flex-1">
        <section id="hero" className="text-center py-16 md:py-24 px-4">
          <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold">AI Humanizer</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Turn AI-Generated Text into Natural, Human-Like Content. Say goodbye to robotic, detectable AI writing.
          </p>
           <div className="mt-8">
                <Button size="lg" asChild>
                    <a href="#humanizer-form">
                        Humanize Text Now <ChevronRight className="ml-2 h-5 w-5" />
                    </a>
                </Button>
            </div>
        </section>

        <div id="humanizer-form" className="p-4 md:p-6 lg:p-8">
            <HumanizerForm />
        </div>

        <section id="why" className="max-w-6xl mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-primary" />
                        <CardTitle className="text-lg">Make AI Text Sound Truly Human</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Our advanced rewriting engine restructures sentences, adjusts tone, adds natural variation, and removes “AI patterns”.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center gap-3">
                        <ShieldCheck className="w-6 h-6 text-primary" />
                        <CardTitle className="text-lg">Bypass AI Detectors</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Pass top detection tools like GPTZero, Turnitin, Copyleaks, ZeroGPT, and more.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center gap-3">
                        <Sparkles className="w-6 h-6 text-primary" />
                        <CardTitle className="text-lg">Keep Your Original Meaning</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">We humanize your text without losing context, accuracy, or style.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center gap-3">
                        <Mail className="w-6 h-6 text-primary" />
                        <CardTitle className="text-lg">Email Writing</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Craft professional or casual emails instantly for any situation.</p>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section id="features" className="py-16 md:py-24 px-4 bg-muted/30">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 text-center font-headline">Core Features</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div key={feature.title} className="flex gap-4 items-start">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                                    <p className="text-muted-foreground">{feature.description}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
        
        <section id="who-is-it-for" className="py-16 md:py-24 px-4">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 text-center font-headline">Who Is It For?</h2>
                 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {whoIsItFor.map((item) => {
                        const Icon = item.icon;
                        return (
                        <Card key={item.title} className="text-center">
                            <CardHeader className="items-center">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <Icon className="w-8 h-8 text-primary" />
                                </div>
                                <CardTitle>{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Card>
                    )})}
                 </div>
            </div>
        </section>

        <section id="how-it-works" className="py-16 md:py-24 px-4 text-center bg-muted/30">
            <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 font-headline">How It Works</h2>
                <div className="relative">
                    <div className="absolute left-1/2 top-4 bottom-4 w-0.5 bg-border -translate-x-1/2 hidden md:block"></div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold text-lg z-10">1</div>
                            <h3 className="font-semibold">Paste Your AI Text</h3>
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold text-lg z-10">2</div>
                            <h3 className="font-semibold">Choose Tone & Settings</h3>
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold text-lg z-10">3</div>
                            <h3 className="font-semibold">Click & Copy Your Text</h3>
                        </div>
                    </div>
                </div>
                <p className="mt-6 text-muted-foreground">Fast. Clean. Zero learning curve.</p>
            </div>
        </section>

        <section id="testimonials" className="py-16 md:py-24 px-4">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 text-center font-headline">Loved by Professionals</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map(t => (
                        <Card key={t.author}>
                            <CardContent className="p-6">
                                <div className="flex mb-2">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
                                </div>
                                <blockquote className="text-lg italic">"{t.quote}"</blockquote>
                                <p className="mt-4 font-semibold text-right">- {t.author}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        <section id="faq" className="py-16 md:py-24 px-4 bg-muted/30">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 text-center font-headline">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                    {faqs.map(faq => (
                         <AccordionItem key={faq.question} value={faq.question}>
                            <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-base text-muted-foreground">
                            {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>

        <section id="final-cta" className="text-center py-16 md:py-24 px-4">
             <h2 className="font-headline text-3xl sm:text-4xl font-bold">Humanize Your Text in Seconds</h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
                Get natural, authentic writing — without the robotic AI feel.
            </p>
             <div className="mt-8">
                <Button size="lg" asChild>
                    <a href="#humanizer-form">
                        Try AI Humanizer Now (Free)
                    </a>
                </Button>
            </div>
        </section>

      </main>
  );
}
