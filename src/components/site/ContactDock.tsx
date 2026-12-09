import { SocialIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/utils";

type Props = { whatsapp: string; instagram: string; whatsappLabel: string; instagramLabel: string; greeting: string; bubble: string };

/** Floating WhatsApp (animated ring) and Instagram buttons, pinned to the bottom corner. */
export function ContactDock({ whatsapp, instagram, whatsappLabel, instagramLabel, greeting, bubble }: Props) {
  if (!whatsapp && !instagram) return null;
  return (
    <div className="fixed bottom-4 end-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:end-6">
      {instagram && (
        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={instagramLabel}
          title={instagramLabel}
          className="grid size-12 place-items-center rounded-full bg-[#d62976] text-white shadow-lg shadow-black/40 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <SocialIcon platform="instagram" className="size-6" />
        </a>
      )}
      {whatsapp && (
        <a
          href={`${whatsappLink(whatsapp)}?text=${encodeURIComponent(greeting)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={whatsappLabel}
          title={whatsappLabel}
          className="wa-float relative grid size-14 place-items-center rounded-full bg-[#15803d] text-white shadow-lg shadow-black/40 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span aria-hidden="true" className="wa-bubble">
            <span className="wa-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="wa-text">{bubble}</span>
          </span>
          <SocialIcon platform="whatsapp" className="size-7" />
        </a>
      )}
    </div>
  );
}
