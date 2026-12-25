import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from './ui/github-icon';

export function Footer() {
  return (
    <footer className="border-t border-foreground/20 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
          <span className="font-semibold uppercase tracking-wider text-foreground">
            Java Bites
          </span>
          <span aria-hidden="true">/</span>
          <span>SRMIST Java Food Court</span>
          <span aria-hidden="true">/</span>
          <span>Built by Aalind</span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/vendors"
            className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          >
            Stalls
          </Link>
          <Link
            href="/mess"
            className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          >
            Mess
          </Link>
          <a
            href="https://github.com/aalindmukati"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Aalind's GitHub profile"
            className="group inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-foreground/20 bg-card px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-foreground hover:bg-acid hover:text-acid-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
            <span>View on GitHub</span>
            <ArrowUpRight className="h-3 w-3 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
