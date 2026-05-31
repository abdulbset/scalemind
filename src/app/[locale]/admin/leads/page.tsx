"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Locale, getTranslation } from "@/lib/i18n";
import { getLeads, updateLeadStatus, deleteLead } from "@/lib/actions";

interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string | null;
  serviceInterest: string;
  budgetRange: string | null;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminLeadsPage() {
  const pathname = usePathname();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    getLeads().then(setLeads);
  }, []);

  const handleStatus = async (id: string, status: string) => {
    await updateLeadStatus(id, status);
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  const handleDelete = async (id: string) => {
    if (confirm(isRtl ? "هل أنت متأكد؟" : "Are you sure?")) {
      await deleteLead(id);
      setLeads((prev) => prev.filter((l) => l.id !== id));
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <h1 className="text-2xl font-bold mb-6">{t("admin.leads")}</h1>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-accent/10">
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{isRtl ? "الاسم" : "Name"}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{isRtl ? "الإيميل" : "Email"}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{isRtl ? "الجوال" : "Phone"}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{t("admin.status")}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{t("admin.actions")}</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b border-accent/5 hover:bg-accent/5">
                <td className="py-3 px-2">
                  <p className="font-medium">{lead.fullName}</p>
                  <p className="text-xs text-gray-soft">{lead.companyName || "-"}</p>
                </td>
                <td className="py-3 px-2 text-gray-soft">{lead.email}</td>
                <td className="py-3 px-2 text-gray-soft">{lead.phone}</td>
                <td className="py-3 px-2">
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatus(lead.id, e.target.value)}
                    className={`text-xs px-2 py-1 rounded-full border ${
                      lead.status === "new" ? "bg-accent/10 text-accent border-accent/20" :
                      lead.status === "contacted" ? "bg-yellow-400/10 text-yellow-400 border-yellow-400/20" :
                      "bg-success/10 text-success border-success/20"
                    }`}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </td>
                <td className="py-3 px-2">
                  <button
                    onClick={() => handleDelete(lead.id)}
                    className="text-xs text-red-400 hover:text-red-300 transition-colors"
                  >
                    {t("admin.delete")}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {leads.length === 0 && (
          <p className="text-center text-gray-soft py-10">{isRtl ? "لا يوجد عملاء" : "No leads yet"}</p>
        )}
      </div>
    </div>
  );
}
