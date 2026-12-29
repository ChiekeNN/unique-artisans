import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-azure-300 text-navy-900">
      <div className="crest-stripe h-1.5" aria-hidden />
      <div className="container-app grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr]">
        <div className="flex items-start gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/uniport-logo.png" alt="University of Port Harcourt crest" width={56} height={56} className="size-14 shrink-0 object-contain" />
          <div>
            <p className="font-display text-2xl font-semibold text-navy-900">Unique Artisans</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-800">
              A community directory for University of Port Harcourt staff and students. Artisans are
              reviewed before listing; bookings happen directly on WhatsApp.
            </p>
          </div>
        </div>
        <nav className="flex flex-col gap-2 text-sm font-semibold sm:items-end" aria-label="Footer">
          <Link href="/" className="hover:text-azure-700">Directory</Link>
          <Link href="/join" className="hover:text-azure-700">Join as an artisan</Link>
          <Link href="/admin" className="hover:text-azure-700">Admin</Link>
        </nav>
      </div>
      <div className="border-t border-navy-900/20">
        <div className="container-app py-5 text-xs text-navy-800">
          © {new Date().getFullYear()} Unique Artisans · For enlightenment and self-reliance · Port Harcourt, Rivers State, Nigeria
        </div>
      </div>
    </footer>
  );
}
