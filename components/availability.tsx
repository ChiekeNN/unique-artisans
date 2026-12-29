export function Availability({ availableToday }: { availableToday: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-700">
      <span aria-hidden className={"size-2 " + (availableToday ? "bg-brand-500" : "bg-ink-300")} />
      {availableToday ? "Available today" : "Booked today"}
    </span>
  );
}
