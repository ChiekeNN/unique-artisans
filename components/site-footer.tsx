import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-ink-100 bg-ink-50">
      <div className="container-app flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/uniport-logo.png" alt="University of Port Harcourt crest" width={40} height={40} className="size-10 object-contain" />
            <p className="font-display text-base font-bold text-ink-900">Unique Artisans</p>
          </div>
          <p className="mt-1 max-w-md text-sm text-ink-500">
            A community directory for University of Port Harcourt staff and students. Artisans
            are reviewed before listing; bookings happen directly on WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-600">
          <Link href="/" className="hover:text-ink-900">Directory</Link>
          <Link href="/join" className="hover:text-ink-900">Join as an artisan</Link>
          <Link href="/admin" className="hover:text-ink-900">Admin</Link>
        </div>
      </div>
      <div className="container-app pb-8 text-xs text-ink-400">
        © {new Date().getFullYear()} Unique Artisans · Port Harcourt, Rivers State, Nigeria
      </div>
    </footer>
  );
}
