"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Locale, getTranslation } from "@/lib/i18n";
import { getPaymentRequests, updatePaymentStatus, deletePaymentRequest } from "@/lib/actions";

interface PaymentRequest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string | null;
  selectedPackage: string;
  amount: string;
  currency: string;
  paymentMethod: string;
  notes: string | null;
  status: string;
  createdAt: string;
}

export default function AdminPaymentsPage() {
  const pathname = usePathname();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const [payments, setPayments] = useState<PaymentRequest[]>([]);

  useEffect(() => {
    getPaymentRequests().then(setPayments);
  }, []);

  const handleStatus = async (id: string, status: string) => {
    await updatePaymentStatus(id, status);
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  };

  const handleDelete = async (id: string) => {
    if (confirm(isRtl ? "هل أنت متأكد؟" : "Are you sure?")) {
      await deletePaymentRequest(id);
      setPayments((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <h1 className="text-2xl font-bold mb-6">{t("admin.payments")}</h1>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-accent/10">
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{isRtl ? "الاسم" : "Name"}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{isRtl ? "الباقة" : "Package"}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{isRtl ? "المبلغ" : "Amount"}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{isRtl ? "الوسيلة" : "Method"}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{t("admin.status")}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{t("admin.actions")}</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-b border-accent/5 hover:bg-accent/5">
                <td className="py-3 px-2">
                  <p className="font-medium">{payment.fullName}</p>
                  <p className="text-xs text-gray-soft">{payment.email}</p>
                </td>
                <td className="py-3 px-2 text-gray-soft">{payment.selectedPackage}</td>
                <td className="py-3 px-2 text-gray-soft">{payment.amount} {payment.currency}</td>
                <td className="py-3 px-2 text-gray-soft">{payment.paymentMethod}</td>
                <td className="py-3 px-2">
                  <select
                    value={payment.status}
                    onChange={(e) => handleStatus(payment.id, e.target.value)}
                    className={`text-xs px-2 py-1 rounded-full border ${
                      payment.status === "pending" ? "bg-yellow-400/10 text-yellow-400 border-yellow-400/20" :
                      payment.status === "approved" ? "bg-success/10 text-success border-success/20" :
                      "bg-red-400/10 text-red-400 border-red-400/20"
                    }`}
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td className="py-3 px-2">
                  <button
                    onClick={() => handleDelete(payment.id)}
                    className="text-xs text-red-400 hover:text-red-300 transition-colors"
                  >
                    {t("admin.delete")}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {payments.length === 0 && (
          <p className="text-center text-gray-soft py-10">{isRtl ? "لا توجد طلبات دفع" : "No payment requests"}</p>
        )}
      </div>
    </div>
  );
}
