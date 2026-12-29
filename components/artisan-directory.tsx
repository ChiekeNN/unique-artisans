"use client";

import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import type { Artisan, ArtisanRole, TradeCategory } from "@/lib/types";
import { CAMPUS_ZONES, TRADE_CATEGORIES } from "@/lib/constants";
import { ArtisanCard } from "./artisan-card";

type TypeFilter = "All" | ArtisanRole;

export function ArtisanDirectory({ artisans }: { artisans: Artisan[] }) {
  const [trade, setTrade] = useState<"All" | TradeCategory>("All");
  const [type, setType] = useState<TypeFilter>("All");
  const [zone, setZone] = useState<"All" | string>("All");
  const [availableToday, setAvailableToday] = useState(false);

  const visible = useMemo(
    () =>
      artisans.filter(
        (a) =>
          a.status === "active" &&
          (trade === "All" || a.trade === trade) &&
          (type === "All" || a.role === type) &&
          (zone === "All" || a.zone === zone) &&
          (!availableToday || a.availableToday),
      ),
    [artisans, trade, type, zone, availableToday],
  );

  const activeFilters = [trade !== "All", type !== "All", zone !== "All", availableToday].filter(Boolean).length;

  function reset() {
    setTrade("All");
    setType("All");
    setZone("All");
    setAvailableToday(false);
  }

  return (
    <section id="directory" aria-labelledby="directory-heading" className="scroll-mt-20">
      <div className="sticky top-16 z-20 -mx-4 border-b border-ink-100 bg-white/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="container-app !px-0 grid gap-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
          <div className="grid grid-cols-2 gap-3 lg:contents">
            <div>
              <label htmlFor="f-trade" className="label !mb-1 text-xs uppercase tracking-wide text-ink-500">Trade</label>
              <select id="f-trade" className="input !py-2.5" value={trade} onChange={(e) => setTrade(e.target.value as "All" | TradeCategory)}>
                <option value="All">All trades</option>
                {TRADE_CATEGORIES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-type" className="label !mb-1 text-xs uppercase tracking-wide text-ink-500">Artisan type</label>
              <select id="f-type" className="input !py-2.5" value={type} onChange={(e) => setType(e.target.value as TypeFilter)}>
                <option value="All">All artisans</option>
                <option value="Staff">Verified Staff</option>
                <option value="Student">Verified Student</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:contents">
            <div>
              <label htmlFor="f-zone" className="label !mb-1 text-xs uppercase tracking-wide text-ink-500">Campus location</label>
              <select id="f-zone" className="input !py-2.5" value={zone} onChange={(e) => setZone(e.target.value)}>
                <option value="All">All locations</option>
                {CAMPUS_ZONES.map((z) => (
                  <option key={z} value={z}>{z}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex h-[46px] w-full cursor-pointer items-center justify-between gap-3 rounded-sm border border-ink-200 bg-white px-4 text-sm font-semibold text-ink-800 shadow-sm">
                Available today
                <span className="relative inline-flex">
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={availableToday}
                    onChange={(e) => setAvailableToday(e.target.checked)}
                  />
                  <span className="h-6 w-11 rounded-sm bg-ink-200 transition peer-checked:bg-brand-600 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-300" />
                  <span className="absolute left-0.5 top-0.5 size-5 rounded-sm bg-white shadow transition peer-checked:translate-x-5" />
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="container-app !px-0 mt-6 flex items-center justify-between">
        <h2 id="directory-heading" className="font-display text-2xl font-semibold text-navy-800">
          {visible.length} artisan{visible.length === 1 ? "" : "s"} found
        </h2>
        {activeFilters > 0 && (
          <button type="button" onClick={reset} className="btn-ghost !px-2 text-brand-700">
            Clear filters ({activeFilters})
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <ul className="container-app !px-0 mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((a) => (
            <li key={a.id}>
              <ArtisanCard artisan={a} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="container-app !px-0 mt-10">
          <div className="card flex flex-col items-center gap-3 px-6 py-12 text-center">
            <SearchX className="size-10 text-ink-300" aria-hidden />
            <p className="font-display text-xl font-semibold text-navy-800">No artisans match these filters</p>
            <p className="max-w-sm text-sm text-ink-500">Try a different trade or campus location, or clear the filters.</p>
            <button type="button" onClick={reset} className="btn-secondary mt-2">Clear filters</button>
          </div>
        </div>
      )}
    </section>
  );
}
