"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Locale, getTranslation } from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
}

const navItems = [
  { key: "nav.home", href: "" },
  { key: "nav.services", href: "/services" },
  { key: "nav.portfolio", href: "/portfolio" },
  { key: "nav.pricing", href: "/pricing" },
  { key: "nav.blog", href: "/blog" },
  { key: "nav.contact", href: "/contact" },
];

export default function Navbar({ locale }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = (key: string) => getTranslation(key, locale);
  const isRtl = locale === "ar";
  const otherLocale = locale === "ar" ? "en" : "ar";

  const switchLocalePath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-md shadow-lg shadow-accent/5"
          : "bg-transparent"
      }`}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="page-container flex items-center justify-between h-16 md:h-20">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 text-xl font-bold"
        >
          <span className="gradient-text">ScaleMind</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = item.href === ""
              ? pathname === `/${locale}`
              : pathname.startsWith(`/${locale}${item.href}`);
            return (
              <Link
                key={item.key}
                href={`/${locale}${item.href}`}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-gray-soft hover:text-accent"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={switchLocalePath}
            className="text-sm font-semibold text-accent border border-accent/30 rounded-lg px-3 py-1.5 hover:bg-accent/10 transition-colors"
          >
            {t("nav.lang.switch")}
          </Link>

          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="md:hidden bg-dark-card border-t border-accent/10"
          dir={isRtl ? "rtl" : "ltr"}
        >
          <div className="page-container py-4 flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = item.href === ""
                ? pathname === `/${locale}`
                : pathname.startsWith(`/${locale}${item.href}`);
              return (
                <Link
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm font-medium py-2 transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-gray-soft hover:text-accent"
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
