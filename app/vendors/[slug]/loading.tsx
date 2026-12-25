export default function VendorDetailLoading() {
  return (
    <main className="min-h-screen bg-background pb-24 text-foreground">
      {/* Header Skeleton */}
      <section className="border-b border-foreground/20 bg-card">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="mb-6 h-4 w-24 animate-pulse rounded-sm bg-muted" />
          <div className="grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="flex gap-2.5">
                <div className="h-6 w-20 animate-pulse rounded-sm bg-muted" />
                <div className="h-6 w-16 animate-pulse rounded-sm bg-muted/70" />
              </div>
              <div className="mt-3 h-10 w-72 max-w-full animate-pulse rounded-sm bg-muted" />
              <div className="mt-3 h-5 w-96 max-w-full animate-pulse rounded-sm bg-muted/70" />
              <div className="mt-6 flex gap-6 border-t border-foreground/15 pt-5">
                <div className="h-4 w-28 animate-pulse rounded-sm bg-muted/70" />
                <div className="h-4 w-28 animate-pulse rounded-sm bg-muted/70" />
              </div>
            </div>
            <div className="aspect-[4/3] w-full animate-pulse rounded-sm bg-muted" />
          </div>
        </div>
      </section>

      {/* Menu Controls & Rows Skeleton */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mt-8 space-y-4 rounded-sm border border-foreground/20 bg-card p-4">
          <div className="h-11 w-full animate-pulse rounded-sm bg-muted" />
          <div className="flex gap-4 border-t border-border pt-3">
            <div className="h-8 w-44 animate-pulse rounded-sm bg-muted/70" />
            <div className="h-8 w-52 animate-pulse rounded-sm bg-muted/70" />
          </div>
        </div>

        <div className="mt-8 space-y-8">
          {[1, 2].map((catIndex) => (
            <div key={catIndex} className="space-y-3">
              <div className="h-6 w-36 animate-pulse rounded-sm bg-muted" />
              <div className="divide-y divide-border overflow-hidden rounded-sm border border-foreground/20 bg-card">
                {[1, 2, 3, 4].map((itemIndex) => (
                  <div key={itemIndex} className="flex h-[52px] items-center justify-between px-4">
                    <div className="flex w-1/2 items-center gap-3">
                      <div className="h-4 w-4 shrink-0 animate-pulse rounded-sm bg-muted" />
                      <div className="h-4 w-3/4 animate-pulse rounded-sm bg-muted" />
                    </div>
                    <div className="h-4 w-12 animate-pulse rounded-sm bg-muted" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
