import { ImageOff } from "lucide-react";
import { SafeImage } from "./safe-image";

export function PortfolioGallery({ images, name }: { images: string[]; name: string }) {
  if (images.length === 0) {
    return <p className="text-sm text-ink-500">No portfolio photos yet.</p>;
  }
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {images.map((src, i) => (
        <li key={src} className={i === 0 ? "col-span-2 sm:col-span-1 sm:row-span-2" : ""}>
          <div className="aspect-[4/3] h-full overflow-hidden rounded-sm bg-ink-100">
            <SafeImage
              src={src}
              alt={`${name} portfolio photo ${i + 1}`}
              className="size-full object-cover transition duration-300 hover:scale-[1.03]"
              fallback={
                <div className="grid size-full place-items-center gap-1 text-ink-400">
                  <ImageOff className="size-6" aria-hidden />
                  <span className="text-xs">Photo coming soon</span>
                </div>
              }
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
