
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-auto border-t bg-card">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row md:px-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} AI Humanizer Pro by all2ools. All rights reserved.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-4 text-sm sm:gap-6">
          <Link
            href="/about"
            className="text-muted-foreground hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-muted-foreground hover:text-foreground"
          >
            Contact
          </Link>
          <Link
            href="/privacy"
            className="text-muted-foreground hover:text-foreground"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="text-muted-foreground hover:text-foreground"
          >
            Terms
          </Link>
          <Link
            href="/info"
            className="text-muted-foreground hover:text-foreground"
          >
            Info
          </Link>
        </nav>
      </div>
    </footer>
  );
}
