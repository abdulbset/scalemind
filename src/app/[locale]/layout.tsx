import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Locale } from "@/lib/i18n";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale as Locale;

  return (
    <>
      <Navbar locale={loc} />
      <main className="min-h-screen pt-16 md:pt-20">{children}</main>
      <Footer locale={loc} />
      <WhatsAppButton locale={loc} />
    </>
  );
}
