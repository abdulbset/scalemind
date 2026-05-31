"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Locale, getTranslation } from "@/lib/i18n";
import { getCaseStudies, deleteService } from "@/lib/actions";
import { createService } from "@/lib/actions";

interface CaseStudy {
  id: string;
  titleEn: string;
  titleAr: string;
  slug: string;
  clientName: string;
  industryEn: string;
  industryAr: string;
  challengeEn: string;
  challengeAr: string;
  solutionEn: string;
  solutionAr: string;
  resultsEn: string;
  resultsAr: string;
  imageUrl: string | null;
  createdAt: string;
}

export default function AdminCaseStudiesPage() {
  const pathname = usePathname();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<CaseStudy | null>(null);

  useEffect(() => {
    getCaseStudies().then(setCaseStudies);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const result = editing
      ? await (await import("@/lib/actions")).updateCaseStudy?.(formData) ?? { success: false }
      : await (await import("@/lib/actions")).createCaseStudy?.(formData) ?? { success: false };

    if (result.success) {
      setShowForm(false);
      setEditing(null);
      getCaseStudies().then(setCaseStudies);
      form.reset();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm(isRtl ? "هل أنت متأكد؟" : "Are you sure?")) {
      const result = await (await import("@/lib/actions")).deleteCaseStudy?.(id) ?? { success: false };
      if (result.success) {
        setCaseStudies((prev) => prev.filter((cs) => cs.id !== id));
      }
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{t("admin.casestudies")}</h1>
        <button onClick={() => { setShowForm(true); setEditing(null); }} className="btn-primary text-sm">
          {t("admin.create")}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card mb-6 space-y-4">
          <input type="hidden" name="id" value={editing?.id || ""} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Title (EN)</label>
              <input name="titleEn" defaultValue={editing?.titleEn || ""} required className="input-field" />
            </div>
            <div>
              <label className="label">Title (AR)</label>
              <input name="titleAr" defaultValue={editing?.titleAr || ""} required className="input-field" />
            </div>
            <div>
              <label className="label">Slug</label>
              <input name="slug" defaultValue={editing?.slug || ""} required className="input-field" />
            </div>
            <div>
              <label className="label">Client Name</label>
              <input name="clientName" defaultValue={editing?.clientName || ""} required className="input-field" />
            </div>
            <div>
              <label className="label">Industry (EN)</label>
              <input name="industryEn" defaultValue={editing?.industryEn || ""} required className="input-field" />
            </div>
            <div>
              <label className="label">Industry (AR)</label>
              <input name="industryAr" defaultValue={editing?.industryAr || ""} required className="input-field" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Challenge (EN)</label>
              <textarea name="challengeEn" defaultValue={editing?.challengeEn || ""} required className="input-field" rows={3} />
            </div>
            <div>
              <label className="label">Challenge (AR)</label>
              <textarea name="challengeAr" defaultValue={editing?.challengeAr || ""} required className="input-field" rows={3} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Solution (EN)</label>
              <textarea name="solutionEn" defaultValue={editing?.solutionEn || ""} required className="input-field" rows={3} />
            </div>
            <div>
              <label className="label">Solution (AR)</label>
              <textarea name="solutionAr" defaultValue={editing?.solutionAr || ""} required className="input-field" rows={3} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Results (EN)</label>
              <textarea name="resultsEn" defaultValue={editing?.resultsEn || ""} required className="input-field" rows={3} />
            </div>
            <div>
              <label className="label">Results (AR)</label>
              <textarea name="resultsAr" defaultValue={editing?.resultsAr || ""} required className="input-field" rows={3} />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary text-sm">
              {editing ? t("admin.update") : t("admin.save")}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); }} className="btn-secondary text-sm">
              {isRtl ? "إلغاء" : "Cancel"}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {caseStudies.map((cs) => (
          <div key={cs.id} className="card">
            <h3 className="font-semibold">{isRtl ? cs.titleAr : cs.titleEn}</h3>
            <p className="text-xs text-gray-soft mt-1">{cs.clientName}</p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => { setEditing(cs); setShowForm(true); }}
                className="text-xs text-accent"
              >
                {t("admin.edit")}
              </button>
              <button
                onClick={() => handleDelete(cs.id)}
                className="text-xs text-red-400"
              >
                {t("admin.delete")}
              </button>
            </div>
          </div>
        ))}
        {caseStudies.length === 0 && !showForm && (
          <div className="col-span-full text-center text-gray-soft py-10">
            {isRtl ? "لا توجد دراسات حالة" : "No case studies yet"}
          </div>
        )}
      </div>
    </div>
  );
}
