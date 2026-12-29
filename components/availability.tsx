export function Availability({ availableToday }: { availableToday: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-600">
      <span
        aria-hidden
        className={
          "size-2 rounded-full " + (availableToday ? "bg-brand-500 shadow-[0_0_0_3px_rgba(18,183,106,0.18)]" : "bg-ink-300")
        }
      />
      {availableToday ? "Available today" : "Booked today"}
    </span>
  );
}
