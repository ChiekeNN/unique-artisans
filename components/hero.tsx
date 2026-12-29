import { ShieldCheck, MessageCircle, Users } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-100 bg-gradient-to-b from-brand-50/70 to-white">
      <div className="container-app py-10 sm:py-14">
        <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-800 shadow-sm ring-1 ring-brand-100">
          <ShieldCheck className="size-3.5" aria-hidden /> Uniport community only
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-ink-950 sm:text-5xl">
          Verified Uniport Staff &amp; Student Artisans — <span className="text-brand-700">Book Directly via WhatsApp</span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
          Find a plumber, tailor, electrician or mechanic from your own campus community. Every
          artisan is checked against their Uniport staff or matric record before listing.
        </p>
        <ul className="mt-6 grid gap-3 text-sm text-ink-700 sm:grid-cols-3">
          <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-brand-600" aria-hidden /> ID-verified before listing</li>
          <li className="flex items-center gap-2"><MessageCircle className="size-4 text-brand-600" aria-hidden /> Chat on WhatsApp, no app to install</li>
          <li className="flex items-center gap-2"><Users className="size-4 text-brand-600" aria-hidden /> Staff and students, side by side</li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#directory" className="btn-primary">Browse artisans</a>
          <a href="/join" className="btn-secondary">Offer your skills</a>
        </div>
      </div>
    </section>
  );
}
