import { Hero } from "@/components/hero";
import { ArtisanDirectory } from "@/components/artisan-directory";
import { seedArtisans } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="container-app py-8">
        <ArtisanDirectory artisans={seedArtisans} />
      </div>
    </>
  );
}
