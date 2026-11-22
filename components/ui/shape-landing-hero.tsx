import React from "react";
import Link from "next/link";
import { Utensils, MapPin, Clock, ArrowRight, Sparkles } from "lucide-react";

interface HeroProps {
  vendorCount?: number;
}

export function HeroGeometric({ vendorCount = 12 }: HeroProps) {
  return (
    <section className="relative border-b border-border bg-background overflow-hidden">
      {/* Subtle warm ambient glow */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[340px] bg-primary/[0.07] blur-[100px] rounded-full" 
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          
          {/* Main Headline & Value Proposition */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>SRMIST Java Food Court Directory</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-semibold leading-[1.12] tracking-[-0.025em] text-foreground">
              Every food stall. Every menu.{" "}
              <span className="text-primary block mt-1 sm:inline">No guesswork.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
              Discover real menus, verified prices, stall locations, and hostel mess meals before you step into the food court crowd.
            </p>
          </div>

          {/* Campus Food Court Quick Facts / Summary Card */}
          <div className="relative rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Utensils className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">Java Food Court</h2>
                  <p className="text-xs text-muted-foreground">SRM Main Campus, KTR</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-xs font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open Now
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border/60 bg-secondary/50 p-3">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Hours
                </span>
                <p className="mt-1 text-sm font-semibold text-foreground">9 AM – 11 PM</p>
                <p className="text-xs text-muted-foreground">All 7 Days</p>
              </div>

              <div className="rounded-xl border border-border/60 bg-secondary/50 p-3">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> Active Stalls
                </span>
                <p className="mt-1 text-sm font-semibold text-foreground">{vendorCount}+ Counters</p>
                <p className="text-xs text-muted-foreground">Full Menus & Rates</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
              <div className="text-xs text-muted-foreground">
                Looking for hostel meals?
              </div>
              <Link 
                href="/mess" 
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Today&apos;s Mess Menu <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
