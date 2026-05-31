"use client";

import { Locale, getTranslation } from "@/lib/i18n";
import { submitContact } from "@/lib/actions";
import { useSearchParams, usePathname } from "next/navigation";
import { useState, Suspense } from "react";

const serviceOptions = [
  "ai-content", "ai-video", "ads", "automation",
  "vibe-coding", "funnels", "agents",
];

const serviceLabels: Record<string, Record<Locale, string>> = {
  "ai-content": { ar: "صناعة المحتوى بالذكاء الاصطناعي", en: "AI Content Creation" },
  "ai-video": { ar: "إنتاج الفيديو والصور بالذكاء الاصطناعي", en: "AI Video & Image Production" },
  "ads": { ar: "إدارة الإعلانات المدفوعة", en: "Paid Ads Management" },
  "automation": { ar: "أتمتة التسويق", en: "Marketing Automation" },
  "vibe-coding": { ar: "برمجة المواقع بالذكاء الاصطناعي", en: "Vibe Coding Websites" },
  "funnels": { ar: "مسارات التحويل وصفحات الهبوط", en: "Funnels & Landing Pages" },
  "agents": { ar: "وكلاء الذكاء الاصطناعي", en: "AI Agents" },
};

const budgetOptions: Record<Locale, { value: string; label: string }[]> = {
  ar: [
    { value: "less-5k", label: "أقل من 5,000 ريال" },
    { value: "5k-10k", label: "5,000 - 10,000 ريال" },
    { value: "10k-25k", label: "10,000 - 25,000 ريال" },
    { value: "25k-50k", label: "25,000 - 50,000 ريال" },
    { value: "50k-plus", label: "أكثر من 50,000 ريال" },
  ],
  en: [
    { value: "less-5k", label: "Less than 5,000 SAR" },
    { value: "5k-10k", label: "5,000 - 10,000 SAR" },
    { value: "10k-25k", label: "10,000 - 25,000 SAR" },
    { value: "25k-50k", label: "25,000 - 50,000 SAR" },
    { value: "50k-plus", label: "More than 50,000 SAR" },
  ],
};

function ContactForm() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const [submitted, setSubmitted] = useState(false);
  const initialService = searchParams.get("package") ? "funnels" : "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const result = await submitContact(formData);
    if (result.success) {
      setSubmitted(true);
      form.reset();
    }
  };

  if (submitted) {
    return (
      <div className="section-padding" dir={isRtl ? "rtl" : "ltr"}>
        <div className="page-container">
          <div className="max-w-lg mx-auto text-center card py-16">
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-success text-3xl">✓</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">
              {isRtl ? "شكراً لتواصلك!" : "Thank You!"}
            </h3>
            <p className="text-gray-soft">{t("contact.success")}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="section-padding">
      <div className="page-container">
        <div className="text-center mb-12">
          <h1 className="section-title">{t("contact.title")}</h1>
          <p className="section-subtitle">{t("contact.subtitle")}</p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label" htmlFor="fullName">{t("contact.name")}</label>
              <input id="fullName" name="fullName" required className="input-field" placeholder={t("contact.placeholder.name")} />
            </div>
            <div>
              <label className="label" htmlFor="email">{t("contact.email")}</label>
              <input id="email" name="email" type="email" required className="input-field" placeholder={t("contact.placeholder.email")} />
            </div>
            <div>
              <label className="label" htmlFor="phone">{t("contact.phone")}</label>
              <input id="phone" name="phone" type="tel" required className="input-field" placeholder={t("contact.placeholder.phone")} />
            </div>
            <div>
              <label className="label" htmlFor="companyName">{t("contact.company")}</label>
              <input id="companyName" name="companyName" className="input-field" placeholder={t("contact.placeholder.company")} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label" htmlFor="serviceInterest">{t("contact.service")}</label>
              <select id="serviceInterest" name="serviceInterest" className="input-field" defaultValue={initialService}>
                <option value="" disabled>{isRtl ? "اختر الخدمة" : "Select a service"}</option>
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>{serviceLabels[opt][loc]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="budgetRange">{t("contact.budget")}</label>
              <select id="budgetRange" name="budgetRange" className="input-field">
                <option value="" disabled>{isRtl ? "اختر الميزانية" : "Select budget"}</option>
                {budgetOptions[loc].map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="label" htmlFor="message">{t("contact.message")}</label>
            <textarea id="message" name="message" rows={5} required className="input-field" placeholder={t("contact.placeholder.message")} />
          </div>

          <button type="submit" className="btn-primary w-full text-base py-3">
            {t("contact.submit")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="section-padding text-center text-gray-soft">Loading...</div>}>
      <ContactForm />
    </Suspense>
  );
}
