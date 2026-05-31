export type Locale = "ar" | "en";

export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

export type TranslationMap = Record<string, Record<Locale, string>>;

export const translations: TranslationMap = {
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.services": { ar: "الخدمات", en: "Services" },
  "nav.portfolio": { ar: "أعمالنا", en: "Portfolio" },
  "nav.about": { ar: "من نحن", en: "About" },
  "nav.pricing": { ar: "الباقات", en: "Pricing" },
  "nav.blog": { ar: "المدونة", en: "Blog" },
  "nav.contact": { ar: "اتصل بنا", en: "Contact" },

  "hero.headline": {
    ar: "نمو ذكي للشركات الحديثة بالذكاء الاصطناعي",
    en: "AI-Powered Growth for Modern Businesses",
  },
  "hero.subheadline": {
    ar: "نبني أنظمة تسويق ذكية، محتوى مدعوم بالذكاء الاصطناعي، مسارات تحويل مؤتمتة، ومواقع عالية التحويل تساعد العلامات التجارية على النمو بسرعة.",
    en: "We build intelligent marketing systems, AI content engines, automated funnels, and high-converting websites that help brands scale faster.",
  },
  "hero.cta.primary": {
    ar: "احجز استشارة استراتيجية",
    en: "Book a Strategy Call",
  },
  "hero.cta.secondary": { ar: "استعرض الخدمات", en: "View Services" },

  "services.title": { ar: "خدماتنا", en: "Our Services" },
  "services.subtitle": {
    ar: "نقدم حلولاً متكاملة مدعومة بالذكاء الاصطناعي لنمو أعمالك",
    en: "Comprehensive AI-powered solutions to grow your business",
  },

  "whyscale.title": { ar: "لماذا ScaleMind؟", en: "Why ScaleMind?" },

  "process.title": {
    ar: "كيف نعمل",
    en: "Our Process",
  },
  "process.discover": { ar: "اكتشاف", en: "Discover" },
  "process.build": { ar: "بناء", en: "Build" },
  "process.launch": { ar: "إطلاق", en: "Launch" },
  "process.optimize": { ar: "تحسين", en: "Optimize" },
  "process.scale": { ar: "توسع", en: "Scale" },

  "testimonials.title": { ar: "ماذا يقول عملاؤنا", en: "Client Testimonials" },
  "casestudies.title": { ar: "دراسات الحالة", en: "Case Studies" },
  "casestudies.cta": { ar: "عرض الكل", en: "View All" },

  "cta.title": {
    ar: "هل أنت مستعد للنمو مع ScaleMind؟",
    en: "Ready to Scale with ScaleMind?",
  },
  "cta.subtitle": {
    ar: "احجز استشارة مجانية الآن واكتشف كيف يمكن للذكاء الاصطناعي أن يغير أعمالك",
    en: "Book a free consultation and discover how AI can transform your business",
  },
  "cta.button": { ar: "احجز استشارتك المجانية", en: "Book Free Consultation" },

  "footer.rights": { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
  "footer.tagline": {
    ar: "نمو مدعوم بالذكاء الاصطناعي",
    en: "AI-Powered Growth",
  },

  "contact.title": { ar: "اتصل بنا", en: "Contact Us" },
  "contact.subtitle": {
    ar: "تواصل معنا لبدء رحلة النمو الرقمي",
    en: "Get in touch to start your digital growth journey",
  },
  "contact.name": { ar: "الاسم الكامل", en: "Full Name" },
  "contact.email": { ar: "البريد الإلكتروني", en: "Email" },
  "contact.phone": { ar: "رقم الجوال أو واتساب", en: "Phone / WhatsApp" },
  "contact.company": { ar: "اسم الشركة", en: "Company Name" },
  "contact.service": { ar: "الخدمة المطلوبة", en: "Service Interested In" },
  "contact.budget": { ar: "الميزانية المتوقعة", en: "Budget Range" },
  "contact.message": { ar: "الرسالة", en: "Message" },
  "contact.submit": { ar: "إرسال", en: "Submit" },
  "contact.success": {
    ar: "شكراً لتواصلك معنا! سنرد عليك قريباً.",
    en: "Thank you for reaching out! We'll get back to you shortly.",
  },
  "contact.placeholder.name": { ar: "أدخل اسمك الكامل", en: "Enter your full name" },
  "contact.placeholder.email": { ar: "أدخل بريدك الإلكتروني", en: "Enter your email" },
  "contact.placeholder.phone": { ar: "أدخل رقم جوالك", en: "Enter your phone number" },
  "contact.placeholder.company": { ar: "اسم الشركة (اختياري)", en: "Company name (optional)" },
  "contact.placeholder.message": { ar: "اكتب رسالتك هنا", en: "Write your message here" },

  "payment.title": { ar: "صفحة الدفع", en: "Payment" },
  "payment.subtitle": {
    ar: "أكمل عملية الدفع لبدء العمل مع ScaleMind",
    en: "Complete your payment to start working with ScaleMind",
  },
  "payment.name": { ar: "الاسم الكامل", en: "Full Name" },
  "payment.email": { ar: "البريد الإلكتروني", en: "Email" },
  "payment.phone": { ar: "رقم الجوال أو واتساب", en: "Phone / WhatsApp" },
  "payment.company": { ar: "اسم الشركة", en: "Company Name" },
  "payment.package": { ar: "الباقة المختارة", en: "Selected Package" },
  "payment.amount": { ar: "المبلغ بالريال السعودي", en: "Amount (SAR)" },
  "payment.method": { ar: "وسيلة الدفع", en: "Payment Method" },
  "payment.notes": { ar: "ملاحظات", en: "Notes" },
  "payment.submit": { ar: "إرسال طلب الدفع", en: "Submit Payment Request" },
  "payment.success": {
    ar: "تم استلام طلب الدفع بنجاح. سيتواصل معك فريقنا قريباً.",
    en: "Your payment request has been received. Our team will contact you shortly.",
  },
  "payment.placeholder.name": { ar: "أدخل اسمك الكامل", en: "Enter your full name" },
  "payment.placeholder.email": { ar: "أدخل بريدك الإلكتروني", en: "Enter your email" },
  "payment.placeholder.phone": { ar: "أدخل رقم جوالك", en: "Enter your phone number" },
  "payment.placeholder.company": { ar: "اسم الشركة (اختياري)", en: "Company name (optional)" },
  "payment.placeholder.notes": { ar: "ملاحظات إضافية (اختياري)", en: "Additional notes (optional)" },

  "pricing.title": { ar: "باقات الأسعار", en: "Pricing Plans" },
  "pricing.subtitle": {
    ar: "اختر الباقة المناسبة لاحتياجات عملك",
    en: "Choose the plan that fits your business needs",
  },
  "pricing.cta.pay": { ar: "ادفع الآن", en: "Pay Now" },
  "pricing.cta.quote": { ar: "اطلب عرض سعر", en: "Request Quote" },
  "pricing.monthly": { ar: "/شهرياً", en: "/month" },
  "pricing.sar": { ar: "ريال", en: "SAR" },

  "about.title": { ar: "من نحن", en: "About Us" },
  "about.subtitle": {
    ar: "وكالة نمو رقمية مدعومة بالذكاء الاصطناعي",
    en: "An AI-Powered Digital Growth Agency",
  },
  "about.mission.title": { ar: "رسالتنا", en: "Our Mission" },
  "about.mission.text": {
    ar: "تمكين الشركات من النمو والتوسع باستخدام أحدث تقنيات الذكاء الاصطناعي في التسويق الرقمي",
    en: "Empowering businesses to grow and scale using the latest AI technologies in digital marketing",
  },
  "about.vision.title": { ar: "رؤيتنا", en: "Our Vision" },
  "about.vision.text": {
    ar: "أن نكون الوكالة الرائدة في المنطقة في تقديم حلول النمو المدعومة بالذكاء الاصطناعي",
    en: "To be the leading agency in the region providing AI-powered growth solutions",
  },

  "portfolio.title": { ar: "أعمالنا", en: "Our Portfolio" },
  "portfolio.subtitle": {
    ar: "نفخر بتقديم أفضل النتائج لعملائنا",
    en: "We pride ourselves on delivering the best results for our clients",
  },

  "blog.title": { ar: "المدونة", en: "Blog" },
  "blog.subtitle": {
    ar: "آخر المقالات والنصائح حول النمو الرقمي والذكاء الاصطناعي",
    en: "Latest articles and tips on digital growth and AI",
  },
  "blog.readmore": { ar: "اقرأ المزيد", en: "Read More" },
  "blog.back": { ar: "عودة إلى المدونة", en: "Back to Blog" },

  "admin.login.title": { ar: "تسجيل دخول المشرفين", en: "Admin Login" },
  "admin.login.email": { ar: "البريد الإلكتروني", en: "Email" },
  "admin.login.password": { ar: "كلمة المرور", en: "Password" },
  "admin.login.submit": { ar: "تسجيل الدخول", en: "Login" },
  "admin.login.error": { ar: "بيانات الدخول غير صحيحة", en: "Invalid credentials" },
  "admin.dashboard": { ar: "لوحة التحكم", en: "Dashboard" },
  "admin.leads": { ar: "العملاء المتوقعون", en: "Leads" },
  "admin.payments": { ar: "طلبات الدفع", en: "Payments" },
  "admin.blog": { ar: "المدونة", en: "Blog" },
  "admin.services": { ar: "الخدمات", en: "Services" },
  "admin.casestudies": { ar: "دراسات الحالة", en: "Case Studies" },
  "admin.users": { ar: "المستخدمين", en: "Users" },
  "admin.logout": { ar: "تسجيل خروج", en: "Logout" },
  "admin.status": { ar: "الحالة", en: "Status" },
  "admin.actions": { ar: "الإجراءات", en: "Actions" },
  "admin.delete": { ar: "حذف", en: "Delete" },
  "admin.edit": { ar: "تعديل", en: "Edit" },
  "admin.create": { ar: "إضافة جديد", en: "Create New" },
  "admin.save": { ar: "حفظ", en: "Save" },
  "admin.update": { ar: "تحديث", en: "Update" },
  "admin.markread": { ar: "تحديد كمقروء", en: "Mark as Read" },
  "admin.approve": { ar: "موافقة", en: "Approve" },
  "admin.reject": { ar: "رفض", en: "Reject" },

  "service.ai-content": { ar: "صناعة المحتوى بالذكاء الاصطناعي", en: "AI Content Creation" },
  "service.ai-video": { ar: "إنتاج الفيديو والصور بالذكاء الاصطناعي", en: "AI Video & Image Production" },
  "service.ads": { ar: "إدارة الإعلانات المدفوعة", en: "Paid Ads Management" },
  "service.automation": { ar: "أتمتة التسويق", en: "Marketing Automation" },
  "service.vibe-coding": { ar: "برمجة المواقع بالذكاء الاصطناعي", en: "Vibe Coding Websites" },
  "service.funnels": { ar: "مسارات التحويل وصفحات الهبوط", en: "Funnels & Landing Pages" },
  "service.agents": { ar: "وكلاء الذكاء الاصطناعي", en: "AI Agents" },

  "whatsapp.message": {
    ar: "مرحبًا ScaleMind أرغب بالاستفسار عن خدماتكم",
    en: "Hello ScaleMind, I want to ask about your services",
  },

  "select.placeholder": { ar: "اختر...", en: "Select..." },
  "select.service.placeholder": { ar: "اختر الخدمة", en: "Select a service" },

  "nav.lang.switch": { ar: "EN", en: "AR" },
};

export function getTranslation(key: string, locale: Locale): string {
  return translations[key]?.[locale] ?? key;
}

export function t(locale: Locale): (key: string) => string {
  return (key: string) => getTranslation(key, locale);
}
