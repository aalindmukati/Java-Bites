'use client';

import React, { useState, useEffect } from 'react';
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
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [detectedToday, setDetectedToday] = useState<string>('Monday');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const todayIndex = new Date().getDay();
    const todayName = WEEKDAYS[todayIndex];
    setSelectedDay(todayName);
    setDetectedToday(todayName);
    setMounted(true);
  }, []);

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
      <section className="border-b border-border bg-card px-5 pt-8 pb-8 sm:px-6 sm:pt-10">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="mb-5 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Home</span>
          </Link>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                Today&apos;s Mess Menu
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Weekly hostel dining schedule across Breakfast, Lunch, Evening Snacks, and Dinner.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground md:self-auto">
              <Calendar className="h-4 w-4 text-primary" />
              <span>
                {mounted && selectedDay === detectedToday
                  ? `Showing today (${selectedDay})`
                  : `Viewing ${selectedDay}`}
              </span>
            </div>
          </div>

          {/* Day Selector */}
          <div className="mt-8 border-t border-border pt-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                Day of week
              </span>
              {mounted && selectedDay !== detectedToday && (
                <button
                  type="button"
                  onClick={() => setSelectedDay(detectedToday)}
                  className="text-xs font-medium text-primary hover:underline"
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
                    onClick={() => setSelectedDay(day)}
                    className={`flex min-h-[40px] shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      isSelected
                        ? 'bg-foreground text-background'
                        : 'border border-border bg-background text-muted-foreground hover:border-foreground/25 hover:text-foreground'
                    }`}
                  >
                    <span>{SHORT_WEEKDAYS[idx]}</span>
                    {isToday && (
                      <span
                        className={`rounded px-1.5 py-0.5 text-xs font-medium ${
                          isSelected
                            ? 'bg-background/20 text-background'
                            : 'bg-primary/10 text-primary'
                        }`}
                      >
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
      <section className="mx-auto mt-8 max-w-5xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map((cat) => {
            const IconComponent = cat.icon;

            return (
              <div
                key={cat.key}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 sm:p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-foreground">
                          {cat.title}
                        </h2>
                        <p className="text-xs text-muted-foreground">{cat.subtitle}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {cat.items.length} items
                    </span>
                  </div>

                  <ul className="divide-y divide-border/60">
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
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Bi-weekly special
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Served on the 2nd &amp; 4th Wednesday of each month: Chicken Biryani &amp; Paneer Biryani for lunch.
              </p>
            </div>
            <span className="shrink-0 self-start rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary sm:self-auto">
              2nd &amp; 4th Wed
            </span>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground">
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
