import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function FloatingContactButton() {
  return (
    <a
      href={SITE_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BMV Engineers on WhatsApp"
      className="animate-float-gentle fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#009FE3] text-white shadow-lg shadow-[#009FE3]/35 transition-transform duration-300 hover:scale-110 hover:bg-[#0086C2] active:scale-95"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-[#009FE3]/35 [animation-duration:2.8s]"
      />
      <MessageCircle className="relative h-5 w-5" />
    </a>
  );
}
