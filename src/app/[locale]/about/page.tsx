import { Locale, getTranslation } from "@/lib/i18n";
import { FiTarget, FiEye } from "react-icons/fi";

export default async function AboutPage({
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
          <h1 className="section-title">{t("about.title")}</h1>
          <p className="section-subtitle">{t("about.subtitle")}</p>
        </div>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-gray-soft text-lg leading-relaxed">
            {isRtl
              ? "ScaleMind هي وكالة نمو رقمية مدعومة بالذكاء الاصطناعي تساعد الشركات على التوسع من خلال الإعلانات، الأتمتة، صناعة المحتوى، توليد الصور والفيديو، بناء مسارات التحويل، وبرمجة المواقع وصفحات الهبوط."
              : "ScaleMind is an AI Growth Agency that helps businesses scale using artificial intelligence, performance marketing, marketing automation, AI-generated content, AI video/image production, sales funnels, AI agents, and vibe-coded websites."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="card">
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-4">
              <FiTarget className="text-accent text-2xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">{t("about.mission.title")}</h3>
            <p className="text-gray-soft text-sm leading-relaxed">
              {t("about.mission.text")}
            </p>
          </div>

          <div className="card">
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-4">
              <FiEye className="text-accent text-2xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">{t("about.vision.title")}</h3>
            <p className="text-gray-soft text-sm leading-relaxed">
              {t("about.vision.text")}
            </p>
          </div>
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">
            {isRtl ? "قيمنا" : "Our Values"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: isRtl ? "ابتكار" : "Innovation", desc: isRtl ? "نبتكر باستخدام أحدث التقنيات" : "We innovate with cutting-edge technology" },
              { title: isRtl ? "شفافية" : "Transparency", desc: isRtl ? "نتواصل بشفافية ونقدم تقارير واضحة" : "We communicate transparently with clear reports" },
              { title: isRtl ? "نتائج" : "Results", desc: isRtl ? "نركز على تحقيق نتائج قابلة للقياس" : "We focus on delivering measurable results" },
            ].map((value, i) => (
              <div key={i} className="card text-center">
                <h4 className="font-semibold text-accent mb-2">{value.title}</h4>
                <p className="text-gray-soft text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
