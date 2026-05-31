import Link from "next/link";
import { Locale, getTranslation } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight, FiCalendar } from "react-icons/fi";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  const isRtl = locale === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const Arrow = isRtl ? FiArrowLeft : FiArrowRight;

  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="section-padding">
      <div className="page-container max-w-3xl">
        <Link
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-2 text-gray-soft hover:text-accent transition-colors mb-8 text-sm"
        >
          <Arrow size={14} />
          {t("blog.back")}
        </Link>

        <article>
          <div className="flex items-center gap-2 text-sm text-gray-soft mb-4">
            <FiCalendar size={14} />
            {new Date(post.createdAt).toLocaleDateString(isRtl ? "ar-SA" : "en-US", {
              year: "numeric", month: "long", day: "numeric",
            })}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {isRtl ? post.titleAr : post.titleEn}
          </h1>

          <p className="text-lg text-gray-soft mb-8 leading-relaxed">
            {isRtl ? post.excerptAr : post.excerptEn}
          </p>

          <div className="prose prose-invert max-w-none">
            {(isRtl ? post.contentAr : post.contentEn).split("\n").map((paragraph, i) => (
              paragraph.trim() ? <p key={i} className="text-gray-soft leading-relaxed mb-4">{paragraph}</p> : null
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
