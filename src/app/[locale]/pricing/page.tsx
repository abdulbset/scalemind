import { Locale, getTranslation } from "@/lib/i18n";
import Link from "next/link";
import { FiCheck } from "react-icons/fi";

const packages = [
  {
    id: "starter-growth",
    titleAr: "بداية النمو",
    titleEn: "Starter Growth",
    subtitleAr: "للشركات الناشئة في التسويق بالذكاء الاصطناعي",
    subtitleEn: "For small businesses starting with AI marketing",
    price: "2,999",
    featuresAr: [
      "استراتيجية تسويق بالذكاء الاصطناعي",
      "محتوى تسويقي شامل (نصوص + صور)",
      "إعلانات منصة واحدة",
      "تقرير شهري",
      "دعم عبر الواتساب",
    ],
    featuresEn: [
      "AI marketing strategy",
      "Full marketing content (text + images)",
      "Single platform ads",
      "Monthly report",
      "WhatsApp support",
    ],
    ctaLabel: "pay",
  },
  {
    id: "scale-system",
    titleAr: "نظام التوسع",
    titleEn: "Scale System",
    subtitleAr: "للشركات الجاهزة للنمو بالإعلانات والأتمتة",
    subtitleEn: "For businesses ready to grow with ads, automation, and funnels",
    price: "7,999",
    popular: true,
    featuresAr: [
      "كل مزايا باقة بداية النمو",
      "إعلانات متعددة المنصات (3 منصات)",
      "أتمتة تسويق كاملة",
      "مسارات تحويل وتحسين",
      "فيديو وصور بالذكاء الاصطناعي",
      "تقارير أسبوعية",
      "مدير حساب مخصص",
    ],
    featuresEn: [
      "All Starter Growth features",
      "Multi-platform ads (3 platforms)",
      "Full marketing automation",
      "Sales funnels & optimization",
      "AI video & image production",
      "Weekly reports",
      "Dedicated account manager",
    ],
    ctaLabel: "pay",
  },
  {
    id: "ai-enterprise",
    titleAr: "حلول الذكاء المتقدمة",
    titleEn: "AI Enterprise",
    subtitleAr: "للشركات المتقدمة التي تحتاج حلول ذكاء اصطناعي مخصصة",
    subtitleEn: "For advanced businesses needing custom AI solutions",
    price: "14,999",
    featuresAr: [
      "كل مزايا نظام التوسع",
      "وكلاء ذكاء اصطناعي مخصصون",
      "برمجة مواقع متكاملة",
      "نظام أتمتة متكامل",
      "استراتيجية نمو شاملة",
      "تحليلات متقدمة وذكاء أعمال",
      "فريق دعم مخصص 24/7",
      "أولوية في التنفيذ",
    ],
    featuresEn: [
      "All Scale System features",
      "Custom AI agents",
      "Full website development",
      "Complete automation system",
      "Comprehensive growth strategy",
      "Advanced analytics & BI",
      "Dedicated 24/7 support team",
      "Priority execution",
    ],
    ctaLabel: "quote",
  },
];

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const isRtl = locale === "ar";
  const t = (key: string) => getTranslation(key, loc);

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="section-padding">
      <div className="page-container">
        <div className="text-center mb-12">
          <h1 className="section-title">{t("pricing.title")}</h1>
          <p className="section-subtitle">{t("pricing.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {packages.map((pkg, i) => (
            <div
              key={pkg.id}
              className={`card relative flex flex-col ${pkg.popular ? "border-accent/40 shadow-lg shadow-accent/10 scale-105" : ""}`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-primary text-xs font-bold px-4 py-1 rounded-full">
                  {isRtl ? "الأكثر طلباً" : "Most Popular"}
                </div>
              )}
              <div className="mb-6">
                <h2 className="text-xl font-bold mb-1">
                  {isRtl ? pkg.titleAr : pkg.titleEn}
                </h2>
                <p className="text-sm text-gray-soft">
                  {isRtl ? pkg.subtitleAr : pkg.subtitleEn}
                </p>
              </div>

              <div className="mb-6">
                <span className="text-3xl font-extrabold gradient-text">
                  {pkg.price}
                </span>
                <span className="text-gray-soft text-sm mr-1">
                  {t("pricing.sar")} {t("pricing.monthly")}
                </span>
              </div>

              <div className="flex-1 mb-6">
                <ul className="space-y-3">
                  {(isRtl ? pkg.featuresAr : pkg.featuresEn).map((feat, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-sm text-gray-soft">
                      <FiCheck className="text-success mt-0.5 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <Link
                  href={`/${locale}/payment?package=${pkg.id}`}
                  className="btn-primary w-full text-center text-sm"
                >
                  {t("pricing.cta.pay")}
                </Link>
                {pkg.ctaLabel === "quote" && (
                  <Link
                    href={`/${locale}/contact?package=${pkg.id}`}
                    className="btn-secondary w-full text-center text-sm"
                  >
                    {t("pricing.cta.quote")}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
