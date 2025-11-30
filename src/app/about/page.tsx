import Header from '@/components/header';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="prose prose-lg mx-auto max-w-4xl dark:prose-invert">
          <h1 className="font-headline">
            About Us – Your Trusted AI Humanizer & Plagiarism Solutions
          </h1>
          <p>
            Welcome to AI Humanizer Pro, a next-generation AI-powered platform
            designed to help users create natural, human-like content while
            ensuring originality, clarity, and quality.
          </p>
          <p>
            We understand the growing need for content that sounds natural,
            authentic, and completely human — especially in a world where AI
            writing tools are widely used. Our mission is simple:
          </p>
          <blockquote>
            To help you write content that is natural, human, and 100%
            original.
          </blockquote>
          <p>
            Whether you are a student, creator, freelancer, professional, or
            business, we provide tools that:
          </p>
          <ul>
            <li>Humanize AI-generated text</li>
            <li>Rewrite content into natural human language</li>
            <li>Remove AI writing patterns</li>
            <li>Increase originality</li>
            <li>Improve clarity and tone</li>
            <li>Pass AI detection tools</li>
            <li>Provide plagiarism & originality checks</li>
            <li>Offer professional, simplified, and creative rewrites</li>
          </ul>
          <h2>What We Do</h2>
          <p>Our platform offers:</p>
          <ul>
            <li>
              <strong>AI Humanizer Tool</strong>: Converts AI-generated text
              into human-sounding writing with natural flow and variations.
            </li>
            <li>
              <strong>AI Plagiarism Checker</strong>: Detects copied patterns,
              paraphrasing, structure similarity, and originality issues.
            </li>
            <li>
              <strong>Rewrite & Paraphrasing Engine</strong>: Produces human,
              professional, academic, or simplified rewrites.
            </li>
            <li>
              <strong>SEO Rewriter</strong>: Optimizes content for search
              engines without losing meaning.
            </li>
          </ul>
          <h2>Why We Exist</h2>
          <p>Many users struggle with:</p>
          <ul>
            <li>AI detection tools</li>
            <li>Robotic AI tone</li>
            <li>Overly perfect grammar</li>
            <li>Repetitive patterns</li>
            <li>Academic or professional originality requirements</li>
          </ul>
          <p>
            We created a solution that makes writing easier, more human, and
            more natural — instantly.
          </p>
          <h2>Our Vision</h2>
          <p>
            To build the most reliable, secure, and advanced humanization &
            originality platform trusted worldwide.
          </p>
        </div>
      </main>
    </div>
  );
}
