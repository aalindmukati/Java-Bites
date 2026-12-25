'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ui/theme-toggle';
import { GitHubIcon } from './ui/github-icon';
import { useDiwali } from './diwali/use-diwali';
import { DiwaliDiya } from './diwali/diwali-diya';

export function Navbar() {
  const pathname = usePathname();
  const { isActive, isMounted } = useDiwali();
  const showDiwali = isMounted && isActive;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-foreground/20 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Editorial Masthead Brand */}
        <Link
          href="/"
          data-diwali-logo="true"
          className="group flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-85"
        >
          <Image
            src="/logo.png"
            alt="Java Bites Logo"
            width={28}
            height={28}
            className="shrink-0 rounded-sm border border-foreground/20 object-contain"
            priority
          />
          <span className="flex items-center gap-2">
            <span className="font-display text-lg font-bold tracking-[-0.03em] uppercase">
              Java Bites
            </span>
            <span className="hidden rounded-sm border border-foreground/20 bg-secondary px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:inline-block">
              SRM·KTR
            </span>
            {showDiwali && (
              <span className="inline-flex items-center transition-transform group-hover:scale-110">
                <DiwaliDiya size={18} />
              </span>
            )}
          </span>
        </Link>

        {/* Navigation */}
        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-4">
          <Link
            href="/vendors"
            className={`inline-flex min-h-[40px] items-center px-2.5 font-mono text-xs uppercase tracking-wider transition-colors sm:px-3 ${
              pathname.startsWith('/vendors')
                ? 'font-semibold text-primary underline decoration-primary decoration-2 underline-offset-8'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Stalls
          </Link>
          <Link
            href="/mess"
            className={`inline-flex min-h-[40px] items-center px-2.5 font-mono text-xs uppercase tracking-wider transition-colors sm:px-3 ${
              pathname.startsWith('/mess')
                ? 'font-semibold text-primary underline decoration-primary decoration-2 underline-offset-8'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Mess
          </Link>
          <div className="mx-1 h-4 w-px bg-foreground/20" aria-hidden="true" />
          <a
            href="https://github.com/aalindmukati"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Aalind's GitHub profile"
            title="View on GitHub"
            className="group relative inline-flex h-9 w-9 items-center justify-center rounded-sm border border-foreground/20 bg-card text-foreground transition-colors hover:border-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <GitHubIcon className="h-4 w-4" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-full mt-2 hidden whitespace-nowrap rounded-sm border border-foreground/20 bg-foreground px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
            >
              View on GitHub
            </span>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
