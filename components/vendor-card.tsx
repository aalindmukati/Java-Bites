'use client';

import React, { memo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { isOpen } from '@/lib/utils';
import { MapPin } from 'lucide-react';

interface Vendor {
  id: string;
  slug?: string;
  name: string;
  image_url?: string;
  is_open?: boolean;
  cuisine_type?: string;
  location_in_court?: string;
}

interface VendorCardProps {
  vendor: Vendor;
  avgRating?: number;
}

function subscribeNoop() {
  return () => {};
}

function getClientMounted() {
  return true;
}

function getServerMounted() {
  return false;
}

export const VendorCard = memo(function VendorCard({ vendor }: VendorCardProps) {
  const isClient = useSyncExternalStore(subscribeNoop, getClientMounted, getServerMounted);
  const isCurrentlyOpen = isClient ? isOpen(vendor.name, vendor.is_open) : null;
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const hasValidImage = Boolean(vendor.image_url) && failedUrl !== vendor.image_url;

  return (
    <Link
      href={`/vendors/${vendor.slug || vendor.id}`}
      className="group block h-full rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-sm border border-foreground/20 bg-card transition-colors duration-150 hover:border-foreground">
        {/* Photography or Honest Typographic Fallback */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-foreground/15 bg-secondary">
          {hasValidImage ? (
            <Image
              src={vendor.image_url!}
              alt={vendor.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              onError={() => {
                setFailedUrl(vendor.image_url || null);
              }}
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-foreground p-4 text-background">
              <span className="font-mono text-[10px] uppercase tracking-widest text-acid">
                {vendor.cuisine_type || 'Food Stall'}
              </span>
              <span className="font-display text-2xl font-bold uppercase leading-tight tracking-tight">
                {vendor.name}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-base font-bold tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary">
              {vendor.name}
            </h3>
            {isCurrentlyOpen !== null && (
              <span
                className={`inline-flex shrink-0 items-center rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isCurrentlyOpen
                    ? 'bg-acid text-acid-foreground'
                    : 'border border-border bg-secondary text-muted-foreground'
                }`}
              >
                {isCurrentlyOpen ? 'Open' : 'Closed'}
              </span>
            )}
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
            <span className="truncate uppercase">
              {vendor.cuisine_type || 'Food Stall'}
            </span>
            {vendor.location_in_court && (
              <span className="flex shrink-0 items-center gap-1 truncate">
                <MapPin className="h-3 w-3" />
                {vendor.location_in_court}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
});
