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

export const VendorCard = memo(function VendorCard({ vendor }: VendorCardProps) {
  const [isCurrentlyOpen, setIsCurrentlyOpen] = React.useState(false);
  const fallbackImage = 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop';
  const [imgSrc, setImgSrc] = React.useState(vendor.image_url || fallbackImage);

  React.useEffect(() => {
    setIsCurrentlyOpen(isOpen(vendor.name, vendor.is_open));
  }, [vendor.name, vendor.is_open]);

  React.useEffect(() => {
    setImgSrc(vendor.image_url || fallbackImage);
  }, [vendor.image_url]);

  return (
    <Link 
      href={`/vendors/${vendor.slug || vendor.id}`} 
      className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
    >
      <div className="overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:border-primary/50 hover:shadow-md hover:shadow-black/10 active:scale-[0.99] h-full flex flex-col justify-between">
        
        {/* Cover Image Container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
          <Image
            src={imgSrc}
            alt={vendor.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            onError={() => {
              setImgSrc(fallbackImage);
            }}
            loading="lazy"
          />

          {/* Vignette Gradient for badge legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

          {/* Open/Closed Badge - subtle and clear */}
          <div className="absolute top-3 right-3 z-10">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md shadow-xs ${
                isCurrentlyOpen
                  ? 'bg-black/70 text-emerald-400 border border-emerald-500/30'
                  : 'bg-black/70 text-red-400 border border-red-500/30'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${isCurrentlyOpen ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
              {isCurrentlyOpen ? 'Open' : 'Closed'}
            </span>
          </div>

          {/* Cuisine Pill if available */}
          {vendor.cuisine_type && (
            <div className="absolute bottom-3 left-3 z-10">
              <span className="rounded-md bg-black/65 backdrop-blur-md px-2 py-0.5 text-xs font-medium text-amber-200 border border-white/10">
                {vendor.cuisine_type}
              </span>
            </div>
          )}
        </div>

        {/* Minimal Vendor Info */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <h3 className="text-base font-semibold text-foreground tracking-tight transition-colors group-hover:text-primary">
            {vendor.name}
          </h3>
          {vendor.location_in_court && (
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3 text-primary shrink-0" />
              <span className="truncate">{vendor.location_in_court}</span>
            </p>
          )}
        </div>

      </div>
    </Link>
  );
});
