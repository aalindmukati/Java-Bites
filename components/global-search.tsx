'use client';

import { useState, useMemo, useRef, useEffect, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import type Fuse from 'fuse.js';
import { Search, Store, ArrowRight, Loader2, X } from 'lucide-react';
import { VegIndicator } from './ui/veg-indicator';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  is_veg?: unknown;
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

  const searchIndex = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [];

    vendors.forEach((vendor) => {
      const slug = vendor.slug || vendor.id;

      items.push({
        id: `vendor-${vendor.id}`,
        type: 'vendor',
        name: vendor.name,
        vendorName: vendor.name,
        vendorSlug: slug,
        cuisine: vendor.cuisine_type,
        location: vendor.location_in_court,
      });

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
            isVeg: Boolean(dish.is_veg),
            cuisine: vendor.cuisine_type,
          });
        });
      }
    });

    return items;
  }, [vendors]);

  const [fuseInstance, setFuseInstance] = useState<Fuse<SearchItem> | null>(null);
  const loadingFuseRef = useRef(false);

  const ensureFuseLoaded = async () => {
    if (fuseInstance || loadingFuseRef.current) return;
    loadingFuseRef.current = true;
    const { default: FuseModule } = await import('fuse.js');
    const instance = new FuseModule(searchIndex, {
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
    setFuseInstance(instance);
    loadingFuseRef.current = false;
  };

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed || trimmed.length < 2) return [];
    if (fuseInstance) {
      return fuseInstance.search(trimmed).slice(0, 8).map((res) => res.item);
    }
    // Instant lightweight fallback while Fuse.js chunk is loading
    return searchIndex
      .filter(
        (item) =>
          item.name.toLowerCase().includes(trimmed) ||
          item.vendorName.toLowerCase().includes(trimmed)
      )
      .slice(0, 8);
  }, [query, fuseInstance, searchIndex]);

  const { vendorResults, dishResults } = useMemo(() => {
    const v: SearchItem[] = [];
    const d: SearchItem[] = [];
    results.forEach((item) => {
      if (item.type === 'vendor') v.push(item);
      else d.push(item);
    });
    return { vendorResults: v, dishResults: d };
  }, [results]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
    <div ref={containerRef} className="relative z-30 w-full">
      {/* Search Input */}
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={isOpen && results.length > 0}
          aria-controls="global-search-results"
          aria-autocomplete="list"
          value={query}
          onChange={(e) => {
            void ensureFuseLoaded();
            setQuery(e.target.value);
            setHighlightedIndex(-1);
            setIsOpen(true);
          }}
          onFocus={() => {
            void ensureFuseLoaded();
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search stalls, dishes, or cuisines..."
          className="h-12 w-full rounded-sm border border-foreground/30 bg-card pl-10 pr-10 text-base text-foreground placeholder:text-muted-foreground outline-none transition-colors duration-150 hover:border-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 sm:text-sm"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setHighlightedIndex(-1);
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            className="absolute right-3 rounded-sm p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Quick Search Chips */}
      <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <span className="mr-1 shrink-0 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Try:
        </span>
        {POPULAR_SEARCH_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              void ensureFuseLoaded();
              setQuery(chip);
              setHighlightedIndex(-1);
              setIsOpen(true);
              inputRef.current?.focus();
            }}
            className="shrink-0 rounded-sm border border-foreground/20 bg-card px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-foreground hover:bg-acid hover:text-acid-foreground"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Results Popover */}
      {isOpen && query.trim().length >= 2 && (
        <div
          id="global-search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-sm border border-foreground/30 bg-popover shadow-lg animate-in fade-in-0 duration-150"
        >
          {results.length > 0 ? (
            <div className="divide-y divide-border">
              <div className="max-h-[360px] overflow-y-auto divide-y divide-border">
                {/* Stalls */}
                {vendorResults.length > 0 && (
                  <div>
                    <div className="bg-secondary px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      Stalls ({vendorResults.length})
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
                          className={`group flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                            isHighlighted ? 'bg-secondary' : 'hover:bg-secondary/60'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-foreground/15 bg-background text-foreground">
                              <Store className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="truncate font-display text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                                {item.name}
                              </div>
                              <div className="truncate font-mono text-[11px] text-muted-foreground">
                                {item.cuisine} {item.location ? `· ${item.location}` : ''}
                              </div>
                            </div>
                          </div>
                          {isItemPending ? (
                            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-primary" />
                          ) : (
                            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Dishes */}
                {dishResults.length > 0 && (
                  <div>
                    <div className="bg-secondary px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      Dishes ({dishResults.length})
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
                          className={`group flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                            isHighlighted ? 'bg-secondary' : 'hover:bg-secondary/60'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-foreground/15 bg-background">
                              <VegIndicator value={item.isVeg} />
                            </div>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                {item.name}
                              </div>
                              <div className="truncate font-mono text-[11px] text-muted-foreground">
                                {item.vendorName}
                              </div>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2.5">
                            {item.price !== undefined && (
                              <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                                ₹{item.price}
                              </span>
                            )}
                            {isItemPending ? (
                              <Loader2 className="h-4 w-4 animate-spin text-primary" />
                            ) : (
                              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleViewAll}
                disabled={isPending}
                className="flex w-full items-center justify-between bg-secondary/50 px-4 py-3 text-left font-mono text-xs font-medium uppercase tracking-wider text-primary transition-colors hover:bg-secondary"
              >
                <span>See all results for &ldquo;{query.trim()}&rdquo;</span>
                {isPending && pendingId === 'view-all' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          ) : (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              No matching stalls or dishes for &ldquo;{query.trim()}&rdquo;.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
