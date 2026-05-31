import { Locale, getTranslation } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import { FiBarChart2 } from "react-icons/fi";

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const isRtl = locale === "ar";
  const t = (key: string) => getTranslation(key, loc);

  const caseStudies = await prisma.caseStudy.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="section-padding">
      <div className="page-container">
        <div className="text-center mb-12">
          <h1 className="section-title">{t("portfolio.title")}</h1>
          <p className="section-subtitle">{t("portfolio.subtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((cs) => (
            <div key={cs.id} className="card">
              <div className="w-full h-48 rounded-lg bg-gradient-to-br from-accent/10 to-success/10 mb-4 flex items-center justify-center">
                <FiBarChart2 className="text-accent text-5xl" />
              </div>
              <h2 className="text-xl font-semibold mb-1">
                {isRtl ? cs.titleAr : cs.titleEn}
              </h2>
              <p className="text-xs text-gray-soft mb-2">
                {cs.clientName} | {isRtl ? cs.industryAr : cs.industryEn}
              </p>
              <div className="space-y-3 mt-4">
                <div>
                  <h4 className="text-sm font-semibold text-accent">
                    {isRtl ? "التحدي:" : "Challenge:"}
                  </h4>
                  <p className="text-gray-soft text-sm">{isRtl ? cs.challengeAr : cs.challengeEn}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-accent">
                    {isRtl ? "الحل:" : "Solution:"}
                  </h4>
                  <p className="text-gray-soft text-sm">{isRtl ? cs.solutionAr : cs.solutionEn}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-success">
                    {isRtl ? "النتائج:" : "Results:"}
                  </h4>
                  <p className="text-gray-soft text-sm">{isRtl ? cs.resultsAr : cs.resultsEn}</p>
                </div>
              </div>
            </div>
          ))}
          {caseStudies.length === 0 && (
            <div className="col-span-full text-center text-gray-soft py-20">
              {isRtl ? "لا توجد دراسات حالة بعد" : "No case studies yet"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
