import { whatsapp } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function WhatsAppFab() {
  return (
    <a
      href={whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ADDA Yoga on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-transform duration-300 hover:scale-105 md:bottom-7 md:right-7"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
