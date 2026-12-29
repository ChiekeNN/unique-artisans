import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur-sm">
      <div className="crest-stripe h-1.5" aria-hidden />
      <div className="border-b border-rule">
        <div className="container-app flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Unique Artisans home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/uniport-logo.png" alt="" width={40} height={40} className="size-10 shrink-0 object-contain" />
            <span className="min-w-0 leading-none">
              <span className="block font-display text-xl font-semibold tracking-tight text-navy-700">Unique Artisans</span>
              <span className="mt-1 block truncate text-[10px] font-bold uppercase tracking-[0.2em] text-ink-500">University of Port Harcourt</span>
            </span>
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary">
            <Link href="/" className="btn-ghost hidden sm:inline-flex">Directory</Link>
            <Link href="/join" className="btn-ghost">Join</Link>
            <Link href="/admin" className="btn-secondary !px-4 !py-2">Admin</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
