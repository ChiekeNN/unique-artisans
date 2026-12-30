"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle, ShieldCheck, UserX, XCircle } from "lucide-react";
import { seedApplications, seedArtisans } from "@/lib/data";
import { getStoredBookingLogs } from "@/lib/booking";
import { formatDate, formatNaira } from "@/lib/format";
import type { Application, Artisan, ArtisanStatus } from "@/lib/types";
import { TradeBadge, VerifiedBadge } from "./artisan-badges";

export function AdminDashboard() {
  const [applications, setApplications] = useState<Application[]>(seedApplications);
  const [artisans, setArtisans] = useState<Artisan[]>(seedArtisans);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    setClicks(getStoredBookingLogs().length);
  }, []);

  const pending = applications.filter((a) => a.status === "pending");
  const approvedCount = artisans.length;

  function decide(app: Application, decision: "approved" | "rejected") {
    setApplications((list) => list.map((a) => (a.id === app.id ? { ...a, status: decision } : a)));
    if (decision === "approved") {
      // Mock: promote the application into an artisan record. Supabase: update
      // `applications` and insert into `artisans` in a single RPC/transaction.
      const newArtisan: Artisan = {
        id: app.id.replace(/^app-/, ""),
        name: app.name,
        trade: app.trade,
        role: app.role,
        verified: true,
        whatsappNumber: app.whatsappNumber,
        zone: app.zone,
        startingFee: app.startingFee,
        priceRange: { min: app.startingFee, max: app.startingFee },
        rating: 0,
        reviewsCount: 0,
        availableToday: false,
        status: "active",
        photo: "",
        bio: app.bio,
        workingHours: "To be confirmed",
        portfolio: [],
        about: [app.bio],
        projects: [],
        reviews: [],
        joinedAt: new Date().toISOString().slice(0, 10),
      };
      setArtisans((list) => [newArtisan, ...list]);
    }
  }

  function toggleStatus(id: string) {
    setArtisans((list) =>
      list.map((a) => {
        if (a.id !== id) return a;
        const next: ArtisanStatus = a.status === "active" ? "suspended" : "active";
        return { ...a, status: next };
      }),
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">Admin</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink-950">Artisan dashboard</h1>
        <p className="mt-1 text-sm text-ink-500">Mock data. Changes reset on reload until Supabase is connected.</p>
      </header>

      {/* Summary */}
      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-3">
        <SummaryCard icon={<ShieldCheck className="size-5" />} label="Approved artisans" value={approvedCount} />
        <SummaryCard icon={<MessageCircle className="size-5" />} label="WhatsApp booking clicks" value={clicks} />
        <SummaryCard icon={<UserX className="size-5" />} label="Pending applications" value={pending.length} />
      </section>

      {/* Applications */}
      <section aria-labelledby="apps" className="space-y-3">
        <h2 id="apps" className="font-display text-2xl font-semibold text-navy-800">Pending applications</h2>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-ink-100 bg-ink-50 text-xs uppercase tracking-wide text-ink-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Applicant</th>
                <th className="px-4 py-3 font-semibold">Trade</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Zone · Fee</th>
                <th className="px-4 py-3 font-semibold">Submitted</th>
                <th className="px-4 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {pending.map((app) => (
                <tr key={app.id} className="align-middle">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink-900">{app.name}</p>
                    <p className="text-xs text-ink-500">{app.whatsappNumber} · ID: {app.idCardFileName}</p>
                  </td>
                  <td className="px-4 py-3"><TradeBadge trade={app.trade} /></td>
                  <td className="px-4 py-3">{app.role}</td>
                  <td className="px-4 py-3">{app.zone} · {formatNaira(app.startingFee)}</td>
                  <td className="px-4 py-3 text-ink-600">{formatDate(app.submittedAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => decide(app, "approved")} className="btn-primary !px-3 !py-2 text-xs">
                        <CheckCircle2 className="size-4" aria-hidden /> Approve
                      </button>
                      <button type="button" onClick={() => decide(app, "rejected")} className="btn-secondary !px-3 !py-2 text-xs text-red-700">
                        <XCircle className="size-4" aria-hidden /> Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {pending.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-ink-500">No pending applications.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Artisans + status toggle */}
      <section aria-labelledby="roster" className="space-y-3">
        <h2 id="roster" className="font-display text-2xl font-semibold text-navy-800">Artisan roster</h2>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-ink-100 bg-ink-50 text-xs uppercase tracking-wide text-ink-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Artisan</th>
                <th className="px-4 py-3 font-semibold">Verification</th>
                <th className="px-4 py-3 font-semibold">Zone</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold">Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {artisans.map((a) => (
                <tr key={a.id}>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink-900">{a.name}</p>
                    <p className="text-xs text-ink-500">{a.trade}</p>
                  </td>
                  <td className="px-4 py-3"><VerifiedBadge role={a.role} /></td>
                  <td className="px-4 py-3 text-ink-600">{a.zone}</td>
                  <td className="px-4 py-3">
                    <span className={"rounded-sm px-2.5 py-1 text-xs font-semibold " + (a.status === "active" ? "bg-azure-100 text-navy-800" : "bg-red-50 text-red-700")}>
                      {a.status === "active" ? "Active" : "Suspended"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={a.status === "active"}
                      aria-label={`${a.name} is ${a.status}. Toggle status`}
                      onClick={() => toggleStatus(a.id)}
                      className="btn-secondary !px-3 !py-2 text-xs"
                    >
                      {a.status === "active" ? "Suspend" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SummaryCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className="grid size-11 place-items-center rounded-sm bg-azure-100 text-navy-700">{icon}</span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{label}</p>
        <p className="font-display text-2xl font-bold text-ink-950">{value}</p>
      </div>
    </div>
  );
}
