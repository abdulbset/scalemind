import { Locale, getTranslation } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiZap } from "react-icons/fi";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const isRtl = locale === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const Arrow = isRtl ? FiArrowLeft : FiArrowRight;

  const services = await prisma.service.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="section-padding">
      <div className="page-container">
        <div className="text-center mb-12">
          <h1 className="section-title">{t("services.title")}</h1>
          <p className="section-subtitle">{t("services.subtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.id} className="card">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <FiZap className="text-accent text-xl" />
              </div>
              <h2 className="text-xl font-semibold mb-3">
                {isRtl ? service.titleAr : service.titleEn}
              </h2>
              <p className="text-gray-soft text-sm leading-relaxed mb-4">
                {isRtl ? service.descriptionAr : service.descriptionEn}
              </p>
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-accent mb-2">
                  {isRtl ? "المزايا:" : "Benefits:"}
                </h4>
                <ul className="text-gray-soft text-sm space-y-1">
                  {(isRtl ? service.benefitsAr : service.benefitsEn).map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href={`/${locale}/contact`} className="btn-primary w-full text-center text-sm">
                {isRtl ? "اطلب الخدمة" : "Request Service"}
                <Arrow size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
