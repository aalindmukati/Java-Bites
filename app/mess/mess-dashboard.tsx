'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, Coffee, Utensils, CupSoda, Moon, AlertCircle } from 'lucide-react';
import { VegIndicator } from '@/components/ui/veg-indicator';
import { messMenu } from '@/data/messMenu';

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const SHORT_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function subscribeNoop() {
  return () => {};
}

function getClientDayIndex() {
  return new Date().getDay();
}

function getServerDayIndex() {
  return -1;
}

function getItemDietType(name: string): 'veg' | 'non-veg' | 'both' {
  const lower = name.toLowerCase();

  if (lower.includes('chicken masala') && lower.includes('paneer')) {
    return 'both';
  }

  if (
    lower.includes('chicken') ||
    lower.includes('mutton') ||
    lower.includes('fish') ||
    lower.includes('egg') ||
    lower.includes('omlet') ||
    lower.includes('meat') ||
    lower.includes('non-veg')
  ) {
    return 'non-veg';
  }

  return 'veg';
}

export function MessDashboard() {
  const clientDayIndex = useSyncExternalStore(
    subscribeNoop,
    getClientDayIndex,
    getServerDayIndex
  );
  const mounted = clientDayIndex !== -1;
  const detectedToday = mounted ? WEEKDAYS[clientDayIndex] : 'Monday';
  const [userSelectedDay, setUserSelectedDay] = useState<string | null>(null);
  const selectedDay = userSelectedDay ?? detectedToday;

  const menu = messMenu[selectedDay] || messMenu.Monday;

  const categories = [
    {
      key: 'breakfast',
      title: 'Breakfast',
      subtitle: '7:30 AM – 9:30 AM',
      icon: Coffee,
      items: menu.breakfast,
    },
    {
      key: 'lunch',
      title: 'Lunch',
      subtitle: '12:00 PM – 2:00 PM',
      icon: Utensils,
      items: menu.lunch,
    },
    {
      key: 'snacks',
      title: 'Evening Snacks',
      subtitle: '4:30 PM – 5:30 PM',
      icon: CupSoda,
      items: menu.snacks,
    },
    {
      key: 'dinner',
      title: 'Dinner',
      subtitle: '7:30 PM – 9:30 PM',
      icon: Moon,
      items: menu.dinner,
    },
  ];

  return (
    <main className="min-h-screen bg-background pb-24 text-foreground">
      {/* Header */}
      <section className="border-b border-foreground/20 bg-card px-4 pt-8 pb-8 sm:px-6 sm:pt-10">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="mb-5 inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
                Hostel Dining Schedule
              </span>
              <h1 className="mt-1 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-5xl">
                Today&apos;s Mess Menu
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Weekly hostel dining schedule across Breakfast, Lunch, Evening Snacks, and Dinner.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-sm border border-foreground/25 bg-background px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-wider text-foreground md:self-auto">
              <Calendar className="h-4 w-4 text-primary" />
              <span>
                {mounted && selectedDay === detectedToday
                  ? `Today · ${selectedDay}`
                  : selectedDay}
              </span>
            </div>
          </div>

          {/* Day Selector */}
          <div className="mt-8 border-t border-foreground/15 pt-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Day of week
              </span>
              {mounted && selectedDay !== detectedToday && (
                <button
                  type="button"
                  onClick={() => setUserSelectedDay(detectedToday)}
                  className="font-mono text-xs font-medium uppercase tracking-wider text-primary hover:underline"
                >
                  Jump to today ({detectedToday})
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {WEEKDAYS.map((day, idx) => {
                const isSelected = selectedDay === day;
                const isToday = mounted && day === detectedToday;

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setUserSelectedDay(day)}
                    className={`flex min-h-[40px] shrink-0 items-center gap-2 rounded-sm px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                      isSelected
                        ? 'bg-foreground font-semibold text-background'
                        : 'border border-foreground/20 bg-background text-muted-foreground hover:border-foreground hover:text-foreground'
                    }`}
                  >
                    <span>{SHORT_WEEKDAYS[idx]}</span>
                    {isToday && (
                      <span className="rounded-sm bg-acid px-1.5 py-0.5 text-[10px] font-bold text-acid-foreground">
                        Today
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Meals Grid */}
      <section className="mx-auto mt-8 max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map((cat) => {
            const IconComponent = cat.icon;

            return (
              <div
                key={cat.key}
                className="flex flex-col justify-between rounded-sm border border-foreground/20 bg-card p-5 sm:p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-foreground/15 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-foreground/15 bg-background text-primary">
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div>
                        <h2 className="font-display text-lg font-bold uppercase text-foreground">
                          {cat.title}
                        </h2>
                        <p className="font-mono text-[11px] text-muted-foreground">{cat.subtitle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {cat.items.length} items
                    </span>
                  </div>

                  <ul className="divide-y divide-border/70">
                    {cat.items.map((item, idx) => {
                      const diet = getItemDietType(item);

                      return (
                        <li
                          key={idx}
                          className="flex items-center justify-between gap-3 py-2.5 text-sm text-foreground"
                        >
                          <span className="leading-relaxed">{item}</span>
                          <div className="flex shrink-0 items-center gap-1.5">
                            {diet === 'both' ? (
                              <>
                                <VegIndicator value={true} />
                                <VegIndicator value={false} />
                              </>
                            ) : (
                              <VegIndicator value={diet === 'veg'} />
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notices */}
        <div className="mt-10 space-y-4">
          <div className="flex flex-col justify-between gap-3 rounded-sm border border-foreground/20 bg-card p-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-base font-bold uppercase text-foreground">
                Bi-weekly special
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Served on the 2nd &amp; 4th Wednesday of each month: Chicken Biryani &amp; Paneer Biryani for lunch.
              </p>
            </div>
            <span className="shrink-0 self-start rounded-sm bg-acid px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-acid-foreground sm:self-auto">
              2nd &amp; 4th Wed
            </span>
          </div>

          <div className="flex items-start gap-2.5 rounded-sm border border-foreground/20 bg-card p-4 text-xs text-muted-foreground">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="leading-relaxed">
              Special items (Chicken, Egg, Sweets, Fruits, Ice Cream) are limited per student as per mess regulations. Daily vegetable dishes depend on seasonal availability.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
