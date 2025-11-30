import Header from '@/components/header';

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="prose prose-lg mx-auto max-w-4xl dark:prose-invert">
          <h1 className="font-headline">Privacy Policy</h1>
          <p>Last Updated: {new Date().getFullYear()}</p>
          <p>
            At AI Humanizer Pro, we take your privacy seriously. This Privacy
            Policy explains how we collect, use, and protect your information
            when you use our services.
          </p>
          <p>
            By using our website or tools, you agree to the practices described
            in this policy.
          </p>
          <h2>1. Information We Collect</h2>
          <p>We may collect:</p>
          <h3>a. Text You Enter</h3>
          <ul>
            <li>Text submitted for humanization or plagiarism checking</li>
            <li>Uploaded documents or copied text</li>
            <li>
              ⚠️ We do NOT store or save your content permanently.
            </li>
          </ul>
          <h3>b. Basic Usage Data</h3>
          <ul>
            <li>Device information</li>
            <li>Browser type</li>
            <li>IP (for security & abuse prevention)</li>
            <li>Interaction data (buttons clicked, pages viewed)</li>
          </ul>
          <h3>c. Optional Information</h3>
          <p>
            If you contact us or create an account, we may collect:
          </p>
          <ul>
            <li>Name</li>
            <li>Email</li>
            <li>Message content</li>
          </ul>
          <h2>2. How We Use Your Information</h2>
          <p>We use data to:</p>
          <ul>
            <li>Provide AI humanizer & plagiarism services</li>
            <li>Improve tool accuracy</li>
            <li>Enhance user experience</li>
            <li>Prevent abuse or fraudulent usage</li>
            <li>Respond to support requests</li>
          </ul>
          <p>We never sell your data.</p>
          <h2>3. Text & Document Processing</h2>
          <p>Your text is:</p>
          <ul>
            <li>Processed temporarily</li>
            <li>Not stored permanently</li>
            <li>Not shared with third parties</li>
            <li>Automatically deleted after task completion</li>
          </ul>
          <h2>4. Cookies</h2>
          <p>We may use cookies for:</p>
          <ul>
            <li>Essential website functions</li>
            <li>Analytics</li>
            <li>Improving user experience</li>
          </ul>
          <p>You may disable cookies anytime.</p>
          <h2>5. Third-Party Services</h2>
          <p>We may use:</p>
          <ul>
            <li>Google Analytics</li>
            <li>Firebase hosting</li>
            <li>Payment gateways (if using premium plans)</li>
          </ul>
          <p>
            These services may collect their own data under their policies.
          </p>
          <h2>6. Your Rights</h2>
          <p>You may:</p>
          <ul>
            <li>Request data deletion</li>
            <li>Ask what data we hold</li>
            <li>Opt out of analytics</li>
            <li>Request account removal</li>
          </ul>
          <p>
            Contact us at <a href="mailto:support@all2ool.com">support@all2ool.com</a>.
          </p>
          <h2>7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy occasionally. Continued use of
            our platform indicates acceptance of any changes.
          </p>
        </div>
      </main>
    </div>
  );
}
