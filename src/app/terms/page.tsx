import Header from '@/components/header';

export default function TermsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="prose prose-lg mx-auto max-w-4xl dark:prose-invert">
          <h1 className="font-headline">Terms & Conditions</h1>
          <p>
            Welcome to AI Humanizer Pro. By using our website or tools, you
            agree to these terms.
          </p>
          <h2>1. Use of Our Service</h2>
          <p>
            You agree to use our platform responsibly and not engage in:
          </p>
          <ul>
            <li>Illegal activities</li>
            <li>Academic misconduct</li>
            <li>Misuse of AI tools</li>
            <li>Attempts to hack, exploit, or overload the system</li>
          </ul>
          <p>
            Our tools are created for writing improvement, originality
            checking, and educational purposes.
          </p>
          <h2>2. Accuracy Disclaimer</h2>
          <p>While our AI tools strive for accuracy:</p>
          <ul>
            <li>No AI humanizer or plagiarism checker is 100% perfect</li>
            <li>Results should be used as guidance, not absolute authority</li>
            <li>You are responsible for verifying your final output</li>
          </ul>
          <p>
            We are not liable for decisions made based on the tool’s output.
          </p>
          <h2>3. Intellectual Property</h2>
          <p>
            All features, content, design, code, logos, and text belong to AI
            Humanizer Pro.
          </p>
          <p>
            Users may not copy, modify, or redistribute without permission.
          </p>
          <h2>4. Limitations of Liability</h2>
          <p>We are not responsible for:</p>
          <ul>
            <li>Misuse of our services</li>
            <li>Losses or damages caused by inaccurate results</li>
            <li>
              Academic or professional consequences based on tool usage
            </li>
            <li>Third-party service outages or issues</li>
          </ul>
          <h2>5. Subscription & Billing (If Applicable)</h2>
          <p>If you use premium plans:</p>
          <ul>
            <li>Payments are recurring unless canceled</li>
            <li>Refunds follow platform policy</li>
            <li>Misuse or abuse may result in account termination</li>
          </ul>
          <h2>6. Changes to Terms</h2>
          <p>
            We may update these terms anytime. Using the site after updates
            means you accept the new terms.
          </p>
          <h2>7. Contact</h2>
          <p>
            For questions or concerns, email: <br />
            <a href="mailto:support@all2ool.com">support@all2ool.com</a>
          </p>
        </div>
      </main>
    </div>
  );
}
