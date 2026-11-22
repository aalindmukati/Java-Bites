'use client';

import { useState, useMemo, useRef, useEffect, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Fuse from 'fuse.js';
import { Search, Store, ArrowRight, Loader2, X, Utensils } from 'lucide-react';
import { VegIndicator } from './ui/veg-indicator';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  is_veg?: any;
}

interface Vendor {
  id: string;
  slug?: string;
  name: string;
  cuisine_type?: string;
  location_in_court?: string;
  is_open?: boolean;
  menu_items?: MenuItem[];
}

interface GlobalSearchProps {
  vendors: Vendor[];
}

interface SearchItem {
  id: string;
  type: 'vendor' | 'dish';
  name: string;
  vendorName: string;
  vendorSlug: string;
  cuisine?: string;
  location?: string;
  price?: number;
  category?: string;
  isVeg?: boolean;
}

const POPULAR_SEARCH_CHIPS = [
  'Biryani',
  'Cold Coffee',
  'Dosa',
  'Rolls',
  'Maggi',
  'Juice',
  'Thali',
];

export function GlobalSearch({ vendors }: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [isPending, startTransition] = useTransition();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Flatten vendors and menu items into a searchable index
  const searchIndex = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [];

    vendors.forEach((vendor) => {
      const slug = vendor.slug || vendor.id;

      // 1. Add Vendor entry
      items.push({
        id: `vendor-${vendor.id}`,
        type: 'vendor',
        name: vendor.name,
        vendorName: vendor.name,
        vendorSlug: slug,
        cuisine: vendor.cuisine_type,
        location: vendor.location_in_court,
      });

      // 2. Add Dish entries from vendor's menu
      if (vendor.menu_items && vendor.menu_items.length > 0) {
        vendor.menu_items.forEach((dish) => {
          items.push({
            id: `dish-${vendor.id}-${dish.id || dish.name}`,
            type: 'dish',
            name: dish.name,
            vendorName: vendor.name,
            vendorSlug: slug,
            price: dish.price,
            category: dish.category,
            isVeg: dish.is_veg,
            cuisine: vendor.cuisine_type,
          });
        });
      }
    });

    return items;
  }, [vendors]);

  // Configure Fuse.js for fuzzy matching
  const fuse = useMemo(() => {
    return new Fuse(searchIndex, {
      keys: [
        { name: 'name', weight: 0.6 },
        { name: 'vendorName', weight: 0.3 },
        { name: 'cuisine', weight: 0.2 },
        { name: 'category', weight: 0.1 },
      ],
      threshold: 0.35,
      includeScore: true,
      minMatchCharLength: 2,
    });
  }, [searchIndex]);

  // Dynamic search results
  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed || trimmed.length < 2) return [];
    return fuse.search(trimmed).slice(0, 8).map((res) => res.item);
  }, [query, fuse]);

  // Separate vendors and dishes for grouped display
  const { vendorResults, dishResults } = useMemo(() => {
    const v: SearchItem[] = [];
    const d: SearchItem[] = [];
    results.forEach((item) => {
      if (item.type === 'vendor') v.push(item);
      else d.push(item);
    });
    return { vendorResults: v, dishResults: d };
  }, [results]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Reset highlighted index when results change
  useEffect(() => {
    setHighlightedIndex(-1);
  }, [results]);

  const handleSelect = (item: SearchItem) => {
    setPendingId(item.id);
    startTransition(() => {
      router.push(`/vendors/${item.vendorSlug}`);
    });
  };

  const handleViewAll = () => {
    setPendingId('view-all');
    startTransition(() => {
      router.push(`/vendors?search=${encodeURIComponent(query.trim())}`);
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || results.length === 0) {
      if (e.key === 'Enter' && query.trim()) {
        handleViewAll();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (highlightedIndex >= 0 && highlightedIndex < results.length) {
        handleSelect(results[highlightedIndex]);
      } else if (query.trim()) {
        handleViewAll();
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={containerRef} className="relative z-30 w-full max-w-2xl">
      {/* Search Input Bar */}
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-5 h-5 text-muted-foreground pointer-events-none" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={isOpen && results.length > 0}
          aria-controls="global-search-results"
          aria-autocomplete="list"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search by stall name, dish, or cuisine (e.g. Biryani, Dosa, Waffle)..."
          className="h-13 w-full rounded-xl border border-border bg-card pl-12 pr-11 text-base text-foreground placeholder:text-muted-foreground outline-none transition-[background-color,border-color,box-shadow] duration-150 hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-xs"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            className="absolute right-3.5 p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick Search Chips */}
      <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs text-muted-foreground scrollbar-none">
        <span className="shrink-0 text-muted-foreground/80 font-medium mr-1 flex items-center gap-1">
          <Utensils className="w-3 h-3 text-primary" /> Popular:
        </span>
        {POPULAR_SEARCH_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              setQuery(chip);
              setIsOpen(true);
              inputRef.current?.focus();
            }}
            className="shrink-0 rounded-full border border-border/80 bg-secondary/40 px-2.5 py-1 text-xs text-muted-foreground hover:border-primary/50 hover:bg-secondary hover:text-foreground transition-colors"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Popover Results */}
      {isOpen && query.trim().length >= 2 && (
        <div 
          id="global-search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-popover shadow-xl shadow-black/25 animate-in fade-in-0 duration-150"
        >
          {results.length > 0 ? (
            <div className="divide-y divide-border/60">
              <div className="max-h-[380px] overflow-y-auto divide-y divide-border/40">
                
                {/* 1. Stalls / Vendors Category */}
                {vendorResults.length > 0 && (
                  <div>
                    <div className="px-4 py-1.5 bg-secondary/40 text-xs font-semibold tracking-wider text-muted-foreground uppercase flex items-center gap-1.5">
                      <Store className="w-3 h-3 text-primary" /> Food Stalls ({vendorResults.length})
                    </div>
                    {vendorResults.map((item) => {
                      const overallIndex = results.findIndex((r) => r.id === item.id);
                      const isHighlighted = highlightedIndex === overallIndex;
                      const isItemPending = isPending && pendingId === item.id;

                      return (
                        <button
                          key={item.id}
                          role="option"
                          aria-selected={isHighlighted}
                          type="button"
                          onClick={() => handleSelect(item)}
                          disabled={isPending}
                          className={`w-full text-left px-4 py-2.5 transition-colors flex items-center justify-between gap-3 group ${
                            isHighlighted ? 'bg-accent text-primary' : 'hover:bg-accent/60'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0 text-primary">
                              <Store className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                                {item.name}
                              </div>
                              <div className="text-xs text-muted-foreground truncate">
                                {item.cuisine} {item.location ? `· ${item.location}` : ''}
                              </div>
                            </div>
                          </div>
                          {isItemPending ? (
                            <Loader2 className="w-4 h-4 text-primary animate-spin shrink-0" />
                          ) : (
                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 2. Menu Items & Dishes Category */}
                {dishResults.length > 0 && (
                  <div>
                    <div className="px-4 py-1.5 bg-secondary/40 text-xs font-semibold tracking-wider text-muted-foreground uppercase flex items-center gap-1.5">
                      <Utensils className="w-3 h-3 text-primary" /> Menu Items ({dishResults.length})
                    </div>
                    {dishResults.map((item) => {
                      const overallIndex = results.findIndex((r) => r.id === item.id);
                      const isHighlighted = highlightedIndex === overallIndex;
                      const isItemPending = isPending && pendingId === item.id;

                      return (
                        <button
                          key={item.id}
                          role="option"
                          aria-selected={isHighlighted}
                          type="button"
                          onClick={() => handleSelect(item)}
                          disabled={isPending}
                          className={`w-full text-left px-4 py-2.5 transition-colors flex items-center justify-between gap-3 group ${
                            isHighlighted ? 'bg-accent text-primary' : 'hover:bg-accent/60'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                              <VegIndicator value={item.isVeg} />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                                {item.name}
                              </div>
                              <div className="text-xs text-muted-foreground truncate">
                                at <span className="text-foreground/90 font-medium">{item.vendorName}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            {item.price !== undefined && (
                              <span className="text-sm font-semibold text-foreground tabular-nums">
                                ₹{item.price}
                              </span>
                            )}
                            {isItemPending ? (
                              <Loader2 className="w-4 h-4 text-primary animate-spin" />
                            ) : (
                              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

              </div>

              {/* View all results footer */}
              <button
                type="button"
                onClick={handleViewAll}
                disabled={isPending}
                className="w-full text-left px-4 py-3 bg-secondary/30 hover:bg-secondary/70 text-xs font-semibold text-primary flex items-center justify-between transition-colors"
              >
                <span>View all vendor results for &ldquo;{query.trim()}&rdquo;</span>
                {isPending && pendingId === 'view-all' ? (
                  <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          ) : (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              No matching food stalls or dishes found for &ldquo;{query.trim()}&rdquo;.
              <div className="mt-2 text-xs">
                Try searching for general items like <span className="text-primary cursor-pointer hover:underline" onClick={() => setQuery('Biryani')}>Biryani</span>, <span className="text-primary cursor-pointer hover:underline" onClick={() => setQuery('Coffee')}>Coffee</span>, or <span className="text-primary cursor-pointer hover:underline" onClick={() => setQuery('Dosa')}>Dosa</span>.
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
