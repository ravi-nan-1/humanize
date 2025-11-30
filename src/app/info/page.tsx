import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function InfoPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="prose prose-lg mx-auto max-w-4xl dark:prose-invert">
          <div className="text-center mb-12">
            <h1 className="font-headline text-4xl font-bold">
              Turn AI text into natural human writing in one click.
            </h1>
            <p className="text-xl text-muted-foreground">
              No prompts, no ChatGPT accounts, no complexity. Just paste,
              click, and get human-style content instantly.
            </p>
          </div>

          <h2 className="font-headline">
            ⭐ Why an AI Humanizer is Better Than Using ChatGPT Directly
          </h2>
          <p>
            Many people think: “Why use an AI Humanizer? I can just paste the
            text into ChatGPT.” But the truth is — ChatGPT alone cannot
            guarantee fully humanized content.
          </p>
          <p>Here&apos;s what makes an AI Humanizer Tool better:</p>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  🔥 1. One-Click Humanization (No Prompt Skills Needed)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  <strong>ChatGPT requires:</strong>
                </p>
                <ul>
                  <li>Writing good prompts</li>
                  <li>Trial & error</li>
                  <li>Manual adjustments</li>
                  <li>Rewriting multiple times</li>
                </ul>
                <p>
                  <strong>Your AI Humanizer gives:</strong>
                </p>
                <ul>
                  <li>✔ One-click conversion</li>
                  <li>✔ Consistent output</li>
                  <li>✔ No prompt engineering</li>
                  <li>✔ Guaranteed human-like rewrite</li>
                  <li>✔ Stable quality every time</li>
                </ul>
                <p>This is what users actually want.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  🔥 2. Human Writing Patterns — Not AI Patterns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  <strong>ChatGPT often writes with:</strong>
                </p>
                <ul>
                  <li>Structured sentences</li>
                  <li>Predictable patterns</li>
                  <li>Clean grammar</li>
                  <li>Balanced tone</li>
                </ul>
                <p>
                  <strong>Your AI Humanizer specifically adds:</strong>
                </p>
                <ul>
                  <li>✔ Human imperfections</li>
                  <li>✔ Natural flow</li>
                  <li>✔ Randomized sentence structure</li>
                  <li>✔ More emotional tone</li>
                  <li>✔ Real human writing rhythm</li>
                </ul>
                <p>
                  This makes it much harder for AI detectors to classify the
                  content as AI-generated.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>🔥 3. Bypasses AI Detection Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  <strong>
                    ChatGPT output can still get marked as AI by:
                  </strong>
                </p>
                <ul>
                  <li>GPTZero</li>
                  <li>Turnitin</li>
                  <li>CopyLeaks</li>
                  <li>Originality.ai</li>
                  <li>ZeroGPT</li>
                </ul>
                <p>
                  <strong>Your AI Humanizer applies:</strong>
                </p>
                <ul>
                  <li>✔ Style randomization</li>
                  <li>✔ Semantic rewriting</li>
                  <li>✔ Human sentence patterns</li>
                  <li>✔ Burstiness + perplexity balancing</li>
                  <li>✔ Noise-based human variation</li>
                </ul>
                <p>That’s why it&apos;s more effective.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>🔥 4. No ChatGPT Account Needed</CardTitle>
              </CardHeader>
              <CardContent>
                 <p>
                  <strong>Users don’t need:</strong>
                </p>
                <ul>
                  <li>❌ ChatGPT Plus</li>
                  <li>❌ OpenAI API key</li>
                  <li>❌ Prompt knowledge</li>
                </ul>
                <p>
                  <strong>Your tool is:</strong>
                </p>
                <ul>
                  <li>✔ 100% online</li>
                  <li>✔ Browser-based</li>
                  <li>✔ Fast and easy</li>
                  <li>✔ Always accessible</li>
                </ul>
                <p>This brings huge conversion from non-tech users.</p>
              </CardContent>
            </Card>
          </div>
          
           <h2 className="font-headline mt-12">
            ⭐ FAQ: Why Not Just Use ChatGPT?
          </h2>
           <div className="space-y-4">
              <div>
                  <h3 className="font-semibold">Q: Why should I use this instead of ChatGPT?</h3>
                  <p>ChatGPT is powerful, but it creates text that still sounds like AI. Our humanizer is trained specifically to rewrite text with natural human variations, emotional flow, and sentence randomness — making it undetectable by AI detectors.</p>
              </div>
               <div>
                  <h3 className="font-semibold">Q: Can ChatGPT do the same thing?</h3>
                  <p>Not without advanced prompts, repeated attempts, and fine-tuned output. Our tool does it instantly.</p>
              </div>
               <div>
                  <h3 className="font-semibold">Q: Does the humanizer change the meaning?</h3>
                  <p>No. It rewrites your text clearly while keeping your original message intact.</p>
              </div>
              <div>
                  <h3 className="font-semibold">Q: Will it pass AI detection tools?</h3>
                  <p>Yes, it is specifically designed to make text look like it was written by a human, increasing the chances of passing detection systems.</p>
              </div>
           </div>

        </div>
      </main>
    </div>
  );
}
