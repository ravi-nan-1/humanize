import Header from '@/components/header';

export default function ContactPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="prose prose-lg mx-auto max-w-4xl dark:prose-invert">
          <h1 className="font-headline">Contact Us</h1>
          <p>
            We’re here to help! If you have questions, feedback, support
            requests, or business inquiries, feel free to reach out to us
            anytime.
          </p>
          <h2>📧 Email Support</h2>
          <p>
            <a href="mailto:support@all2ool.com">support@all2ool.com</a>
          </p>
          <p>We respond within 24–48 hours.</p>
          <h2>🌍 Official Website</h2>
          <p>
            <a href="https://all2ools.com" target="_blank" rel="noopener noreferrer">
              https://all2ools.com
            </a>
          </p>
          <h2>📝 What You Can Contact Us For</h2>
          <ul>
            <li>Technical issues</li>
            <li>Feature requests</li>
            <li>Billing or subscription help</li>
            <li>API access and integration</li>
            <li>Partnerships, collaborations & business inquiries</li>
            <li>Feedback & improvement suggestions</li>
          </ul>
          <h2>📌 We Value Your Feedback</h2>
          <p>
            Your experience matters to us. If you have ideas, recommendations,
            or want new features — we’d love to hear from you.
          </p>
          <h2>⚡ 24/7 Online Service — Worldwide</h2>
          <p>No matter where you are, our team is available to support you.</p>
        </div>
      </main>
    </div>
  );
}
