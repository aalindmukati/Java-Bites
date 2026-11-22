'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, Coffee, Utensils, CupSoda, Moon, Sparkles, AlertCircle } from 'lucide-react';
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
      
      {/* 1. Header Banner */}
      <section className="border-b border-border bg-card/40 px-5 pt-8 pb-10 sm:px-6 sm:pt-12">
        <div className="mx-auto max-w-5xl">
          
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                <Calendar className="w-3.5 h-3.5" />
                <span>SRM Hostel Dining Schedule</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                Today&apos;s Mess Menu
              </h1>
              <p className="mt-2 text-sm text-muted-foreground max-w-xl leading-relaxed">
                Official weekly breakfast, lunch, snacks, and dinner schedule for SRMIST hostellers. Check what&apos;s cooking before heading to the mess hall.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-3 text-xs text-muted-foreground shrink-0 self-start md:self-auto">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-primary" /> Active Schedule:
              </span>
              <p className="mt-0.5">
                {mounted && selectedDay === detectedToday
                  ? `Showing Today (${selectedDay})`
                  : `Viewing ${selectedDay}`}
              </p>
            </div>
          </div>

          {/* 2. Interactive Day Selector Pill Strip */}
          <div className="mt-8 pt-6 border-t border-border/60">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Select Day of Week
              </span>
              {mounted && selectedDay !== detectedToday && (
                <button
                  type="button"
                  onClick={() => setSelectedDay(detectedToday)}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Jump back to Today ({detectedToday})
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
                    className={`shrink-0 flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                      isSelected
                        ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/20 scale-[1.02]'
                        : 'border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                    }`}
                  >
                    <span>{SHORT_WEEKDAYS[idx]}</span>
                    {isToday && (
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                          isSelected
                            ? 'bg-primary-foreground/20 text-primary-foreground'
                            : 'bg-primary/15 text-primary'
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

      {/* 3. Meals Grid: Breakfast, Lunch, Snacks, Dinner */}
      <section className="mx-auto max-w-5xl px-5 sm:px-6 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => {
            const IconComponent = cat.icon;

            return (
              <div
                key={cat.key}
                className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between border-b border-border/70 pb-3.5 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-foreground">
                          {cat.title}
                        </h2>
                        <p className="text-xs text-muted-foreground">{cat.subtitle}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">
                      {cat.items.length} items
                    </span>
                  </div>

                  {/* Menu Items List */}
                  <ul className="space-y-2">
                    {cat.items.map((item, idx) => {
                      const diet = getItemDietType(item);

                      return (
                        <li
                          key={idx}
                          className="flex items-center justify-between gap-3 text-xs sm:text-sm text-foreground py-2 px-3 rounded-lg transition-colors hover:bg-secondary/40"
                        >
                          <span className="font-medium leading-relaxed">
                            {item}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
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

        {/* 4. Special Bi-Weekly Schedule & Limited Items Notices */}
        <div className="mt-10 space-y-4">
          
          {/* Bi-Weekly Biryani Callout */}
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-500 font-bold text-base">
                🍗
              </div>
              <div>
                <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                  Bi-Weekly Special Feast
                </h3>
                <p className="text-xs text-amber-900/80 dark:text-amber-200/80 mt-0.5">
                  Monthly twice (2nd & 4th Wednesday): Chicken Biryani & Paneer Biryani served for lunch.
                </p>
              </div>
            </div>
            <span className="shrink-0 self-start sm:self-auto rounded-full bg-amber-500/20 border border-amber-500/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              Hostel Special
            </span>
          </div>

          {/* Important Limited Notice */}
          <div className="rounded-2xl border border-border bg-card p-4 text-xs text-muted-foreground flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Special items (Chicken, Egg, Sweets, Fruits, Ice Cream) are limited per student as per mess regulations. Daily vegetable dishes depend on fresh market seasonal availability.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
