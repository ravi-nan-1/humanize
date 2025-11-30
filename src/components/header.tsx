
'use client';

import Link from 'next/link';
import { Bot, Languages, Menu } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { translations } from '@/lib/translations';

const languages = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'zh', label: 'Mandarin' },
  { value: 'hi', label: 'Hindi' },
];

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' },
    { href: '/info', label: 'Info' },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentLang = searchParams.get('lang') || 'en';

  const handleLanguageChange = (lang: string) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    current.set('lang', lang);
    const search = current.toString();
    const query = search ? `?${search}` : '';
    router.push(`${pathname}${query}`);
  };
  
  const getLinkHref = (href: string) => {
    return currentLang !== 'en' ? `${href}?lang=${currentLang}` : href;
  }

  return (
    <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b bg-card px-4 md:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <Link href={getLinkHref('/')} className="flex items-center gap-3">
          <Bot className="h-8 w-8 text-primary" />
          <h1 className="hidden font-headline text-xl font-bold tracking-tight text-foreground sm:block md:text-2xl">
            AI Humanizer Pro
          </h1>
        </Link>
         <nav className="hidden items-center gap-4 md:flex">
            {navLinks.map((link) => (
                <Link key={link.href} href={getLinkHref(link.href)} className="text-sm font-medium text-muted-foreground hover:text-foreground">
                    {translations[currentLang]?.nav?.[link.label.toLowerCase() as keyof typeof translations.en.nav] || link.label}
                </Link>
            ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
            <Languages className="h-5 w-5 text-muted-foreground" />
            <Select onValueChange={handleLanguageChange} value={currentLang}>
            <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
                {languages.map(lang => (
                <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                </SelectItem>
                ))}
            </SelectContent>
            </Select>
        </div>

        <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="right">
                    <div className="grid gap-4 p-4">
                        <Link href={getLinkHref('/')} className="flex items-center gap-3">
                            <Bot className="h-8 w-8 text-primary" />
                            <span className="font-headline text-xl font-bold">AI Humanizer Pro</span>
                        </Link>
                         <nav className="grid gap-2">
                            {navLinks.map((link) => (
                                <Link
                                key={link.href}
                                href={getLinkHref(link.href)}
                                className="flex w-full items-center py-2 text-lg font-semibold"
                                >
                                {translations[currentLang]?.nav?.[link.label.toLowerCase() as keyof typeof translations.en.nav] || link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
