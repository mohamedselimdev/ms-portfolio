import type { ReactNode } from "react";
import { SocialIcon } from "@/components/icons";
import { DEFAULT_WHATSAPP, whatsappLink } from "@/lib/utils";

/** Labelled WhatsApp call to action that opens a chat with the message already typed. */
export function WhatsAppButton({ phone, message, className = "btn btn-primary", children }: { phone?: string; message: string; className?: string; children: ReactNode }) {
  return (
    <a href={`${whatsappLink(phone || DEFAULT_WHATSAPP)}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={className}>
      <SocialIcon platform="whatsapp" className="size-5" />
      {children}
    </a>
  );
}
