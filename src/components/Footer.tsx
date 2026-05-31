import Link from "next/link";
import { Locale, getTranslation } from "@/lib/i18n";
import { FiMail, FiPhone } from "react-icons/fi";

interface FooterProps {
  locale: Locale;
}

export default function Footer({ locale }: FooterProps) {
  const t = (key: string) => getTranslation(key, locale);
  const isRtl = locale === "ar";
  const year = new Date().getFullYear();

  const links = [
    { key: "nav.services", href: "/services" },
    { key: "nav.portfolio", href: "/portfolio" },
    { key: "nav.pricing", href: "/pricing" },
    { key: "nav.blog", href: "/blog" },
    { key: "nav.contact", href: "/contact" },
  ];

  return (
    <footer className="bg-secondary/50 border-t border-accent/10" dir={isRtl ? "rtl" : "ltr"}>
      <div className="page-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href={`/${locale}`} className="text-xl font-bold">
              <span className="gradient-text">ScaleMind</span>
            </Link>
            <p className="text-gray-soft mt-3 text-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">
              {isRtl ? "روابط سريعة" : "Quick Links"}
            </h4>
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.key}
                  href={`/${locale}${link.href}`}
                  className="text-gray-soft text-sm hover:text-accent transition-colors"
                >
                  {t(link.key)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">
              {isRtl ? "اتصل بنا" : "Contact"}
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:info@scalemind.ai"
                className="text-gray-soft text-sm hover:text-accent transition-colors flex items-center gap-2"
              >
                <FiMail className="text-accent" />
                info@scalemind.ai
              </a>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-soft text-sm hover:text-accent transition-colors flex items-center gap-2"
              >
                <FiPhone className="text-accent" />
                {isRtl ? "واتساب" : "WhatsApp"}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-accent/10 mt-8 pt-8 text-center">
          <p className="text-gray-soft text-sm">
            &copy; {year} ScaleMind. {t("footer.rights")}.
          </p>
        </div>
      </div>
    </footer>
  );
}
