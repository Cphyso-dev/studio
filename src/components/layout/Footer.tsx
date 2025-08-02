import Link from 'next/link';
import { ShieldHalf } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 mt-auto">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ShieldHalf className="h-6 w-6 text-accent" />
          <span className="font-headline text-lg font-bold">League Hub</span>
        </div>
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} League Hub. All rights reserved.</p>
        <nav className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
          <Link href="#" className="hover:text-foreground">Terms of Service</Link>
        </nav>
      </div>
    </footer>
  );
}
