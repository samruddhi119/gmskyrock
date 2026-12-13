import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function WhatsAppButton() {
  const { whatsapp, phones } = siteConfig.company;
  const whatsappUrl = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
    whatsapp.defaultMessage
  )}`;
  const primaryPhone = phones[0];

  return (
    <>
      <a
        href={primaryPhone.href}
        aria-label={`Call ${siteConfig.company.name} at ${primaryPhone.display}`}
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-white/20 transition-transform hover:scale-105 active:scale-95 md:hidden"
      >
        <Phone className="h-5 w-5 text-accent-orange" />
        <span>Call Now</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with GM SkyRock LLP on WhatsApp"
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all hover:bg-[#1EBE5D] hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      >
        <MessageCircle className="h-6 w-6 fill-white/15" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  );
}
