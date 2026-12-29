export function Hero() {
  const points = [
    "Every artisan is checked against a Uniport staff or matric record before listing.",
    "No app to install. Describe the job, and the conversation happens on WhatsApp.",
    "Staff and students listed side by side, with campus zones and starting fees shown.",
  ];
  return (
    <section className="relative overflow-hidden bg-navy-700 text-paper">
      <div className="crest-stripe absolute inset-x-0 top-0 h-1.5" aria-hidden />
      <div className="container-app grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow !text-gold">Uniport community directory</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-paper sm:text-6xl">
            Verified Uniport Staff &amp; Student Artisans
          </h1>
          <p className="mt-5 max-w-xl font-display text-xl italic leading-snug text-navy-100 sm:text-2xl">
            Book directly via WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#directory" className="btn-primary !border-gold !bg-gold !text-navy-900 hover:!bg-gold-soft hover:!border-gold-soft">
              Browse artisans
            </a>
            <a href="/join" className="btn-secondary !border-navy-200 !text-paper hover:!bg-navy-600">
              Offer your skills
            </a>
          </div>
        </div>
        <ol className="space-y-4 border-t border-navy-400 pt-6 text-sm leading-relaxed text-navy-100">
          {points.map((p, i) => (
            <li key={p} className="grid grid-cols-[2.25rem_1fr] gap-3">
              <span className="font-display text-2xl leading-none text-gold">0{i + 1}</span>
              <span>{p}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
