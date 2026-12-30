import { ImageOff } from "lucide-react";
import type { PortfolioProject } from "@/lib/types";
import { SafeImage } from "./safe-image";

/** Portfolio grid: each project has a place, year and short write-up. Project i uses photo i when present. */
export function PortfolioGallery({
  projects,
  images,
  name,
}: {
  projects: PortfolioProject[];
  images: string[];
  name: string;
}) {
  if (projects.length === 0) {
    return <p className="text-sm text-ink-500">No portfolio projects yet.</p>;
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => {
        const src = images[i];
        return (
          <li key={project.title} className="card overflow-hidden">
            <div className="aspect-[4/3] bg-ink-100">
              {src ? (
                <SafeImage
                  src={src}
                  alt={`${name}: ${project.title}`}
                  className="size-full object-cover"
                  fallback={
                    <div className="grid size-full place-items-center gap-1 text-ink-400">
                      <ImageOff className="size-6" aria-hidden />
                      <span className="text-xs">Photo coming soon</span>
                    </div>
                  }
                />
              ) : (
                <div className="grid size-full place-items-center gap-1 text-ink-400">
                  <ImageOff className="size-6" aria-hidden />
                  <span className="text-xs">Photo coming soon</span>
                </div>
              )}
            </div>
            <div className="space-y-1.5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                {project.place} · {project.year}
              </p>
              <h3 className="font-semibold text-ink-900">{project.title}</h3>
              <p className="text-sm leading-relaxed text-ink-700">{project.detail}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
