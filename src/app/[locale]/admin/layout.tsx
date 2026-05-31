"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Locale, getTranslation } from "@/lib/i18n";
import {
  FiHome, FiUsers, FiCreditCard, FiFileText, FiGrid, FiBook, FiShield, FiLogOut,
} from "react-icons/fi";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [userRole, setUserRole] = useState("");
  const [userName, setUserName] = useState("");

  const isLoginPage = pathname === `/${loc}/admin` || pathname === `/${loc}/admin/`;

  useEffect(() => {
    const hasSession = document.cookie.includes("admin_session=authenticated");
    if (!hasSession && !isLoginPage) {
      router.replace(`/${loc}/admin`);
    } else {
      setAuthenticated(hasSession);
      const getCookie = (name: string) =>
        document.cookie
          .split("; ")
          .find((row) => row.startsWith(`${name}=`))
          ?.split("=")[1];
      const role = getCookie("admin_role") || "";
      const name = decodeURIComponent(getCookie("admin_name") || "");
      setUserRole(role);
      setUserName(name);
      setChecking(false);
    }
  }, [loc, router, isLoginPage]);

  const handleLogout = () => {
    document.cookie = "admin_session=; path=/; max-age=0";
    document.cookie = "admin_role=; path=/; max-age=0";
    document.cookie = "admin_name=; path=/; max-age=0";
    router.push(`/${loc}/admin`);
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-soft">
        {isRtl ? "جاري التحقق..." : "Verifying..."}
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-soft">
        {isRtl ? "جاري التحقق..." : "Verifying..."}
      </div>
    );
  }

  const canManageUsers = userRole === "super_admin" || userRole === "admin";

  const navItems = [
    { key: "admin.dashboard", href: `/${loc}/admin/dashboard`, icon: FiHome },
    { key: "admin.leads", href: `/${loc}/admin/leads`, icon: FiUsers },
    { key: "admin.payments", href: `/${loc}/admin/payments`, icon: FiCreditCard },
    { key: "admin.services", href: `/${loc}/admin/services`, icon: FiGrid },
    { key: "admin.casestudies", href: `/${loc}/admin/case-studies`, icon: FiBook },
    { key: "admin.blog", href: `/${loc}/admin/blog`, icon: FiFileText },
    ...(canManageUsers ? [{ key: "admin.users" as const, href: `/${loc}/admin/users`, icon: FiShield }] : []),
  ];

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="min-h-screen flex">
      <aside className="w-64 bg-dark-card border-l border-accent/10 p-5 hidden md:flex flex-col">
        <Link href={`/${loc}`} className="text-xl font-bold gradient-text mb-1 block">
          ScaleMind
        </Link>
        {userName && (
          <div className="mb-6 text-xs text-gray-soft">
            <p className="truncate">{userName}</p>
            <span className="text-accent/80">{userRole.replace("_", " ")}</span>
          </div>
        )}
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all ${
                  isActive
                    ? "bg-accent/10 text-accent"
                    : "text-gray-soft hover:bg-accent/5 hover:text-accent"
                }`}
              >
                <item.icon size={18} />
                {t(item.key)}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all"
        >
          <FiLogOut size={18} />
          {t("admin.logout")}
        </button>
      </aside>

      <div className="flex-1 min-h-screen">
        <header className="bg-dark-card border-b border-accent/10 px-6 py-4 flex items-center justify-between md:hidden">
          <Link href={`/${loc}`} className="text-lg font-bold gradient-text">
            ScaleMind
          </Link>
          <button
            onClick={handleLogout}
            className="text-sm text-red-400 flex items-center gap-1"
          >
            <FiLogOut size={16} />
            {t("admin.logout")}
          </button>
        </header>
        <div className="p-6">
          <nav className="flex gap-2 mb-6 overflow-x-auto md:hidden pb-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? "bg-accent/10 text-accent"
                      : "text-gray-soft bg-dark-card hover:text-accent"
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>
          {children}
        </div>
      </div>
    </div>
  );
}
