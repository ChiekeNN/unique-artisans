import { supabase } from "./supabase";
import type { BookingLog } from "./types";

const STORAGE_KEY = "ua_booking_logs";
const MAX_LOCAL_LOGS = 500;

/**
 * Read booking logs kept in the browser. Used by the admin dashboard to show
 * WhatsApp click counts while the app runs on mock data.
 */
export function getStoredBookingLogs(): BookingLog[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]") as BookingLog[];
  } catch {
    return [];
  }
}

function persistLocally(record: BookingLog) {
  if (typeof window === "undefined") return;
  const next = [record, ...getStoredBookingLogs()].slice(0, MAX_LOCAL_LOGS);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

/**
 * Log a booking request. Writes to Supabase `booking_logs` when configured,
 * otherwise keeps a local mock copy so the admin counts still work.
 */
export async function logBooking(
  booking: Omit<BookingLog, "id" | "createdAt">,
): Promise<BookingLog> {
  const record: BookingLog = {
    ...booking,
    id: `bk_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
  };

  if (supabase) {
    const { error } = await supabase.from("booking_logs").insert({
      id: record.id,
      artisan_id: record.artisanId,
      artisan_name: record.artisanName,
      job_description: record.jobDescription,
      location: record.location,
      whatsapp_url: record.whatsappUrl,
      created_at: record.createdAt,
    });
    if (error) console.error("booking_logs insert failed", error);
  } else {
    console.info("[booking_logs] mock insert", record);
  }

  persistLocally(record);
  return record;
}
