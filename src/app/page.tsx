
import { HumanizerForm } from '@/components/humanizer-form';

export default function Home() {
  return (
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <HumanizerForm />

        <div className="mt-16">
          <section className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-4 text-center font-headline">What is AI Humanizer?</h2>
            <p className="text-lg leading-relaxed text-center text-muted-foreground">
              Our AI Humanizer uses advanced natural language processing to rewrite 
              AI-generated content into authentic, human-sounding text. Perfect for 
              students, content creators, and marketers who need to pass AI detection 
              tools like GPTZero, Turnitin, and Originality.ai.
            </p>
          </section>

          <section className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-6 text-center font-headline">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg bg-card">
                <h3 className="font-semibold mb-2">✓ Bypass AI Detectors</h3>
                <p className="text-muted-foreground">Works with GPTZero, Turnitin, Copyleaks, and Originality.ai</p>
              </div>
              <div className="p-4 border rounded-lg bg-card">
                <h3 className="font-semibold mb-2">✓ Free & Unlimited</h3>
                <p className="text-muted-foreground">No signup required, unlimited usage, 10,000 words per conversion</p>
              </div>
              <div className="p-4 border rounded-lg bg-card">
                <h3 className="font-semibold mb-2">✓ Maintain Meaning</h3>
                <p className="text-muted-foreground">Preserves your original message while improving naturalness</p>
              </div>
              <div className="p-4 border rounded-lg bg-card">
                <h3 className="font-semibold mb-2">✓ Instant Results</h3>
                <p className="text-muted-foreground">Get humanized text in seconds with one click</p>
              </div>
            </div>
          </section>

          <section className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-6 text-center font-headline">How to Use</h2>
            <ol className="space-y-4 max-w-md mx-auto">
              <li className="flex items-center gap-4">
                <span className="w-8 h-8 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold flex-shrink-0">1</span>
                <div>
                  <strong>Paste AI Text:</strong> <span className="text-muted-foreground">Copy your AI-generated content into the input box</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-8 h-8 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold flex-shrink-0">2</span>
                <div>
                  <strong>Click Humanize:</strong> <span className="text-muted-foreground">Our AI rewrites it to sound natural</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-8 h-8 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold flex-shrink-0">3</span>
                <div>
                  <strong>Copy Result:</strong> <span className="text-muted-foreground">Use your undetectable, human-like text anywhere</span>
                </div>
              </li>
            </ol>
          </section>

          <section className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-6 text-center font-headline">FAQ</h2>
            
            <div className="space-y-6 max-w-2xl mx-auto">
              <div>
                <h3 className="text-xl font-semibold mb-2">Is this really free?</h3>
                <p className="text-muted-foreground">Yes! Completely free with no hidden fees, subscriptions, or usage limits.</p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2">Can it bypass Turnitin?</h3>
                <p className="text-muted-foreground">Yes, our AI Humanizer is designed to pass major AI detection tools including Turnitin, GPTZero, and Originality.ai.</p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2">Does it change my text's meaning?</h3>
                <p className="text-muted-foreground">No. It preserves your core message while improving naturalness and human-like qualities.</p>
              </div>
            </div>
          </section>
        </div>
      </main>
  );
}
