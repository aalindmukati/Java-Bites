export default function VendorsLoading() {
  return (
    <main className="min-h-screen bg-background pb-24 text-foreground">
      {/* Header Skeleton */}
      <div className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6 sm:pt-12">
        <div className="h-3.5 w-48 animate-pulse rounded-sm bg-muted" />
        <div className="mt-2 h-10 w-64 animate-pulse rounded-sm bg-muted" />
        <div className="mt-3 h-5 w-80 max-w-full animate-pulse rounded-sm bg-muted/70" />
      </div>

      {/* Filter Bar Skeleton */}
      <section className="border-y border-foreground/20 bg-card px-4 py-5 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="h-11 max-w-2xl flex-1 animate-pulse rounded-sm bg-muted" />
            <div className="h-11 w-36 animate-pulse rounded-sm bg-muted/70" />
          </div>
          <div className="flex gap-2 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-9 w-24 shrink-0 animate-pulse rounded-sm bg-muted/70" />
            ))}
          </div>
          <div className="flex flex-wrap gap-4 border-t border-border pt-4">
            <div className="h-8 w-64 animate-pulse rounded-sm bg-muted/70" />
            <div className="h-8 w-44 animate-pulse rounded-sm bg-muted/70" />
          </div>
        </div>
      </section>

      {/* Grid Skeleton */}
      <section className="px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 h-4 w-32 animate-pulse rounded-sm bg-muted/70" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={`grid-${i}`}
                className="flex flex-col overflow-hidden rounded-sm border border-foreground/20 bg-card"
              >
                <div className="aspect-[4/3] w-full animate-pulse bg-muted" />
                <div className="space-y-3 p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-1/2 animate-pulse rounded-sm bg-muted" />
                    <div className="h-4 w-12 animate-pulse rounded-sm bg-muted/70" />
                  </div>
                  <div className="h-3.5 w-2/3 animate-pulse rounded-sm bg-muted/60" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
