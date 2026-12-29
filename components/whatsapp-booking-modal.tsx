"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { MessageCircle, X } from "lucide-react";
import { logBooking } from "@/lib/booking";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface Props {
  artisanId: string;
  artisanName: string;
  whatsappNumber: string;
  onClose: () => void;
}

export function WhatsAppBookingModal({ artisanId, artisanName, whatsappNumber, onClose }: Props) {
  const titleId = useId();
  const [jobDescription, setJobDescription] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const job = jobDescription.trim();
    const loc = location.trim();
    if (job.length < 5 || loc.length < 3) {
      setError("Please describe the job (at least 5 characters) and where you are.");
      return;
    }
    setError(null);
    setSubmitting(true);

    const message = buildWhatsAppMessage({ artisanName, jobDescription: job, location: loc });
    const whatsappUrl = buildWhatsAppUrl(whatsappNumber, message);

    // Open WhatsApp synchronously so mobile browsers don't treat it as a popup.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    try {
      await logBooking({ artisanId, artisanName, jobDescription: job, location: loc, whatsappUrl });
    } finally {
      setSubmitting(false);
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Close booking form"
        className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">WhatsApp booking</p>
            <h2 id={titleId} className="font-display text-xl font-bold text-ink-900">
              Book {artisanName}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="btn-ghost !p-2" aria-label="Close">
            <X className="size-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="job" className="label">What do you need fixed or made?</label>
            <textarea
              id="job"
              rows={3}
              className="input resize-none"
              placeholder="e.g. Leaking kitchen tap and blocked sink"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              maxLength={300}
              required
            />
          </div>
          <div>
            <label htmlFor="location" className="label">Your campus or hostel location</label>
            <input
              id="location"
              className="input"
              placeholder="e.g. Nelson Mandela Hall, Room 214"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              maxLength={120}
              required
            />
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full !bg-[#25D366] hover:!bg-[#1ebe5b] !text-ink-950">
            <MessageCircle className="size-4" aria-hidden />
            {submitting ? "Opening WhatsApp…" : "Continue to WhatsApp"}
          </button>
          <p className="text-center text-xs text-ink-500">
            Your message is sent from your own WhatsApp. Agree on price directly with the artisan.
          </p>
        </form>
      </div>
    </div>
  );
}
