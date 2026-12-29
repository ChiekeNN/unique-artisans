import { BadgeCheck, Hammer, Scissors, Car, Zap, Snowflake, Sparkles, Brush, Wrench, type LucideIcon } from "lucide-react";
import type { ArtisanRole, TradeCategory } from "@/lib/types";

const TRADE_ICON: Record<TradeCategory, LucideIcon> = {
  Plumber: Wrench,
  Tailor: Scissors,
  Carpenter: Hammer,
  Mechanic: Car,
  Electrician: Zap,
  "AC Technician": Snowflake,
  Hairstylist: Sparkles,
  Painter: Brush,
};

export function TradeBadge({ trade }: { trade: TradeCategory }) {
  const Icon = TRADE_ICON[trade];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-2.5 py-1 text-xs font-semibold text-white">
      <Icon className="size-3.5" aria-hidden />
      {trade}
    </span>
  );
}

/** Blue for verified staff, green for verified students. */
export function VerifiedBadge({ role }: { role: ArtisanRole }) {
  const isStaff = role === "Staff";
  return (
    <span
      className={
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold " +
        (isStaff ? "bg-sky-50 text-sky-800 ring-1 ring-sky-200" : "bg-brand-50 text-brand-800 ring-1 ring-brand-200")
      }
    >
      <BadgeCheck className="size-3.5" aria-hidden />
      {isStaff ? "Verified Uniport Staff" : "Verified Uniport Student"}
    </span>
  );
}
