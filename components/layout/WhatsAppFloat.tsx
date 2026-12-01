import { MessageCircle } from "lucide-react";

import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const href = buildWhatsAppLink(siteConfig.contact.whatsappMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-[#25D366] pl-4 pr-4 text-[#0B0D12] shadow-[0_12px_32px_-8px_rgb(37_211_102/0.55)] transition-all duration-500 ease-[var(--ease-premium)] hover:gap-2 hover:pr-5 sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="size-6 shrink-0" aria-hidden="true" />
      <span className="max-w-0 whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-500 ease-[var(--ease-premium)] group-hover:max-w-32 group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}