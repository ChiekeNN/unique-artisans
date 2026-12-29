"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Upload } from "lucide-react";
import { TRADE_CATEGORIES, CAMPUS_ZONES } from "@/lib/constants";
import type { ArtisanRole, TradeCategory } from "@/lib/types";

interface FormState {
  name: string;
  trade: TradeCategory | "";
  role: ArtisanRole | "";
  phone: string;
  zone: string;
  startingFee: string;
  bio: string;
}

const EMPTY: FormState = { name: "", trade: "", role: "", phone: "", zone: "", startingFee: "", bio: "" };
const PHONE_RE = /^(\+?234|0)[789]\d{9}$/;

export function JoinForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState | "file", string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormState) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  function validate(): typeof errors {
    const e: typeof errors = {};
    if (form.name.trim().length < 3) e.name = "Enter your full name.";
    if (!form.trade) e.trade = "Choose your trade.";
    if (!form.role) e.role = "Select Staff or Student.";
    if (!PHONE_RE.test(form.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a valid Nigerian mobile number.";
    if (!form.zone) e.zone = "Choose your campus zone.";
    const fee = Number(form.startingFee);
    if (!Number.isFinite(fee) || fee < 500) e.startingFee = "Enter a starting fee of at least ₦500.";
    if (form.bio.trim().length < 20) e.bio = "Tell customers a little more (20+ characters).";
    if (!file) e.file = "Upload your Staff or Matric ID.";
    return e;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Mock submission. Supabase wiring: insert into `applications` and upload
    // `file` to a PRIVATE storage bucket (admin-only read via RLS).
    console.info("[applications] mock submit", {
      ...form,
      startingFee: Number(form.startingFee),
      idCardFileName: file?.name,
    });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <CheckCircle2 className="size-12 text-brand-600" aria-hidden />
        <h2 className="font-display text-2xl font-bold text-ink-900">Application received</h2>
        <p className="max-w-sm text-ink-600">
          Thanks, {form.name.split(" ")[0]}. The admin team will verify your ID and contact you on WhatsApp
          at {form.phone}.
        </p>
      </div>
    );
  }

  const fieldError = (k: keyof typeof errors) =>
    errors[k] ? <p className="mt-1.5 text-xs font-medium text-red-600">{errors[k]}</p> : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="name" className="label">Full name</label>
        <input id="name" className="input" value={form.name} onChange={set("name")} autoComplete="name" />
        {fieldError("name")}
      </div>

      <div>
        <label htmlFor="trade" className="label">Trade category</label>
        <select id="trade" className="input" value={form.trade} onChange={set("trade")}>
          <option value="">Select a trade</option>
          {TRADE_CATEGORIES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        {fieldError("trade")}
      </div>

      <fieldset>
        <legend className="label">Role</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["Staff", "Student"] as const).map((r) => (
            <label key={r} className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-ink-200 px-3 py-3 text-sm font-semibold text-ink-700 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-800">
              <input
                type="radio"
                name="role"
                value={r}
                checked={form.role === r}
                onChange={set("role")}
                className="sr-only"
              />
              {r}
            </label>
          ))}
        </div>
        {fieldError("role")}
      </fieldset>

      <div>
        <label htmlFor="phone" className="label">Phone / WhatsApp number</label>
        <input id="phone" type="tel" inputMode="tel" className="input" placeholder="080 1234 5678" value={form.phone} onChange={set("phone")} autoComplete="tel" />
        {fieldError("phone")}
      </div>

      <div>
        <label htmlFor="zone" className="label">Campus zone</label>
        <select id="zone" className="input" value={form.zone} onChange={set("zone")}>
          <option value="">Select a zone</option>
          {CAMPUS_ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
        </select>
        {fieldError("zone")}
      </div>

      <div>
        <label htmlFor="fee" className="label">Starting fee (₦)</label>
        <input id="fee" type="number" min={500} step={100} inputMode="numeric" className="input" placeholder="3500" value={form.startingFee} onChange={set("startingFee")} />
        {fieldError("startingFee")}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="bio" className="label">Short bio</label>
        <textarea id="bio" rows={4} className="input resize-none" placeholder="Years of experience, the jobs you do best, and your working days." value={form.bio} onChange={set("bio")} maxLength={500} />
        {fieldError("bio")}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="id-file" className="label">Upload Staff ID or Student/Matric ID (Private — Admin Verification Only)</label>
        <label htmlFor="id-file" className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-ink-200 bg-ink-50 px-4 py-6 text-center transition hover:border-brand-400 hover:bg-brand-50/50">
          <Upload className="size-6 text-ink-400" aria-hidden />
          <span className="text-sm font-semibold text-ink-800">{file ? file.name : "Choose a PDF or image"}</span>
          <span className="text-xs text-ink-500">JPG, PNG or PDF, up to 5 MB. Never shown publicly.</span>
        </label>
        <input
          id="id-file"
          type="file"
          accept="image/*,application/pdf"
          className="sr-only"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        {fieldError("file")}
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full !py-3.5">Submit application</button>
      </div>
    </form>
  );
}
