// WhatsApp click-to-chat helpers using the official wa.me format.

export interface WhatsAppBookingInput {
  artisanName: string;
  jobDescription: string;
  location: string;
}

/** Build the pre-filled message sent to the artisan. */
export function buildWhatsAppMessage({
  artisanName,
  jobDescription,
  location,
}: WhatsAppBookingInput): string {
  return `Hi ${artisanName}, I found you on Unique Artisans (Uniport). I need help with: ${jobDescription}. Location: ${location}. Are you available today?`;
}

/**
 * Normalise a Nigerian phone number to wa.me digits (234 + 10 digits, no "+").
 * Accepts 0XXXXXXXXXX, +234XXXXXXXXXX and 234XXXXXXXXXX forms.
 */
export function toInternationalWhatsApp(number: string): string {
  const digits = number.replace(/\D/g, "");
  if (digits.startsWith("0")) return `234${digits.slice(1)}`;
  return digits;
}

/** Build the full wa.me URL with an encoded pre-filled message. */
export function buildWhatsAppUrl(rawNumber: string, message: string): string {
  return `https://wa.me/${toInternationalWhatsApp(rawNumber)}?text=${encodeURIComponent(message)}`;
}
