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
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Logo / Wordmark */}
        <Link 
          href="/" 
          data-diwali-logo="true"
          className="group flex items-center gap-2.5 text-lg font-semibold tracking-tight text-foreground transition-opacity hover:opacity-90"
        >
          <div className="relative">
            <Image
              src="/logo.png"
              alt="Java Bites Logo"
              width={28}
              height={28}
              className="rounded-lg object-contain shrink-0"
              priority
            />
          </div>
          <span className="flex items-center gap-2">
            <span>Java Bites</span>
            {showDiwali && (
              <span className="inline-flex items-center transition-transform group-hover:scale-110">
                <DiwaliDiya size={19} />
              </span>
            )}
          </span>
        </Link>

        {/* Right: Navigation Links */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/vendors"
            className={`text-sm font-medium transition-colors hover:text-foreground ${
              pathname.startsWith('/vendors') ? 'text-primary font-semibold' : 'text-muted-foreground'
            }`}
          >
            Food Stalls
          </Link>
          <Link
            href="/mess"
            className={`text-sm font-medium transition-colors hover:text-foreground ${
              pathname.startsWith('/mess') ? 'text-primary font-semibold' : 'text-muted-foreground'
            }`}
          >
            Today&apos;s Mess
          </Link>
          <div className="h-4 w-px bg-border" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
