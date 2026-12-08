'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ui/theme-toggle';
import { useDiwali } from './diwali/use-diwali';
import { DiwaliDiya } from './diwali/diwali-diya';

export function Navbar() {
  const pathname = usePathname();
  const { isActive, isMounted } = useDiwali();
  const showDiwali = isMounted && isActive;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          data-diwali-logo="true"
          className="group flex items-center gap-2.5 text-base font-semibold tracking-[-0.02em] text-foreground transition-opacity hover:opacity-80"
        >
          <Image
            src="/logo.png"
            alt="Java Bites Logo"
            width={28}
            height={28}
            className="shrink-0 rounded-md object-contain"
            priority
          />
          <span className="flex items-center gap-2">
            <span>Java Bites</span>
            {showDiwali && (
              <span className="inline-flex items-center transition-transform group-hover:scale-110">
                <DiwaliDiya size={18} />
              </span>
            )}
          </span>
        </Link>

        {/* Navigation Links */}
        <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-5">
          <Link
            href="/vendors"
            className={`inline-flex min-h-[40px] items-center px-2.5 text-sm transition-colors ${
              pathname.startsWith('/vendors')
                ? 'font-medium text-foreground underline decoration-primary decoration-2 underline-offset-8'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Stalls
          </Link>
          <Link
            href="/mess"
            className={`inline-flex min-h-[40px] items-center px-2.5 text-sm transition-colors ${
              pathname.startsWith('/mess')
                ? 'font-medium text-foreground underline decoration-primary decoration-2 underline-offset-8'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Today&apos;s Mess
          </Link>
          <div className="mx-1 h-4 w-px bg-border" aria-hidden="true" />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
