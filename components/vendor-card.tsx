import React, { memo } from 'react';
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

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop';

export const VendorCard = memo(function VendorCard({ vendor }: VendorCardProps) {
  const [isCurrentlyOpen, setIsCurrentlyOpen] = React.useState<boolean | null>(null);
  const [imgSrc, setImgSrc] = React.useState(vendor.image_url || FALLBACK_IMAGE);

  React.useEffect(() => {
    setIsCurrentlyOpen(isOpen(vendor.name, vendor.is_open));
  }, [vendor.name, vendor.is_open]);

  React.useEffect(() => {
    setImgSrc(vendor.image_url || FALLBACK_IMAGE);
  }, [vendor.image_url]);

  return (
    <Link
      href={`/vendors/${vendor.slug || vendor.id}`}
      className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-150 hover:border-foreground/25">
        {/* Photography */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
          <Image
            src={imgSrc}
            alt={vendor.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            onError={() => {
              setImgSrc(FALLBACK_IMAGE);
            }}
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-primary">
              {vendor.name}
            </h3>
            {isCurrentlyOpen !== null && (
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-medium ${
                  isCurrentlyOpen
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-red-700 dark:text-red-400'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isCurrentlyOpen ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-red-600 dark:bg-red-400'
                  }`}
                />
                {isCurrentlyOpen ? 'Open' : 'Closed'}
              </span>
            )}
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
            <span className="truncate">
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
