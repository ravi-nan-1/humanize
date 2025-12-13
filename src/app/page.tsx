
import { HumanizerForm } from '@/components/humanizer-form';
import { ShieldCheck, Zap, Bot } from 'lucide-react';

export default function Home() {
  return (
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <HumanizerForm />

        <div className="mt-16">
          <section className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-4 text-center font-headline">What is an AI Humanizer?</h2>
            <p className="text-lg leading-relaxed text-center text-muted-foreground">
              An AI humanizer is a tool that transforms AI-generated text into 
              natural, human-like content. Our free AI humanizer helps you bypass 
              AI detectors like Turnitin, GPTZero, and Originality.ai. This AI text rewriting tool will convert AI text to human, making your content undetectable.
            </p>
          </section>

          <section className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-6 text-center font-headline">How to Humanize AI Text in 3 Steps</h2>
            <ol className="space-y-4 max-w-md mx-auto">
              <li className="flex items-center gap-4">
                <span className="w-8 h-8 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold flex-shrink-0">1</span>
                <div>
                  <strong>Paste Your AI Text:</strong> <span className="text-muted-foreground">Copy your ChatGPT or AI-generated content</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-8 h-8 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold flex-shrink-0">2</span>
                <div>
                  <strong>Click Humanize:</strong> <span className="text-muted-foreground">Our AI humanizer rewrites it naturally</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-8 h-8 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold flex-shrink-0">3</span>
                <div>
                  <strong>Copy Results:</strong> <span className="text-muted-foreground">Get undetectable, human-like text</span>
                </div>
              </li>
            </ol>
          </section>

          <section className="max-w-4xl mx-auto px-4 py-12 text-center">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <ShieldCheck className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
                <p className="text-muted-foreground">Your text is never stored. All processing happens in real-time and is deleted instantly.</p>
              </div>
              <div className="flex flex-col items-center">
                <Zap className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Fast & Instant</h3>
                <p className="text-muted-foreground">Get your human-like text in seconds. No queues, no waiting—just instant results.</p>
              </div>
              <div className="flex flex-col items-center">
                <Bot className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">100% Free</h3>
                <p className="text-muted-foreground">Enjoy unlimited use with no sign-ups or watermarks. This AI humanizer is free forever.</p>
              </div>
            </div>
          </section>


          <section className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-6 text-center font-headline">Why Use Our Free AI Humanizer?</h2>
            <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
              <div className="p-4 border rounded-lg bg-card">
                <p>✓ Bypass all AI detectors (Turnitin, GPTZero, Copyleaks)</p>
              </div>
              <div className="p-4 border rounded-lg bg-card">
                <p>✓ Free unlimited use - no signup required</p>
              </div>
              <div className="p-4 border rounded-lg bg-card">
                <p>✓ Maintain original meaning while improving naturalness</p>
              </div>
              <div className="p-4 border rounded-lg bg-card">
                <p>✓ Works with ChatGPT, Gemini, Claude, and all AI writers</p>
              </div>
            </div>
          </section>

          <section className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-6 text-center font-headline">Frequently Asked Questions</h2>
            
            <div className="space-y-6 max-w-2xl mx-auto">
              <div>
                <h3 className="text-xl font-semibold mb-2">Is this AI humanizer really free?</h3>
                <p className="text-muted-foreground">Yes! Our AI humanizer is 100% free with unlimited usage. We do not ask for signups or subscriptions to use this human writing generator.</p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2">Can it bypass Turnitin AI detection?</h3>
                <p className="text-muted-foreground">Absolutely. Our AI humanizer is specifically designed to pass Turnitin, GPTZero, and other major AI detectors by producing natural, human-like text.</p>
              </div>
            </div>
          </section>
        </div>
      </main>
  );
}
