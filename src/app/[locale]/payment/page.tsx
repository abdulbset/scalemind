"use client";

import { Locale, getTranslation } from "@/lib/i18n";
import { submitPayment } from "@/lib/actions";
import { useSearchParams, usePathname } from "next/navigation";
import { useState, Suspense } from "react";
import {
  FaCcVisa, FaCcMastercard, FaApplePay, FaPaypal,
} from "react-icons/fa";
import { SiStripe } from "react-icons/si";

const packages: Record<string, Record<Locale, string>> = {
  "starter-growth": { ar: "بداية النمو", en: "Starter Growth" },
  "scale-system": { ar: "نظام التوسع", en: "Scale System" },
  "ai-enterprise": { ar: "حلول الذكاء المتقدمة", en: "AI Enterprise" },
};

const packagePrices: Record<string, string> = {
  "starter-growth": "2999",
  "scale-system": "7999",
  "ai-enterprise": "14999",
};

const paymentMethods: Record<Locale, { value: string; label: string; icon?: React.ReactNode }[]> = {
  ar: [
    { value: "mada", label: "مدى" },
    { value: "visa", label: "فيزا", icon: <FaCcVisa /> },
    { value: "mastercard", label: "ماستركارد", icon: <FaCcMastercard /> },
    { value: "apple-pay", label: "Apple Pay", icon: <FaApplePay /> },
    { value: "stc-pay", label: "STC Pay" },
    { value: "tabby", label: "Tabby" },
    { value: "tamara", label: "Tamara" },
    { value: "bank-transfer", label: "تحويل بنكي" },
    { value: "paypal", label: "PayPal", icon: <FaPaypal /> },
  ],
  en: [
    { value: "mada", label: "Mada" },
    { value: "visa", label: "Visa", icon: <FaCcVisa /> },
    { value: "mastercard", label: "Mastercard", icon: <FaCcMastercard /> },
    { value: "apple-pay", label: "Apple Pay", icon: <FaApplePay /> },
    { value: "stc-pay", label: "STC Pay" },
    { value: "tabby", label: "Tabby" },
    { value: "tamara", label: "Tamara" },
    { value: "bank-transfer", label: "Bank Transfer" },
    { value: "paypal", label: "PayPal", icon: <FaPaypal /> },
  ],
};

function PaymentForm() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const [submitted, setSubmitted] = useState(false);
  const selectedPkg = searchParams.get("package") || "starter-growth";

  const [selectedMethod, setSelectedMethod] = useState("");
  const [amount, setAmount] = useState(packagePrices[selectedPkg] || "2999");

  const handlePackageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const pkg = e.target.value;
    setAmount(packagePrices[pkg] || "2999");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const result = await submitPayment(formData);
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
              {isRtl ? "تم استلام طلب الدفع" : "Payment Request Received"}
            </h3>
            <p className="text-gray-soft">{t("payment.success")}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="section-padding">
      <div className="page-container">
        <div className="text-center mb-12">
          <h1 className="section-title">{t("payment.title")}</h1>
          <p className="section-subtitle">{t("payment.subtitle")}</p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label" htmlFor="fullName">{t("payment.name")}</label>
              <input id="fullName" name="fullName" required className="input-field" placeholder={t("payment.placeholder.name")} />
            </div>
            <div>
              <label className="label" htmlFor="email">{t("payment.email")}</label>
              <input id="email" name="email" type="email" required className="input-field" placeholder={t("payment.placeholder.email")} />
            </div>
            <div>
              <label className="label" htmlFor="phone">{t("payment.phone")}</label>
              <input id="phone" name="phone" type="tel" required className="input-field" placeholder={t("payment.placeholder.phone")} />
            </div>
            <div>
              <label className="label" htmlFor="companyName">{t("payment.company")}</label>
              <input id="companyName" name="companyName" className="input-field" placeholder={t("payment.placeholder.company")} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label" htmlFor="selectedPackage">{t("payment.package")}</label>
              <select
                id="selectedPackage"
                name="selectedPackage"
                className="input-field"
                defaultValue={selectedPkg}
                onChange={handlePackageChange}
              >
                {Object.entries(packages).map(([key, labels]) => (
                  <option key={key} value={key}>{labels[loc]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="amount">{t("payment.amount")}</label>
              <input
                id="amount"
                name="amount"
                type="number"
                required
                className="input-field"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="label">{t("payment.method")}</label>
            <div className="grid grid-cols-3 gap-3">
              {paymentMethods[loc].map((method) => (
                <button
                  key={method.value}
                  type="button"
                  onClick={() => setSelectedMethod(method.value)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-lg border text-sm transition-all ${
                    selectedMethod === method.value
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-accent/20 text-gray-soft hover:border-accent/40"
                  }`}
                >
                  {method.icon && <span className="text-xl">{method.icon}</span>}
                  <span>{method.label}</span>
                </button>
              ))}
            </div>
            <input type="hidden" name="paymentMethod" value={selectedMethod} />
          </div>

          <div>
            <label className="label" htmlFor="notes">{t("payment.notes")}</label>
            <textarea id="notes" name="notes" rows={3} className="input-field" placeholder={t("payment.placeholder.notes")} />
          </div>

          <button type="submit" className="btn-primary w-full text-base py-3">
            {t("payment.submit")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="section-padding text-center text-gray-soft">Loading...</div>}>
      <PaymentForm />
    </Suspense>
  );
}
