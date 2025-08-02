'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ShieldHalf } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import React from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/standings', label: 'Standings' },
  { href: '/news', label: 'News' },
  { href: '/highlights', label: 'Highlights' },
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors hover:text-accent",
        pathname === href ? "text-accent" : "text-foreground/80"
      )}
    >
      {label}
    </Link>
  );
  
  const MobileNavLink = ({ href, label }: { href: string; label: string }) => (
     <Link
        href={href}
        onClick={() => setIsOpen(false)}
        className={cn(
            'block px-4 py-2 text-lg rounded-md',
            pathname === href ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
        )}
     >
        {label}
     </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-8 flex items-center gap-2">
          <ShieldHalf className="h-7 w-7 text-accent" />
          <span className="font-headline text-xl font-bold text-foreground">League Hub</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="#">Login</Link>
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
            <Link href="/register">Register</Link>
          </Button>
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                 <div className="p-4">
                    <Link href="/" className="mr-8 flex items-center gap-2 mb-8">
                        <ShieldHalf className="h-7 w-7 text-accent" />
                        <span className="font-headline text-xl font-bold text-foreground">League Hub</span>
                    </Link>
                    <nav className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <MobileNavLink key={link.href} {...link} />
                        ))}
                    </nav>
                 </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
