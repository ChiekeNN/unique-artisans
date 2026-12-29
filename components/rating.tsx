import { Star } from "lucide-react";

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink-900">
      <Star className="size-4 fill-accent-400 text-accent-500" aria-hidden />
      {value.toFixed(1)}
      {typeof count === "number" && (
        <span className="font-normal text-ink-500">({count})</span>
      )}
      <span className="sr-only">out of 5</span>
    </span>
  );
}
