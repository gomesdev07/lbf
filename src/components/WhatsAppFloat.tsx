import { WHATSAPP_URL } from "@/lib/contact";
import whatsappLogoUrl from "@/assets/whatsapp-logo.png";




export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp com a Dra. Lucivania Freitas"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-[var(--shadow-gold)] ring-2 ring-primary/60 transition-transform hover:scale-110"
    >
      <img
        src={whatsappLogoUrl}
        alt="WhatsApp"
        width={56}
        height={56}
        className="h-full w-full object-cover"
      />
    </a>
  );
}
