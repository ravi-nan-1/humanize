import { Bot } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex h-16 items-center border-b bg-card px-4 md:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <Bot className="h-8 w-8 text-primary" />
        <h1 className="font-headline text-xl font-bold tracking-tight text-foreground md:text-2xl">
          AI Humanizer Pro
        </h1>
      </div>
    </header>
  );
}
