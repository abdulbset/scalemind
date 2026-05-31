"use client";

import { Locale, getTranslation } from "@/lib/i18n";
import { useRouter, usePathname } from "next/navigation";
import { useState, FormEvent } from "react";

export default function AdminLoginPage() {
  const pathname = usePathname();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const res = await fetch(`/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.success) {
        document.cookie = `admin_session=authenticated; path=/; max-age=86400`;
        document.cookie = `admin_role=${data.role}; path=/; max-age=86400`;
        document.cookie = `admin_name=${encodeURIComponent(data.name || email)}; path=/; max-age=86400`;
        router.push(`/${loc}/admin/dashboard`);
      } else {
        setError(data.error || t("admin.login.error"));
        setLoading(false);
      }
    } catch {
      setError(t("admin.login.error"));
      setLoading(false);
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold gradient-text">ScaleMind</h1>
          <p className="text-gray-soft mt-2">{t("admin.login.title")}</p>
        </div>

        <form onSubmit={handleLogin} className="card space-y-5">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="label" htmlFor="email">{t("admin.login.email")}</label>
            <input id="email" name="email" type="email" required className="input-field" defaultValue="admin@scalemind.ai" />
          </div>

          <div>
            <label className="label" htmlFor="password">{t("admin.login.password")}</label>
            <input id="password" name="password" type="password" required className="input-field" />
          </div>

          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? (isRtl ? "جاري..." : "Loading...") : t("admin.login.submit")}
          </button>

          <div className="text-center text-xs text-gray-soft">
            {isRtl ? "الحسابات الافتراضية:" : "Default accounts:"}
            <br />admin@scalemind.ai / admin123
            <br />editor@scalemind.ai / editor123
            <br />viewer@scalemind.ai / viewer123
          </div>
        </form>
      </div>
    </div>
  );
}
