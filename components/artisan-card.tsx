import Link from "next/link";
import { MapPin, Wallet } from "lucide-react";
import type { Artisan } from "@/lib/types";
import { formatNaira } from "@/lib/format";
import { ArtisanAvatar } from "./artisan-avatar";
import { Availability } from "./availability";
import { Rating } from "./rating";
import { TradeBadge, VerifiedBadge } from "./artisan-badges";
import { WhatsAppBookingButton } from "./whatsapp-booking-button";

export function ArtisanCard({ artisan }: { artisan: Artisan }) {
  return (
    <article className="card group flex flex-col gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-4">
        <ArtisanAvatar name={artisan.name} photo={artisan.photo} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <TradeBadge trade={artisan.trade} />
          </div>
          <h3 className="mt-2 truncate font-display text-lg font-bold text-ink-900">
            <Link href={`/artisans/${artisan.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
              {artisan.name}
            </Link>
          </h3>
          <div className="mt-1">
            <VerifiedBadge role={artisan.role} />
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-1.5 text-ink-600">
          <MapPin className="size-4 shrink-0 text-ink-400" aria-hidden />
          <span className="truncate">{artisan.zone}</span>
        </div>
        <div className="flex items-center gap-1.5 text-ink-600">
          <Wallet className="size-4 shrink-0 text-ink-400" aria-hidden />
          <span className="truncate">
            From <strong className="font-semibold text-ink-900">{formatNaira(artisan.startingFee)}</strong>
          </span>
        </div>
      </dl>

      <div className="flex items-center justify-between border-t border-ink-100 pt-4">
        <Rating value={artisan.rating} count={artisan.reviewsCount} />
        <Availability availableToday={artisan.availableToday} />
      </div>

      <div className="relative z-10">
        <WhatsAppBookingButton
          artisanId={artisan.id}
          artisanName={artisan.name}
          whatsappNumber={artisan.whatsappNumber}
          className="w-full"
        />
      </div>
    </article>
  );
}
