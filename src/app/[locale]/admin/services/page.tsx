"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Locale, getTranslation } from "@/lib/i18n";
import { getServices, createService, updateService, deleteService } from "@/lib/actions";

interface Service {
  id: string;
  titleEn: string;
  titleAr: string;
  slug: string;
  descriptionEn: string;
  descriptionAr: string;
  benefitsEn: string[];
  benefitsAr: string[];
  icon: string | null;
  createdAt: string;
}

export default function AdminServicesPage() {
  const pathname = usePathname();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const [services, setServices] = useState<Service[]>([]);
  const [editing, setEditing] = useState<Service | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const benefitsEn = (formData.get("benefitsEn") as string).split("\n").filter(Boolean);
    const benefitsAr = (formData.get("benefitsAr") as string).split("\n").filter(Boolean);
    formData.set("benefitsEn", JSON.stringify(benefitsEn));
    formData.set("benefitsAr", JSON.stringify(benefitsAr));

    const result = editing
      ? await updateService(formData)
      : await createService(formData);

    if (result.success) {
      setShowForm(false);
      setEditing(null);
      getServices().then(setServices);
      form.reset();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm(isRtl ? "هل أنت متأكد؟" : "Are you sure?")) {
      await deleteService(id);
      setServices((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{t("admin.services")}</h1>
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
              <label className="label">Icon</label>
              <input name="icon" defaultValue={editing?.icon || ""} className="input-field" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Description (EN)</label>
              <textarea name="descriptionEn" defaultValue={editing?.descriptionEn || ""} required className="input-field" rows={3} />
            </div>
            <div>
              <label className="label">Description (AR)</label>
              <textarea name="descriptionAr" defaultValue={editing?.descriptionAr || ""} required className="input-field" rows={3} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Benefits (EN) - one per line</label>
              <textarea name="benefitsEn" defaultValue={editing?.benefitsEn.join("\n") || ""} required className="input-field" rows={4} />
            </div>
            <div>
              <label className="label">Benefits (AR) - one per line</label>
              <textarea name="benefitsAr" defaultValue={editing?.benefitsAr.join("\n") || ""} required className="input-field" rows={4} />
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
        {services.map((service) => (
          <div key={service.id} className="card">
            <h3 className="font-semibold">{isRtl ? service.titleAr : service.titleEn}</h3>
            <p className="text-xs text-gray-soft mt-1">{service.slug}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => { setEditing(service); setShowForm(true); }} className="text-xs text-accent">
                {t("admin.edit")}
              </button>
              <button onClick={() => handleDelete(service.id)} className="text-xs text-red-400">
                {t("admin.delete")}
              </button>
            </div>
          </div>
        ))}
        {services.length === 0 && !showForm && (
          <div className="col-span-full text-center text-gray-soft py-10">
            {isRtl ? "لا توجد خدمات" : "No services yet"}
          </div>
        )}
      </div>
    </div>
  );
}
