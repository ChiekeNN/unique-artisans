import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="container-app flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="Unique Artisans home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/uniport-logo.png" alt="" width={36} height={36} className="size-9 object-contain" />
          <span className="font-display text-lg font-bold tracking-tight text-ink-900">
            Unique<span className="text-brand-600">Artisans</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary">
          <Link href="/" className="btn-ghost hidden sm:inline-flex">
            Find artisans
          </Link>
          <Link href="/join" className="btn-ghost">
            Become an artisan
          </Link>
          <Link href="/admin" className="btn-secondary !px-4 !py-2">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
