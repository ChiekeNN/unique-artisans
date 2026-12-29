import Link from "next/link";
import { BadgeCheck } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="container-app flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="Unique Artisans home">
          <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-white">
            <BadgeCheck className="size-5" aria-hidden />
          </span>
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
