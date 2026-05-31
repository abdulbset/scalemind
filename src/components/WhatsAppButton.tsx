"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Locale, getTranslation } from "@/lib/i18n";

interface WhatsAppButtonProps {
  locale: Locale;
}

export default function WhatsAppButton({ locale }: WhatsAppButtonProps) {
  const t = (key: string) => getTranslation(key, locale);
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "966500000000";
  const message = encodeURIComponent(t("whatsapp.message"));
  const href = `https://wa.me/${number}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
