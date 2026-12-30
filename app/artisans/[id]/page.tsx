import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock, Flag, Star, Wallet } from "lucide-react";
import { getArtisanById, seedArtisans } from "@/lib/data";
import { formatDate, formatNaira } from "@/lib/format";
import { ArtisanAvatar } from "@/components/artisan-avatar";
import { Availability } from "@/components/availability";
import { Rating } from "@/components/rating";
import { TradeBadge, VerifiedBadge } from "@/components/artisan-badges";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { WhatsAppBookingButton } from "@/components/whatsapp-booking-button";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return seedArtisans.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const artisan = getArtisanById(id);
  return { title: artisan ? `${artisan.name} · ${artisan.trade}` : "Artisan not found" };
}

export default async function ArtisanProfilePage({ params }: Props) {
  const { id } = await params;
  const artisan = getArtisanById(id);
  if (!artisan || artisan.status !== "active") notFound();

  const reportHref = `mailto:report@uniqueartisans.ng?subject=${encodeURIComponent(`Report: ${artisan.name} (${artisan.id})`)}`;

  return (
    <div className="container-app py-6 sm:py-10">
      <Link href="/#directory" className="btn-ghost !px-0 text-ink-600">
        <ArrowLeft className="size-4" aria-hidden /> Back to directory
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="space-y-10">
          {/* Header */}
          <header className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
            <ArtisanAvatar name={artisan.name} photo={artisan.photo} className="size-24 sm:size-28" />
            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <TradeBadge trade={artisan.trade} />
                <VerifiedBadge role={artisan.role} />
              </div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-navy-800 sm:text-5xl">{artisan.name}</h1>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-600">
                <Rating value={artisan.rating} count={artisan.reviewsCount} />
                <span>{artisan.zone}</span>
                <Availability availableToday={artisan.availableToday} />
              </div>
            </div>
          </header>

          {/* About + details */}
          <section aria-labelledby="about" className="space-y-4">
            <h2 id="about" className="font-display text-2xl font-semibold text-navy-800">About me</h2>
            <div className="max-w-prose space-y-3 leading-relaxed text-ink-700">
              {artisan.about.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
            <dl className="grid gap-4 sm:grid-cols-3">
              <div className="card p-5">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
                  <Wallet className="size-4" aria-hidden /> Price range
                </dt>
                <dd className="mt-2 font-display text-xl font-semibold text-navy-800">
                  {formatNaira(artisan.priceRange.min)} – {formatNaira(artisan.priceRange.max)}
                </dd>
                <p className="mt-1 text-xs text-ink-500">Inspection / call-out from {formatNaira(artisan.startingFee)}</p>
              </div>
              <div className="card p-5">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
                  <Clock className="size-4" aria-hidden /> Working hours
                </dt>
                <dd className="mt-2 text-sm font-medium text-ink-900">{artisan.workingHours}</dd>
              </div>
              <div className="card p-5">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
                  <Star className="size-4" aria-hidden /> On Unique Artisans
                </dt>
                <dd className="mt-2 text-sm font-medium text-ink-900">
                  Joined {formatDate(artisan.joinedAt)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Portfolio */}
          <section aria-labelledby="portfolio" className="space-y-4">
            <h2 id="portfolio" className="font-display text-2xl font-semibold text-navy-800">Portfolio</h2>
            <PortfolioGallery projects={artisan.projects} images={artisan.portfolio} name={artisan.name} />
          </section>

          {/* Reviews */}
          <section aria-labelledby="reviews" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 id="reviews" className="font-display text-2xl font-semibold text-navy-800">
                Reviews <span className="font-normal text-ink-500">({artisan.reviewsCount})</span>
              </h2>
            </div>
            {artisan.reviews.length > 0 ? (
              <ul className="space-y-3">
                {artisan.reviews.map((r) => (
                  <li key={r.id} className="card p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-ink-900">{r.author}</p>
                        {r.job && <p className="text-xs text-ink-500">{r.job}</p>}
                      </div>
                      <span className="text-xs text-ink-500">{formatDate(r.date)}</span>
                    </div>
                    <div className="mt-1 flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`size-4 ${i < r.rating ? "fill-accent-400 text-accent-500" : "text-ink-200"}`} aria-hidden />
                      ))}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">{r.comment}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-500">No reviews yet.</p>
            )}
          </section>

          <a href={reportHref} className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600 underline-offset-4 hover:text-red-700 hover:underline">
            <Flag className="size-4" aria-hidden /> Report an issue with this artisan
          </a>
        </div>

        {/* Sticky booking panel */}
        <aside className="lg:sticky lg:top-24">
          <div className="card space-y-4 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Starting from</p>
              <p className="font-display text-3xl font-semibold text-navy-800">{formatNaira(artisan.startingFee)}</p>
            </div>
            <WhatsAppBookingButton
              artisanId={artisan.id}
              artisanName={artisan.name}
              whatsappNumber={artisan.whatsappNumber}
              className="w-full !py-3.5"
            />
            <p className="text-center text-xs text-ink-500">
              You&apos;ll describe the job and location first. The message opens in WhatsApp.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
