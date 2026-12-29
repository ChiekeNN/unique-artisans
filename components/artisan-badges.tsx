import {
  ArrowUp, BatteryCharging, Blinds, BrickWall, Brush, Bug, Building2, Columns3, DoorOpen, Droplets, FireExtinguisher, Flame, Gem, Grid3x3, Hammer, HardHat, Hexagon, Home, KeyRound, Layers, LayoutGrid, Lock, PaintRoller, Pipette, ShieldCheck, Snowflake, Sprout, Sun, Trash2, TreeDeciduous, Waves, Wrench, Zap,
  type LucideIcon,
} from "lucide-react";
import type { ArtisanRole, TradeCategory } from "@/lib/types";

const TRADE_ICON: Record<TradeCategory, LucideIcon> = {
  "Plumber": Wrench,
  "Carpenter": Hammer,
  "Electrician": Zap,
  "AC Technician": Snowflake,
  "Painter": Brush,
  "Welder": Flame,
  "Generator Technician": BatteryCharging,
  "Mason": BrickWall,
  "Floor Tiler": LayoutGrid,
  "Plasterer": Layers,
  "Concrete Worker": HardHat,
  "Steel Bender": Columns3,
  "Scaffolder": Building2,
  "Roofer": Home,
  "POP Ceiling Installer": Hexagon,
  "Glass & Aluminium Fitter": Blinds,
  "Terrazzo & Marble Fixer": Gem,
  "Wallpaper & Decor Finisher": PaintRoller,
  "Interior Fitter": DoorOpen,
  "Solar & Inverter Installer": Sun,
  "Borehole & Pump Installer": Droplets,
  "Septic Tank Builder": Waves,
  "CCTV & Security Installer": ShieldCheck,
  "Estate Caretaker": KeyRound,
  "Fumigation & Pest Control": Bug,
  "Cleaner": Trash2,
  "Gardener & Landscaper": Sprout,
  "Locksmith": Lock,
  "Interlocking Paver": Grid3x3,
  "Drain Unblocker": Pipette,
  "Tree Surgeon": TreeDeciduous,
  "General Maintenance Technician": Wrench,
  "Fire Safety Technician": FireExtinguisher,
  "Lift & Elevator Technician": ArrowUp,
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
