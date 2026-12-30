// Core domain types for Unique Artisans.
// Shaped to map cleanly onto a future Supabase PostgreSQL schema.

export type TradeCategory =
  | "Plumber"
  | "Carpenter"
  | "Electrician"
  | "AC Technician"
  | "Painter"
  | "Welder"
  | "Generator Technician"
  | "Mason"
  | "Floor Tiler"
  | "Plasterer"
  | "Concrete Worker"
  | "Steel Bender"
  | "Scaffolder"
  | "Roofer"
  | "POP Ceiling Installer"
  | "Glass & Aluminium Fitter"
  | "Terrazzo & Marble Fixer"
  | "Wallpaper & Decor Finisher"
  | "Interior Fitter"
  | "Solar & Inverter Installer"
  | "Borehole & Pump Installer"
  | "Septic Tank Builder"
  | "CCTV & Security Installer"
  | "Fumigation & Pest Control"
  | "Cleaner"
  | "Gardener & Landscaper"
  | "Locksmith"
  | "Interlocking Paver"
  | "Drain Unblocker"
  | "Tree Surgeon"
  | "General Maintenance Technician"
  | "Fire Safety Technician";

export type ArtisanRole = "Staff" | "Student";

export type ArtisanStatus = "active" | "suspended";

export type ApplicationStatus = "pending" | "approved" | "rejected";

export interface Review {
  id: string;
  author: string;
  rating: number; // 1–5
  /** Short job label, e.g. "Office floor tiling". */
  job?: string;
  comment: string;
  date: string; // ISO date
}

export interface PortfolioProject {
  title: string;
  place: string;
  year: string;
  detail: string;
}

export interface Artisan {
  id: string;
  name: string;
  trade: TradeCategory;
  role: ArtisanRole;
  verified: boolean;
  /** Digits only, local or international (e.g. "08031234567"). */
  whatsappNumber: string;
  /** Campus location / zone. */
  zone: string;
  /** Starting call-out fee in NGN. */
  startingFee: number;
  /** Inspection / base price range in NGN. */
  priceRange: { min: number; max: number };
  /** Average rating 0–5. */
  rating: number;
  reviewsCount: number;
  availableToday: boolean;
  status: ArtisanStatus;
  /** Path to portrait photo, or empty for initials fallback. */
  photo: string;
  bio: string;
  workingHours: string;
  /** Portfolio photo paths (optional; projects without a photo show a placeholder). */
  portfolio: string[];
  /** "About me" paragraphs. */
  about: string[];
  /** Portfolio projects with place, year and detail. */
  projects: PortfolioProject[];
  reviews: Review[];
  joinedAt: string; // ISO date
}

export interface Application {
  id: string;
  name: string;
  trade: TradeCategory;
  role: ArtisanRole;
  whatsappNumber: string;
  zone: string;
  startingFee: number;
  bio: string;
  /** Private — admin verification only. Stored filename only in mock. */
  idCardFileName?: string;
  status: ApplicationStatus;
  submittedAt: string; // ISO date
}

export interface BookingLog {
  id: string;
  artisanId: string;
  artisanName: string;
  jobDescription: string;
  location: string;
  whatsappUrl: string;
  createdAt: string;
}
