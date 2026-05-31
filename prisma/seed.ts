import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.testimonial.deleteMany();
  await prisma.caseStudy.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.paymentRequest.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.service.deleteMany();
  await prisma.admin.deleteMany();

  // Create Services
  await prisma.service.createMany({
    data: [
      {
        titleEn: "AI Image & Video Generation",
        titleAr: "توليد الصور والفيديو بالذكاء الاصطناعي",
        slug: "ai-image-video-generation",
        descriptionEn: "Create stunning visuals, product images, and professional videos using advanced AI tools. Perfect for social media, ads, and brand content.",
        descriptionAr: "أنشئ صوراً وفيديوهات احترافية باستخدام أحدث أدوات الذكاء الاصطناعي. مثالية لوسائل التواصل الاجتماعي والإعلانات والمحتوى التسويقي.",
        benefitsEn: ["High-quality AI-generated visuals", "Fast turnaround time", "Cost-effective production", "Custom brand styles"],
        benefitsAr: ["صور عالية الجودة بتقنية الذكاء الاصطناعي", "وقت تسليم سريع", "إنتاج فعال من حيث التكلفة", "أنماط علامة تجارية مخصصة"],
        icon: "image",
      },
      {
        titleEn: "Marketing Copywriting and Content Creation",
        titleAr: "كتابة المحتوى التسويقي وصناعة المحتوى",
        slug: "ai-content-creation",
        descriptionEn: "AI-powered copywriting and content creation for ads, social media, blogs, and websites. Engaging, persuasive, and optimized for conversions.",
        descriptionAr: "كتابة محتوى تسويقي مدعوم بالذكاء الاصطناعي للإعلانات ووسائل التواصل الاجتماعي والمدونات والمواقع. محتوى جذاب مقنع ومحسّن للتحويل.",
        benefitsEn: ["AI-optimized copywriting", "Multi-platform content", "SEO-friendly articles", "Consistent brand voice"],
        benefitsAr: ["كتابة محتوى محسّنة بالذكاء الاصطناعي", "محتوى لمنصات متعددة", "مقالات متوافقة مع SEO", "صوت علامة تجارية متسق"],
        icon: "edit",
      },
      {
        titleEn: "Paid Ads Management",
        titleAr: "إدارة الإعلانات المدفوعة",
        slug: "paid-ads-management",
        descriptionEn: "Expert management of Facebook, Instagram, Snapchat, Google Ads, and TikTok Ads. Data-driven campaigns with maximum ROI.",
        descriptionAr: "إدارة احترافية لإعلانات فيسبوك، إنستغرام، سناب شات، جوجل، وتيك توك. حملات مبنية على البيانات لتحقيق أقصى عائد استثمار.",
        benefitsEn: ["Multi-platform ad management", "A/B testing & optimization", "Audience targeting & retargeting", "Performance analytics"],
        benefitsAr: ["إدارة إعلانات متعددة المنصات", "اختبار A/B وتحسين مستمر", "استهداف الجمهور وإعادة الاستهداف", "تحليلات الأداء"],
        icon: "ads",
      },
      {
        titleEn: "Marketing Automation",
        titleAr: "أتمتة التسويق",
        slug: "marketing-automation",
        descriptionEn: "Automate your email campaigns, social media posting, lead nurturing, and customer journeys with AI-powered workflows.",
        descriptionAr: "أتمتة حملات البريد الإلكتروني والنشر على وسائل التواصل الاجتماعي ورعاية العملاء المحتملين ومسارات العملاء باستخدام سير عمل ذكي.",
        benefitsEn: ["Automated email sequences", "Smart lead scoring", "Multi-channel automation", "Detailed analytics"],
        benefitsAr: ["تسلسلات بريد إلكتروني آلية", "تسجيل ذكي للعملاء المحتملين", "أتمتة متعددة القنوات", "تحليلات مفصلة"],
        icon: "automation",
      },
      {
        titleEn: "Vibe Coding Websites and Landing Pages",
        titleAr: "برمجة المواقع وصفحات الهبوط بالذكاء الاصطناعي",
        slug: "vibe-coding-websites",
        descriptionEn: "High-converting websites and landing pages built with AI-assisted development. Fast, responsive, and designed for performance.",
        descriptionAr: "مواقع وصفحات هبوط عالية التحويل مطورة بمساعدة الذكاء الاصطناعي. سريعة ومتجاوبة ومصممة للأداء.",
        benefitsEn: ["AI-assisted development", "Responsive design", "SEO-optimized structure", "Fast loading speeds"],
        benefitsAr: ["تطوير بمساعدة الذكاء الاصطناعي", "تصميم متجاوب", "هيكل محسّن لمحركات البحث", "سرعات تحميل عالية"],
        icon: "code",
      },
      {
        titleEn: "Sales Funnels and Lead Generation",
        titleAr: "مسارات التحويل وتوليد العملاء المحتملين",
        slug: "funnels-lead-generation",
        descriptionEn: "Strategic sales funnels designed to capture, nurture, and convert leads into loyal customers. End-to-end funnel optimization.",
        descriptionAr: "مسارات تحويل استراتيجية مصممة لجذب ورعاية وتحويل العملاء المحتملين إلى عملاء مخلصين. تحسين شامل لمسار التحويل.",
        benefitsEn: ["Custom funnel design", "Lead magnet creation", "Conversion optimization", "A/B testing"],
        benefitsAr: ["تصميم مسار تحويل مخصص", "إنشاء مغناطيس العملاء", "تحسين معدل التحويل", "اختبار A/B"],
        icon: "funnel",
      },
      {
        titleEn: "AI Agents and Workflow Automation",
        titleAr: "وكلاء الذكاء الاصطناعي وأتمتة سير العمل",
        slug: "ai-agents-automation",
        descriptionEn: "Custom AI agents and automated workflows that handle customer service, data processing, scheduling, and more.",
        descriptionAr: "وكلاء ذكاء اصطناعي مخصصون وسير عمل مؤتمتة للتعامل مع خدمة العملاء ومعالجة البيانات والجدولة والمزيد.",
        benefitsEn: ["Custom AI agents", "Workflow automation", "24/7 availability", "Scalable solutions"],
        benefitsAr: ["وكلاء ذكاء اصطناعي مخصصون", "أتمتة سير العمل", "توفر على مدار الساعة", "حلول قابلة للتوسع"],
        icon: "agent",
      },
    ],
  });

  // Create Testimonials
  await prisma.testimonial.createMany({
    data: [
      {
        clientName: "أحمد القحطاني",
        company: "شركة التقنية المتقدمة",
        quoteEn: "ScaleMind transformed our digital presence. Our leads increased by 300% in just 3 months.",
        quoteAr: "غيرت ScaleMind حضورنا الرقمي بالكامل. زاد عملاؤنا المحتملون بنسبة 300% في 3 أشهر فقط.",
        rating: 5,
      },
      {
        clientName: "Sarah Al-Otaibi",
        company: "Noora Beauty",
        quoteEn: "The AI content creation has saved us countless hours. Our social media engagement is up 200%.",
        quoteAr: "وفرت علينا صناعة المحتوى بالذكاء الاصطناعي ساعات لا تحصى. تفاعلنا على وسائل التواصل زاد 200%.",
        rating: 5,
      },
      {
        clientName: "Mohammed Al-Saud",
        company: "Saudi Tech Ventures",
        quoteEn: "Professional, innovative, and results-driven. ScaleMind is the best investment we've made.",
        quoteAr: "احترافية وابتكار وتركيز على النتائج. ScaleMind أفضل استثمار قمنا به.",
        rating: 5,
      },
      {
        clientName: "Lina Al-Ghamdi",
        company: "Golden Leaf Trading",
        quoteEn: "Their ad management is exceptional. We saw a 150% ROAS in the first month.",
        quoteAr: "إدارة الإعلانات لديهم استثنائية. حققنا عائد إنفاق إعلاني 150% في الشهر الأول.",
        rating: 5,
      },
      {
        clientName: "Faisal Al-Rashid",
        company: "Future Solutions Co.",
        quoteEn: "The AI agents they built for our customer service are incredible. Response time dropped by 80%.",
        quoteAr: "وكلاء الذكاء الاصطناعي الذين بنوها لخدمة العملاء لدينا رائعون. زمن الرد انخفض بنسبة 80%.",
        rating: 5,
      },
    ],
  });

  // Create Case Studies
  await prisma.caseStudy.createMany({
    data: [
      {
        titleEn: "E-commerce Revenue Growth with AI Ads",
        titleAr: "نمو إيرادات التجارة الإلكترونية بإعلانات الذكاء الاصطناعي",
        slug: "ecommerce-ai-ads-growth",
        clientName: "Souk Arabia",
        industryEn: "E-commerce",
        industryAr: "تجارة إلكترونية",
        challengeEn: "The client was struggling with low ROAS and high customer acquisition costs across multiple platforms.",
        challengeAr: "كان العميل يعاني من انخفاض عائد الإنفاق الإعلاني وارتفاع تكاليف اكتساب العملاء عبر منصات متعددة.",
        solutionEn: "We implemented AI-powered ad optimization across Facebook, Instagram, and Snapchat with automated bidding and audience targeting.",
        solutionAr: "طبقنا تحسين إعلانات مدعوم بالذكاء الاصطناعي عبر فيسبوك وإنستغرام وسناب شات مع عروض أسعار آلية واستهداف دقيق للجمهور.",
        resultsEn: "300% increase in ROAS, 60% reduction in customer acquisition cost, and 200% growth in revenue within 4 months.",
        resultsAr: "زيادة 300% في عائد الإنفاق الإعلاني، انخفاض 60% في تكلفة اكتساب العملاء، ونمو 200% في الإيرادات خلال 4 أشهر.",
      },
      {
        titleEn: "AI Content Strategy for Social Media",
        titleAr: "استراتيجية محتوى ذكية لوسائل التواصل الاجتماعي",
        slug: "ai-content-social-media",
        clientName: "Noora Beauty",
        industryEn: "Beauty & Cosmetics",
        industryAr: "جمال ومستحضرات تجميل",
        challengeEn: "The brand needed consistent, high-quality content for daily posting across 4 social platforms but had limited resources.",
        challengeAr: "احتاجت العلامة التجارية إلى محتوى ثابت وعالي الجودة للنشر اليومي عبر 4 منصات تواصل مع محدودية الموارد.",
        solutionEn: "We deployed an AI content engine that generated images, videos, and copy daily, maintaining brand voice and style.",
        solutionAr: "طبقنا محرك محتوى بالذكاء الاصطناعي يولد صوراً وفيديوهات ونصوصاً يومياً مع الحفاظ على صوت العلامة التجارية وأسلوبها.",
        resultsEn: "200% increase in engagement, 3x more followers in 2 months, and 40% reduction in content production costs.",
        resultsAr: "زيادة 200% في التفاعل، 3 أضعاف المتابعين في شهرين، وانخفاض 40% في تكاليف إنتاج المحتوى.",
      },
      {
        titleEn: "Automated Sales Funnel for Real Estate",
        titleAr: "مسار تحويل آلي للعقارات",
        slug: "automated-funnel-real-estate",
        clientName: "Dar Al-Imara",
        industryEn: "Real Estate",
        industryAr: "عقارات",
        challengeEn: "The real estate company was losing leads due to slow follow-up and manual lead management.",
        challengeAr: "كانت الشركة العقارية تخسر العملاء المحتملين بسبب بطء المتابعة والإدارة اليدوية.",
        solutionEn: "We built an AI-powered automated funnel with instant lead capture, smart qualification, and automated WhatsApp follow-ups.",
        solutionAr: "بنينا مسار تحويل آلي مدعوم بالذكاء الاصطناعي مع التقاط فوري للعملاء وتأهيل ذكي ومتابعة آلية عبر الواتساب.",
        resultsEn: "80% faster lead response, 150% more qualified leads, and 45% increase in closed deals within 3 months.",
        resultsAr: "استجابة أسرع بنسبة 80% للعملاء، زيادة 150% في العملاء المؤهلين، وارتفاع 45% في الصفقات المغلقة خلال 3 أشهر.",
      },
    ],
  });

  // Create Blog Posts
  await prisma.blogPost.createMany({
    data: [
      {
        titleEn: "How AI is Transforming Digital Marketing in 2025",
        titleAr: "كيف يغير الذكاء الاصطناعي التسويق الرقمي في 2025",
        slug: "ai-transforming-digital-marketing-2025",
        excerptEn: "Discover the latest AI trends reshaping digital marketing and how your business can leverage them for growth.",
        excerptAr: "اكتشف أحدث اتجاهات الذكاء الاصطناعي التي تعيد تشكيل التسويق الرقمي وكيف يمكن لعملك الاستفادة منها للنمو.",
        contentEn: "Artificial intelligence is revolutionizing digital marketing at an unprecedented pace.\n\nFrom AI-powered content creation to predictive analytics, businesses that embrace AI are seeing remarkable results.\n\nIn this article, we explore the key AI trends that are defining digital marketing in 2025 and how ScaleMind helps businesses harness these technologies.\n\n1. AI Content Generation\nAI tools can now produce high-quality written content, images, and videos in minutes, saving countless hours and resources.\n\n2. Predictive Analytics\nAI algorithms analyze customer behavior to predict future actions, enabling more targeted and effective campaigns.\n\n3. Automated Ad Optimization\nAI-powered systems automatically adjust ad targeting, bidding, and creative to maximize ROI.\n\n4. Personalized Customer Experiences\nAI enables hyper-personalization at scale, delivering the right message to the right person at the right time.\n\n5. AI Chatbots and Agents\nIntelligent chatbots and AI agents provide 24/7 customer service and lead qualification.\n\nThe future of digital marketing is AI-powered, and the time to start is now.",
        contentAr: "الذكاء الاصطناعي يحدث ثورة في التسويق الرقمي بوتيرة غير مسبوقة.\n\nمن إنشاء المحتوى بالذكاء الاصطناعي إلى التحليلات التنبؤية، الشركات التي تتبنى الذكاء الاصطناعي تحقق نتائج ملحوظة.\n\nفي هذا المقال، نستكشف اتجاهات الذكاء الاصطناعي الرئيسية التي تحدد ملامح التسويق الرقمي في 2025 وكيف تساعد ScaleMind الشركات في تسخير هذه التقنيات.\n\n1. توليد المحتوى بالذكاء الاصطناعي\nأدوات الذكاء الاصطناعي يمكنها الآن إنتاج محتوى مكتوب وصور وفيديوهات عالية الجودة في دقائق، مما يوفر ساعات وموارد لا تُحصى.\n\n2. التحليلات التنبؤية\nخوارزميات الذكاء الاصطناعي تحلل سلوك العملاء للتنبؤ بالإجراءات المستقبلية، مما يتيح حملات أكثر استهدافاً وفعالية.\n\n3. تحسين الإعلانات الآلي\nالأنظمة المدعومة بالذكاء الاصطناعي تضبط تلقائياً استهداف الإعلانات وعروض الأسعار والمحتوى الإبداعي لتعظيم عائد الاستثمار.\n\n4. تجارب العملاء المخصصة\nالذكاء الاصطناعي يتيح تخصيصاً فائقاً على نطاق واسع، لتوصيل الرسالة المناسبة للشخص المناسب في الوقت المناسب.\n\n5. روبوتات المحادثة ووكلاء الذكاء الاصطناعي\nروبوتات المحادثة الذكية ووكلاء الذكاء الاصطناعي يوفرون خدمة عملاء على مدار الساعة وتأهيلاً للعملاء المحتملين.\n\nمستقبل التسويق الرقمي مدعوم بالذكاء الاصطناعي، والوقت المناسب للبدء هو الآن.",
        published: true,
      },
      {
        titleEn: "The Complete Guide to Marketing Automation for Saudi Businesses",
        titleAr: "الدليل الكامل لأتمتة التسويق للشركات السعودية",
        slug: "marketing-automation-guide-saudi",
        excerptEn: "A comprehensive guide to implementing marketing automation that drives real results for businesses in Saudi Arabia.",
        excerptAr: "دليل شامل لتطبيق أتمتة التسويق التي تحقق نتائج حقيقية للشركات في المملكة العربية السعودية.",
        contentEn: "Marketing automation is no longer a luxury - it's a necessity for businesses that want to scale efficiently.\n\nFor Saudi businesses, automation offers unique opportunities to reach customers across multiple channels while saving time and resources.\n\nWhat is Marketing Automation?\nMarketing automation uses software and AI to automate repetitive marketing tasks, allowing you to focus on strategy and growth.\n\nKey Benefits:\n- Save up to 80% of time on manual tasks\n- Increase lead conversion by 50%\n- Improve customer retention\n- Get detailed analytics and insights\n\nHow ScaleMind Helps:\nWe build custom automation workflows tailored to your business needs, from email sequences to multi-channel campaigns.",
        contentAr: "أتمتة التسويق لم تعد رفاهية - إنها ضرورة للشركات التي تريد التوسع بكفاءة.\n\nللشركات السعودية، تقدم الأتمتة فرصاً فريدة للوصول إلى العملاء عبر قنوات متعددة مع توفير الوقت والموارد.\n\nما هي أتمتة التسويق؟\nأتمتة التسويق تستخدم البرمجيات والذكاء الاصطناعي لأتمتة المهام التسويقية المتكررة، مما يتيح لك التركيز على الاستراتيجية والنمو.\n\nالفوائد الرئيسية:\n- وفر حتى 80% من الوقت في المهام اليدوية\n- زد تحويل العملاء المحتملين بنسبة 50%\n- حسّن الاحتفاظ بالعملاء\n- احصل على تحليلات مفصلة ورؤى قيّمة\n\nكيف تساعد ScaleMind:\nنبني سير عمل أتمتة مخصصة تناسب احتياجات عملك، من تسلسلات البريد الإلكتروني إلى الحملات متعددة القنوات.",
        published: true,
      },
    ],
  });

  // Create Admins with roles
  await prisma.admin.createMany({
    data: [
      {
        name: "Super Admin",
        email: "admin@scalemind.ai",
        passwordHash: "admin123",
        role: "super_admin",
      },
      {
        name: "مدير المحتوى",
        email: "editor@scalemind.ai",
        passwordHash: "editor123",
        role: "editor",
      },
      {
        name: "مشاهد",
        email: "viewer@scalemind.ai",
        passwordHash: "viewer123",
        role: "viewer",
      },
    ],
  });

  console.log("Seed data created successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
