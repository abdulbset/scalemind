import Link from "next/link";
import { Locale, getTranslation } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import {
  FiArrowLeft, FiArrowRight, FiZap, FiTrendingUp,
  FiSettings, FiUsers, FiBarChart2, FiTarget,
} from "react-icons/fi";

const processSteps = [
  { key: "process.discover", icon: FiTarget, desc: { ar: "نفهم عملك وجمهورك وأهدافك", en: "We understand your business, audience and goals" } },
  { key: "process.build", icon: FiSettings, desc: { ar: "نبني استراتيجية وأنظمة مخصصة", en: "We build custom strategy and systems" } },
  { key: "process.launch", icon: FiZap, desc: { ar: "نطلق الحملات وننشر المحتوى", en: "We launch campaigns and publish content" } },
  { key: "process.optimize", icon: FiBarChart2, desc: { ar: "نحلل الأداء ونحسن النتائج", en: "We analyze performance and optimize results" } },
  { key: "process.scale", icon: FiTrendingUp, desc: { ar: "نوسع نطاق النجاح", en: "We scale up the success" } },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const isRtl = locale === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const Arrow = isRtl ? FiArrowLeft : FiArrowRight;

  const services = await prisma.service.findMany({ take: 6, orderBy: { createdAt: "asc" } });
  const testimonials = await prisma.testimonial.findMany({ take: 3, orderBy: { createdAt: "desc" } });
  const caseStudies = await prisma.caseStudy.findMany({ take: 3, orderBy: { createdAt: "desc" } });

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-success/5 rounded-full blur-3xl" />
        </div>
        <div className="page-container relative z-10 w-full py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent text-sm font-medium px-4 py-2 rounded-full mb-6 border border-accent/20">
              <FiZap className="text-accent" />
              <span>AI-Powered Growth Agency</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 animate-fade-in">
              {t("hero.headline")}
            </h1>
            <p className="text-gray-soft text-lg md:text-xl leading-relaxed mb-8 max-w-2xl animate-slide-up">
              {t("hero.subheadline")}
            </p>
            <div className="flex flex-wrap gap-4 animate-slide-up">
              <Link href={`/${locale}/contact`} className="btn-primary text-base px-8 py-3">
                {t("hero.cta.primary")}
                <Arrow size={18} />
              </Link>
              <Link href={`/${locale}/services`} className="btn-secondary text-base px-8 py-3">
                {t("hero.cta.secondary")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section-padding">
        <div className="page-container">
          <div className="text-center mb-12">
            <h2 className="section-title">{t("services.title")}</h2>
            <p className="section-subtitle">{t("services.subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.id} className="card">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <FiZap className="text-accent text-xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  {isRtl ? service.titleAr : service.titleEn}
                </h3>
                <p className="text-gray-soft text-sm leading-relaxed mb-4">
                  {isRtl ? service.descriptionAr : service.descriptionEn}
                </p>
                <Link
                  href={`/${locale}/services`}
                  className="text-accent text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
                >
                  {isRtl ? "اعرف المزيد" : "Learn More"}
                  <Arrow size={14} />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href={`/${locale}/services`} className="btn-secondary">
              {isRtl ? "عرض جميع الخدمات" : "View All Services"}
            </Link>
          </div>
        </div>
      </section>

      {/* WHY SCALEMIND */}
      <section className="section-padding bg-secondary/30">
        <div className="page-container">
          <div className="text-center mb-12">
            <h2 className="section-title">{t("whyscale.title")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FiZap, title: { ar: "تقنيات ذكاء اصطناعي متقدمة", en: "Advanced AI Technology" }, desc: { ar: "نستخدم أحدث نماذج الذكاء الاصطناعي لتحقيق نتائج استثنائية", en: "We use the latest AI models to deliver exceptional results" } },
              { icon: FiUsers, title: { ar: "فريق خبير ومتخصص", en: "Expert Team" }, desc: { ar: "فريق من الخبراء في التسويق الرقمي والتكنولوجيا", en: "A team of experts in digital marketing and technology" } },
              { icon: FiBarChart2, title: { ar: "نتائج قابلة للقياس", en: "Measurable Results" }, desc: { ar: "تقارير شفافة ونتائج ملموسة تعكس عائد الاستثمار", en: "Transparent reports and tangible ROI" } },
              { icon: FiTrendingUp, title: { ar: "توسع مستدام", en: "Sustainable Growth" }, desc: { ar: "حلول مصممة لنمو طويل الأمد ومستدام", en: "Solutions designed for long-term sustainable growth" } },
            ].map((item, i) => (
              <div key={i} className="card text-center">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-accent text-2xl" />
                </div>
                <h3 className="font-semibold mb-2">{isRtl ? item.title.ar : item.title.en}</h3>
                <p className="text-gray-soft text-sm">{isRtl ? item.desc.ar : item.desc.en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-padding">
        <div className="page-container">
          <div className="text-center mb-12">
            <h2 className="section-title">{t("process.title")}</h2>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
            {processSteps.map((step, i) => (
              <div key={i} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mb-2">
                    <step.icon className="text-accent text-2xl" />
                  </div>
                  <span className="text-sm font-medium text-accent">{t(step.key)}</span>
                  <span className="text-xs text-gray-soft mt-1 text-center max-w-[120px]">
                    {isRtl ? step.desc.ar : step.desc.en}
                  </span>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="hidden md:block w-12 h-px bg-gradient-to-r from-accent/50 to-transparent mx-2 mb-8" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES PREVIEW */}
      {caseStudies.length > 0 && (
        <section className="section-padding bg-secondary/30">
          <div className="page-container">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="section-title">{t("casestudies.title")}</h2>
              </div>
              <Link href={`/${locale}/portfolio`} className="btn-secondary text-sm">
                {t("casestudies.cta")}
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {caseStudies.map((cs) => (
                <div key={cs.id} className="card">
                  <div className="w-full h-40 rounded-lg bg-gradient-to-br from-accent/10 to-success/10 mb-4 flex items-center justify-center">
                    <FiBarChart2 className="text-accent text-4xl" />
                  </div>
                  <h3 className="font-semibold mb-1">{isRtl ? cs.titleAr : cs.titleEn}</h3>
                  <p className="text-xs text-gray-soft mb-3">{cs.clientName} | {isRtl ? cs.industryAr : cs.industryEn}</p>
                  <p className="text-gray-soft text-sm line-clamp-2">
                    {isRtl ? cs.resultsAr : cs.resultsEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="section-padding">
          <div className="page-container">
            <div className="text-center mb-12">
              <h2 className="section-title">{t("testimonials.title")}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="card">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className={`text-sm ${i < testimonial.rating ? "text-yellow-400" : "text-gray-600"}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-soft text-sm leading-relaxed mb-4 italic">
                    &ldquo;{isRtl ? testimonial.quoteAr : testimonial.quoteEn}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.clientName}</p>
                    {testimonial.company && (
                      <p className="text-xs text-gray-soft">{testimonial.company}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-primary" />
        <div className="page-container relative z-10 text-center">
          <h2 className="section-title mb-4">{t("cta.title")}</h2>
          <p className="text-gray-soft text-lg mb-8 max-w-xl mx-auto">
            {t("cta.subtitle")}
          </p>
          <Link href={`/${locale}/contact`} className="btn-primary text-lg px-10 py-4">
            {t("cta.button")}
          </Link>
        </div>
      </section>
    </div>
  );
}
