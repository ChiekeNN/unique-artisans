import {
  Hammer, Scissors, Car, Zap, Snowflake, Sparkles, Brush, Wrench,
  LayoutGrid, Laptop, Smartphone, Flame, BatteryCharging, BrickWall, Footprints,
  type LucideIcon,
} from "lucide-react";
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
  "Floor Tiler": LayoutGrid,
  "Computer Repair": Laptop,
  "Phone Repair": Smartphone,
  Welder: Flame,
  "Generator Technician": BatteryCharging,
  Mason: BrickWall,
  "Shoe Repair": Footprints,
};

export function TradeBadge({ trade }: { trade: TradeCategory }) {
  const Icon = TRADE_ICON[trade];
  return (
    <span className="tag bg-azure-300 text-navy-900">
      <Icon className="size-3.5" aria-hidden />
      {trade}
    </span>
  );
}

/** Navy for verified staff, green for verified students — both drawn from the crest. */
export function VerifiedBadge({ role }: { role: ArtisanRole }) {
  const isStaff = role === "Staff";
  return (
    <span
      className={
        "tag border " +
        (isStaff ? "border-azure-400 bg-azure-100 text-navy-800" : "border-brand-200 bg-brand-50 text-brand-800")
      }
    >
      <span aria-hidden className={"size-1.5 " + (isStaff ? "bg-azure-600" : "bg-brand-600")} />
      {isStaff ? "Verified Uniport Staff" : "Verified Uniport Student"}
    </span>
  );
}
