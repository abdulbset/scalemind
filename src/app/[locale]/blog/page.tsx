import Link from "next/link";
import { Locale, getTranslation } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import { FiArrowLeft, FiArrowRight, FiCalendar } from "react-icons/fi";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const isRtl = locale === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const Arrow = isRtl ? FiArrowLeft : FiArrowRight;

  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="section-padding">
      <div className="page-container">
        <div className="text-center mb-12">
          <h1 className="section-title">{t("blog.title")}</h1>
          <p className="section-subtitle">{t("blog.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.id} href={`/${locale}/blog/${post.slug}`} className="card group">
              <div className="w-full h-44 rounded-lg bg-gradient-to-br from-accent/10 to-success/10 mb-4 flex items-center justify-center">
                <span className="text-4xl">📝</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-soft mb-2">
                <FiCalendar size={12} />
                {new Date(post.createdAt).toLocaleDateString(isRtl ? "ar-SA" : "en-US", {
                  year: "numeric", month: "long", day: "numeric",
                })}
              </div>
              <h2 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                {isRtl ? post.titleAr : post.titleEn}
              </h2>
              <p className="text-gray-soft text-sm leading-relaxed line-clamp-2">
                {isRtl ? post.excerptAr : post.excerptEn}
              </p>
              <div className="mt-4 text-accent text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                {t("blog.readmore")}
                <Arrow size={14} />
              </div>
            </Link>
          ))}
          {posts.length === 0 && (
            <div className="col-span-full text-center text-gray-soft py-20">
              {isRtl ? "لا توجد مقالات بعد" : "No posts yet"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
