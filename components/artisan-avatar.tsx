import { SafeImage } from "./safe-image";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ArtisanAvatar({
  name,
  photo,
  className = "size-20",
}: {
  name: string;
  photo: string;
  className?: string;
}) {
  return (
    <div className={`${className} shrink-0 overflow-hidden rounded-2xl bg-ink-100`}>
      <SafeImage
        src={photo}
        alt={`Portrait of ${name}`}
        className="size-full object-cover"
        fallback={
          <div className="grid size-full place-items-center bg-brand-100 font-display text-lg font-bold text-brand-800">
            {initials(name)}
          </div>
        }
      />
    </div>
  );
}
