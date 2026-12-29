import { ArrowUpRight, Check } from "lucide-react";

export function Hero() {
  const points = [
    "Every artisan is checked against a Uniport staff or matric record before listing.",
    "No app to install. Describe the job, and the conversation happens on WhatsApp.",
    "Staff and students listed side by side, with campus zones and starting fees shown.",
  ];
  return (
    <section className="relative overflow-hidden bg-azure-300 text-navy-900">
      <div className="crest-stripe absolute inset-x-0 top-0 h-1.5" aria-hidden />
      <div className="container-app grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow !text-navy-800">Uniport community directory</p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-navy-900 sm:text-7xl">
            Verified artisans for the Uniport community.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy-800 sm:text-xl">
            Find a trusted staff or student artisan and book directly on WhatsApp.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#directory" className="btn-primary !border-navy-900 !bg-navy-900 !text-azure-300 hover:!bg-navy-800 hover:!border-navy-800">
              Browse artisans
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a href="/join" className="btn-secondary !border-navy-900 !text-navy-900 hover:!bg-azure-200">
              Offer your skills
            </a>
          </div>
        </div>

        <aside className="rounded-xl bg-paper p-6 shadow-[0_1px_0_rgba(12,12,34,0.06),0_12px_32px_-16px_rgba(12,12,34,0.25)] sm:p-8">
          <p className="eyebrow">How it works</p>
          <ol className="mt-5 space-y-5">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-ink-800">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-azure-200 text-navy-800">
                  <Check className="size-3.5" aria-hidden />
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
