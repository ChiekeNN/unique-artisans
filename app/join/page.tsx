import type { Metadata } from "next";
import { JoinForm } from "@/components/join-form";

export const metadata: Metadata = { title: "Join as an artisan" };

export default function JoinPage() {
  return (
    <div className="container-app py-10 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Artisan onboarding</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
          List your skills to the Uniport community
        </h1>
        <p className="mt-3 text-ink-600">
          Open to current Uniport staff and students. Applications are checked by the admin team
          before your profile goes live. Your ID is kept private and used for verification only.
        </p>
        <div className="card mt-8 p-6 sm:p-8">
          <JoinForm />
        </div>
      </div>
    </div>
  );
}
