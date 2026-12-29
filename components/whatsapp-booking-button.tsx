"use client";

import { useCallback, useState } from "react";
import { MessageCircle } from "lucide-react";
import { WhatsAppBookingModal } from "./whatsapp-booking-modal";

interface Props {
  artisanId: string;
  artisanName: string;
  whatsappNumber: string;
  className?: string;
  label?: string;
}

/** Primary "Book on WhatsApp" CTA that opens the booking modal. */
export function WhatsAppBookingButton({
  artisanId,
  artisanName,
  whatsappNumber,
  className = "",
  label = "Book on WhatsApp",
}: Props) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`btn-primary !bg-[#25D366] !text-ink-950 shadow-sm hover:!bg-[#1ebe5b] ${className}`}
      >
        <MessageCircle className="size-4" aria-hidden />
        {label}
      </button>
      {open && (
        <WhatsAppBookingModal
          artisanId={artisanId}
          artisanName={artisanName}
          whatsappNumber={whatsappNumber}
          onClose={close}
        />
      )}
    </>
  );
}
