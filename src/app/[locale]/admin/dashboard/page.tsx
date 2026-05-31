import { Locale, getTranslation } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const isRtl = locale === "ar";
  const t = (key: string) => getTranslation(key, loc);

  const [leads, payments, services, posts, caseStudies] = await Promise.all([
    prisma.lead.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.paymentRequest.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.service.findMany(),
    prisma.blogPost.findMany(),
    prisma.caseStudy.findMany(),
  ]);

  const stats = [
    { label: isRtl ? "العملاء المتوقعون" : "Total Leads", value: leads.length, color: "text-accent", href: `/${locale}/admin/leads` },
    { label: isRtl ? "طلبات الدفع" : "Payment Requests", value: payments.length, color: "text-success", href: `/${locale}/admin/payments` },
    { label: isRtl ? "الخدمات" : "Services", value: services.length, color: "text-yellow-400", href: `/${locale}/admin/services` },
    { label: isRtl ? "المقالات" : "Blog Posts", value: posts.length, color: "text-purple-400", href: `/${locale}/admin/blog` },
  ];

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <h1 className="text-2xl font-bold mb-6">{t("admin.dashboard")}</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <Link key={i} href={stat.href} className="card">
            <p className="text-gray-soft text-sm mb-1">{stat.label}</p>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-4">{isRtl ? "آخر العملاء" : "Recent Leads"}</h3>
          {leads.slice(0, 5).map((lead) => (
            <div key={lead.id} className="flex items-center justify-between py-2 border-b border-accent/5 last:border-0">
              <div>
                <p className="text-sm font-medium">{lead.fullName}</p>
                <p className="text-xs text-gray-soft">{lead.email}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                lead.status === "new" ? "bg-accent/10 text-accent" :
                lead.status === "contacted" ? "bg-yellow-400/10 text-yellow-400" :
                "bg-success/10 text-success"
              }`}>
                {lead.status}
              </span>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 className="font-semibold mb-4">{isRtl ? "آخر طلبات الدفع" : "Recent Payments"}</h3>
          {payments.slice(0, 5).map((payment) => (
            <div key={payment.id} className="flex items-center justify-between py-2 border-b border-accent/5 last:border-0">
              <div>
                <p className="text-sm font-medium">{payment.fullName}</p>
                <p className="text-xs text-gray-soft">{payment.selectedPackage} - {payment.amount} SAR</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                payment.status === "pending" ? "bg-yellow-400/10 text-yellow-400" :
                payment.status === "approved" ? "bg-success/10 text-success" :
                "bg-red-400/10 text-red-400"
              }`}>
                {payment.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
