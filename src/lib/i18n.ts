export const LANGS = ['en', 'fa', 'ar', 'ckb'] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'en';

export interface LangMeta {
  code: Lang;
  label: string;
  shortLabel: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  hreflang: string;
  intlLocale: string;
}

export const LANG_META: Record<Lang, LangMeta> = {
  en: {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    nativeName: 'English',
    dir: 'ltr',
    hreflang: 'en',
    intlLocale: 'en-US',
  },
  fa: {
    code: 'fa',
    label: 'Persian',
    shortLabel: 'فا',
    nativeName: 'فارسی',
    dir: 'rtl',
    hreflang: 'fa',
    intlLocale: 'fa-IR',
  },
  ar: {
    code: 'ar',
    label: 'Arabic',
    shortLabel: 'ع',
    nativeName: 'العربية',
    dir: 'rtl',
    hreflang: 'ar',
    intlLocale: 'ar-IQ',
  },
  ckb: {
    code: 'ckb',
    label: 'Sorani Kurdish',
    shortLabel: 'ک',
    nativeName: 'کوردی سۆرانی',
    dir: 'rtl',
    hreflang: 'ckb',
    intlLocale: 'ckb-IQ',
  },
};

export interface Dictionary {
  brandTagline: string;
  siteDescription: string;
  nav: {
    briefing: string;
    tools: string;
    archive: string;
    saved: string;
    about: string;
  };
  actions: {
    search: string;
    searchPlaceholder: string;
    searchEmpty: string;
    searchHint: string;
    themeDark: string;
    themeLight: string;
    bookmark: string;
    bookmarked: string;
    readMore: string;
    copyLink: string;
    copied: string;
    share: string;
    openSource: string;
    tryDemo: string;
    viewRepo: string;
    readerMode: string;
    exitReaderMode: string;
    clearAll: string;
    installApp: string;
    backHome: string;
  };
  status: {
    liveSignal: string;
    updatedLabel: string;
    cadence: string;
    sourcesMonitored: string;
    dispatchesCount: string;
  };
  shifts: {
    news: string;
    tool: string;
  };
  categories: {
    all: string;
    model: string;
    tool: string;
    research: string;
    ecosystem: string;
  };
  pricing: {
    all: string;
    'open-source': string;
    free: string;
    freemium: string;
    paid: string;
  };
  difficulty: {
    beginner: string;
    intermediate: string;
    advanced: string;
  };
  home: {
    leadBadge: string;
    toolSpotlightBadge: string;
    latestTitle: string;
    latestSubtitle: string;
    emptyFilter: string;
    sourcesTitle: string;
    sourcesSubtitle: string;
    rssTitle: string;
    rssDesc: string;
  };
  article: {
    tldr: string;
    whyItMatters: string;
    toc: string;
    primarySources: string;
    verifiedBadge: string;
    toolCardTitle: string;
    pricingLabel: string;
    difficultyLabel: string;
    bestForLabel: string;
    minRead: string;
    relatedTitle: string;
    prevPost: string;
    nextPost: string;
    switchLang: string;
    sourceLabel: string;
  };
  archive: {
    title: string;
    subtitle: string;
    totalPosts: string;
    noResults: string;
  };
  toolsPage: {
    title: string;
    subtitle: string;
    empty: string;
  };
  savedPage: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    exploreBtn: string;
    localNotice: string;
  };
  aboutPage: {
    title: string;
    subtitle: string;
    philosophyTitle: string;
    philosophyBody: string;
    pipelineTitle: string;
    pipelineSteps: { title: string; desc: string }[];
    sourcesTitle: string;
    feedsTitle: string;
  };
  footer: {
    note: string;
    rssFeeds: string;
    rights: string;
  };
  langDetectTitle: string;
  langDetectSubtitle: string;
}

export const DICT: Record<Lang, Dictionary> = {
  en: {
    brandTagline: 'AI Signal Lab',
    siteDescription:
      'Two verified AI dispatches every day — major breakthroughs and practical new tools — distilled with primary sources.',
    nav: {
      briefing: 'Briefing',
      tools: 'Tools',
      archive: 'Archive',
      saved: 'Saved',
      about: 'Methodology',
    },
    actions: {
      search: 'Search',
      searchPlaceholder: 'Search models, tools, papers, tags...',
      searchEmpty: 'No matching dispatches found.',
      searchHint: 'Press Esc to close',
      themeDark: 'Dark mode',
      themeLight: 'Light mode',
      bookmark: 'Save',
      bookmarked: 'Saved',
      readMore: 'Read briefing',
      copyLink: 'Copy link',
      copied: 'Copied!',
      share: 'Share',
      openSource: 'Primary source',
      tryDemo: 'Open official site',
      viewRepo: 'GitHub repo',
      readerMode: 'Focus',
      exitReaderMode: 'Exit focus',
      clearAll: 'Clear all',
      installApp: 'Install app',
      backHome: 'Back to briefing',
    },
    status: {
      liveSignal: 'Signal active',
      updatedLabel: 'Latest',
      cadence: '2 dispatches / day',
      sourcesMonitored: '10 primary feeds',
      dispatchesCount: 'dispatches',
    },
    shifts: {
      news: 'Morning Shift · News',
      tool: 'Evening Shift · Tool',
    },
    categories: {
      all: 'All Signals',
      model: 'Models',
      tool: 'Tools & Apps',
      research: 'Research',
      ecosystem: 'Ecosystem',
    },
    pricing: {
      all: 'All',
      'open-source': 'Open Source',
      free: 'Free',
      freemium: 'Freemium',
      paid: 'Paid',
    },
    difficulty: {
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
    },
    home: {
      leadBadge: 'Lead Signal · Today',
      toolSpotlightBadge: 'Practical Tool Spotlight',
      latestTitle: 'Recent Dispatches',
      latestSubtitle: 'Curated, source-grounded AI coverage — zero filler, zero rewritten hype.',
      emptyFilter: 'No dispatches match this filter yet.',
      sourcesTitle: 'Primary Signal Network',
      sourcesSubtitle: 'Every dispatch traces back to an official blog, repository, paper, or primary announcement.',
      rssTitle: 'Subscribe via RSS',
      rssDesc: 'Dedicated feeds for English, Persian, Arabic, and Sorani Kurdish.',
    },
    article: {
      tldr: '30-Second TL;DR',
      whyItMatters: 'Why It Matters',
      toc: 'On This Page',
      primarySources: 'Verified Primary Sources',
      verifiedBadge: 'Source-checked',
      toolCardTitle: 'Quick Launch · Tool Card',
      pricingLabel: 'License / Price',
      difficultyLabel: 'Setup Level',
      bestForLabel: 'Best For',
      minRead: 'min read',
      relatedTitle: 'Related Signals',
      prevPost: 'Previous dispatch',
      nextPost: 'Next dispatch',
      switchLang: 'Read in another language',
      sourceLabel: 'Source',
    },
    archive: {
      title: 'Signal Archive',
      subtitle: 'Chronological timeline of every Artech News briefing, model launch, paper, and tool.',
      totalPosts: 'total dispatches',
      noResults: 'No dispatches found for the selected category.',
    },
    toolsPage: {
      title: 'Tools & Apps Directory',
      subtitle: 'Practical AI apps, open-source repositories, and workflows tested for real daily utility.',
      empty: 'No tools match this pricing filter yet.',
    },
    savedPage: {
      title: 'My Reading List',
      subtitle: 'Dispatches you bookmarked for later reference.',
      emptyTitle: 'Nothing saved yet',
      emptyDesc: 'Click the bookmark icon on any briefing or tool card to keep it right here.',
      exploreBtn: 'Explore briefings',
      localNotice: 'Stored privately in your browser — no account or database required.',
    },
    aboutPage: {
      title: 'Editorial Methodology',
      subtitle: 'How Artech News filters signal from noise twice every day without a server.',
      philosophyTitle: 'Built to be read daily',
      philosophyBody:
        'Most automated AI blogs simply rewrite trending headlines. Artech News runs a strict two-shift daily editorial pipeline powered by GitHub Actions and Cloudflare Pages: one morning briefing focused on major shifts or research, and one evening spotlight on a practical tool, app, or open-source repository worth trying.',
      pipelineTitle: 'Four-stage automated pipeline',
      pipelineSteps: [
        {
          title: '01 · Primary Source Collection',
          desc: 'Monitors official AI lab blogs, Hugging Face Daily Papers, arXiv, Hacker News, and trending GitHub repositories.',
        },
        {
          title: '02 · Deduplication & Scoring',
          desc: 'Checks history to prevent repeat coverage, then ranks candidates by credibility, novelty, and hands-on utility.',
        },
        {
          title: '03 · Grounded Verification',
          desc: 'Writes an English master briefing strictly from fetched primary content and validates every external URL programmatically.',
        },
        {
          title: '04 · Four-Language Localization',
          desc: 'Adapts the verified briefing into Persian, Arabic, and Sorani Kurdish, commits directly to GitHub, and publishes on Cloudflare Pages.',
        },
      ],
      sourcesTitle: 'Monitored Primary Sources',
      feedsTitle: 'Language RSS Feeds',
    },
    footer: {
      note: 'Zero-server automated AI intelligence hub powered by GitHub Actions & Cloudflare Pages.',
      rssFeeds: 'RSS Feeds',
      rights: 'Artech News · Part of artech-ict.com',
    },
    langDetectTitle: 'Artech News',
    langDetectSubtitle: 'Detecting your language and opening your AI briefing...',
  },

  fa: {
    brandTagline: 'آزمایشگاه سیگنال هوش مصنوعی',
    siteDescription:
      'هر روز دو گزارش مستند هوش مصنوعی — یک تحول مهم و یک ابزار کاربردی جدید — با لینک مستقیم به منابع اصلی.',
    nav: {
      briefing: 'گزارش روز',
      tools: 'ابزارها',
      archive: 'آرشیو',
      saved: 'ذخیره‌شده‌ها',
      about: 'روش کار',
    },
    actions: {
      search: 'جست‌وجو',
      searchPlaceholder: 'جست‌وجوی مدل‌ها، ابزارها، مقالات و برچسب‌ها...',
      searchEmpty: 'موردی با این عبارت پیدا نشد.',
      searchHint: 'برای بستن Esc را بزنید',
      themeDark: 'حالت شب',
      themeLight: 'حالت روز',
      bookmark: 'ذخیره',
      bookmarked: 'ذخیره شد',
      readMore: 'مطالعه کامل',
      copyLink: 'کپی لینک',
      copied: 'کپی شد!',
      share: 'اشتراک‌گذاری',
      openSource: 'منبع اصلی',
      tryDemo: 'باز کردن سایت رسمی',
      viewRepo: 'ریپوی GitHub',
      readerMode: 'تمرکز',
      exitReaderMode: 'خروج از تمرکز',
      clearAll: 'پاک‌کردن همه',
      installApp: 'نصب اپ',
      backHome: 'بازگشت به گزارش روز',
    },
    status: {
      liveSignal: 'سیگنال فعال',
      updatedLabel: 'آخرین آپدیت',
      cadence: '۲ پست در روز',
      sourcesMonitored: '۱۰ منبع معتبر',
      dispatchesCount: 'گزارش',
    },
    shifts: {
      news: 'نوبت صبح · خبر مهم',
      tool: 'نوبت عصر · ابزار کاربردی',
    },
    categories: {
      all: 'همه سیگنال‌ها',
      model: 'مدل‌ها',
      tool: 'ابزارها و اپ‌ها',
      research: 'پژوهش',
      ecosystem: 'اکوسیستم',
    },
    pricing: {
      all: 'همه',
      'open-source': 'متن‌باز',
      free: 'رایگان',
      freemium: 'فریمیوم',
      paid: 'پولی',
    },
    difficulty: {
      beginner: 'ساده',
      intermediate: 'متوسط',
      advanced: 'پیشرفته',
    },
    home: {
      leadBadge: 'سیگنال اصلی امروز',
      toolSpotlightBadge: 'ابزار کاربردی منتخب',
      latestTitle: 'آخرین گزارش‌ها',
      latestSubtitle: 'پوشش گزیده و مستند هوش مصنوعی — بدون حاشیه‌گویی و بازنویسی خبرهای زرد.',
      emptyFilter: 'هنوز گزارشی در این دسته‌بندی ثبت نشده است.',
      sourcesTitle: 'شبکه منابع اصلی',
      sourcesSubtitle: 'هر گزارش مستقیماً به وبلاگ رسمی، ریپوی GitHub، مقاله پژوهشی یا بیانیه اصلی متصل است.',
      rssTitle: 'اشتراک از طریق RSS',
      rssDesc: 'فید اختصاصی برای فارسی، انگلیسی، عربی و کوردی سورانی.',
    },
    article: {
      tldr: 'خلاصه ۳۰ ثانیه‌ای',
      whyItMatters: 'چرا این موضوع مهم است؟',
      toc: 'فهرست مطالب',
      primarySources: 'منابع اصلی و معتبر',
      verifiedBadge: 'بررسی‌شده با منبع',
      toolCardTitle: 'کارت اجرای سریع ابزار',
      pricingLabel: 'مجوز / قیمت',
      difficultyLabel: 'سطح راه‌اندازی',
      bestForLabel: 'مناسب برای',
      minRead: 'دقیقه مطالعه',
      relatedTitle: 'سیگنال‌های مرتبط',
      prevPost: 'گزارش قبلی',
      nextPost: 'گزارش بعدی',
      switchLang: 'مطالعه به زبان دیگر',
      sourceLabel: 'منبع',
    },
    archive: {
      title: 'آرشیو سیگنال‌ها',
      subtitle: 'خط زمانی همه گزارش‌ها، مدل‌های جدید، مقالات و ابزارهای معرفی‌شده در Artech News.',
      totalPosts: 'گزارش کل',
      noResults: 'گزارشی در این دسته‌بندی پیدا نشد.',
    },
    toolsPage: {
      title: 'دایرکتوری ابزارها و اپ‌ها',
      subtitle: 'اپلیکیشن‌ها، پروژه‌های متن‌باز و ورک‌فلوهای هوش مصنوعی که واقعاً ارزش امتحان کردن دارند.',
      empty: 'هنوز ابزاری با این مدل قیمت‌گذاری ثبت نشده است.',
    },
    savedPage: {
      title: 'فهرست مطالعه من',
      subtitle: 'گزارش‌ها و ابزارهایی که برای مراجعه بعدی ذخیره کرده‌اید.',
      emptyTitle: 'هنوز چیزی ذخیره نکرده‌اید',
      emptyDesc: 'روی آیکون ذخیره در هر کارت یا مقاله کلیک کنید تا همیشه اینجا در دسترس باشد.',
      exploreBtn: 'مشاهده گزارش‌ها',
      localNotice: 'به‌صورت خصوصی در مرورگر شما ذخیره می‌شود — بدون نیاز به حساب کاربری یا دیتابیس.',
    },
    aboutPage: {
      title: 'روش کار و شفافیت تحریریه',
      subtitle: 'چطور Artech News بدون سرور و دو بار در روز، سیگنال واقعی را از هیاهو جدا می‌کند.',
      philosophyTitle: 'ساخته‌شده برای مطالعه هرروزه',
      philosophyBody:
        'اکثر سایت‌های خودکار فقط تیترهای ترند را بازنویسی می‌کنند. Artech News با کمک GitHub Actions و Cloudflare Pages در دو نوبت روزانه کار می‌کند: نوبت صبح برای مهم‌ترین تحول یا پژوهش هوش مصنوعی، و نوبت عصر برای معرفی یک ابزار یا پروژه متن‌باز کاربردی.',
      pipelineTitle: 'پایپ‌لاین چهارمرحله‌ای خودکار',
      pipelineSteps: [
        {
          title: '۰۱ · جمع‌آوری از منابع اولیه',
          desc: 'پایش وبلاگ‌های رسمی شرکت‌های AI، مقالات روزانه Hugging Face، arXiv، Hacker News و ریپوهای ترند GitHub.',
        },
        {
          title: '۰۲ · حذف تکرار و امتیازدهی',
          desc: 'بررسی تاریخچه برای جلوگیری از خبر تکراری و امتیازدهی بر اساس اعتبار منبع، تازگی و کاربرد عملی.',
        },
        {
          title: '۰۳ · نگارش مستند و راستی‌آزمایی',
          desc: 'تولید نسخه مرجع انگلیسی فقط بر اساس متن واقعی منابع و اعتبارسنجی خودکار همه لینک‌های خروجی.',
        },
        {
          title: '۰۴ · بومی‌سازی چهارزبانه و انتشار',
          desc: 'ترجمه و بومی‌سازی دقیق به فارسی، عربی و کوردی سورانی، ثبت در گیتهاب و انتشار آنی روی Cloudflare Pages.',
        },
      ],
      sourcesTitle: 'منابع اصلی تحت پایش',
      feedsTitle: 'فیدهای RSS به تفکیک زبان',
    },
    footer: {
      note: 'مرجع هوشمند و بدون سرور هوش مصنوعی — مبتنی بر GitHub Actions و Cloudflare Pages.',
      rssFeeds: 'فیدهای RSS',
      rights: 'Artech News · زیرمجموعه artech-ict.com',
    },
    langDetectTitle: 'Artech News',
    langDetectSubtitle: 'در حال تشخیص زبان مرورگر و باز کردن گزارش روز شما...',
  },

  ar: {
    brandTagline: 'مختبر إشارات الذكاء الاصطناعي',
    siteDescription:
      'تقريران موثّقان يومياً في الذكاء الاصطناعي — أهم التحولات التقنية وأحدث الأدوات العملية — مع روابط مباشرة للمصادر الأصلية.',
    nav: {
      briefing: 'النشرة',
      tools: 'الأدوات',
      archive: 'الأرشيف',
      saved: 'المحفوظات',
      about: 'المنهجية',
    },
    actions: {
      search: 'بحث',
      searchPlaceholder: 'ابحث عن النماذج والأدوات والأبحاث والوسوم...',
      searchEmpty: 'لم يتم العثور على نتائج مطابقة.',
      searchHint: 'اضغط Esc للإغلاق',
      themeDark: 'الوضع الليلي',
      themeLight: 'الوضع النهاري',
      bookmark: 'حفظ',
      bookmarked: 'محفوظ',
      readMore: 'قراءة التقرير',
      copyLink: 'نسخ الرابط',
      copied: 'تم النسخ!',
      share: 'مشاركة',
      openSource: 'المصدر الأصلي',
      tryDemo: 'زيارة الموقع الرسمي',
      viewRepo: 'مستودع GitHub',
      readerMode: 'تركيز',
      exitReaderMode: 'إنهاء التركيز',
      clearAll: 'مسح الكل',
      installApp: 'تثبيت التطبيق',
      backHome: 'العودة إلى النشرة',
    },
    status: {
      liveSignal: 'الإشارة نشطة',
      updatedLabel: 'آخر تحديث',
      cadence: 'منشوران يومياً',
      sourcesMonitored: '10 مصادر موثوقة',
      dispatchesCount: 'تقرير',
    },
    shifts: {
      news: 'نشرة الصباح · خبر رئيسي',
      tool: 'نشرة المساء · أداة عملية',
    },
    categories: {
      all: 'كل الإشارات',
      model: 'نماذج',
      tool: 'أدوات وتطبيقات',
      research: 'أبحاث',
      ecosystem: 'المنظومة',
    },
    pricing: {
      all: 'الكل',
      'open-source': 'مفتوح المصدر',
      free: 'مجاني',
      freemium: 'مجاني جزئياً',
      paid: 'مدفوع',
    },
    difficulty: {
      beginner: 'مبتدئ',
      intermediate: 'متوسط',
      advanced: 'متقدم',
    },
    home: {
      leadBadge: 'الإشارة الرئيسية اليوم',
      toolSpotlightBadge: 'أداة اليوم المختارة',
      latestTitle: 'أحدث التقارير',
      latestSubtitle: 'تغطية منتقاة وموثّقة بالذكاء الاصطناعي — دون حشو أو إعادة صياغة سطحية.',
      emptyFilter: 'لا توجد تقارير في هذا التصنيف بعد.',
      sourcesTitle: 'شبكة المصادر الأصلية',
      sourcesSubtitle: 'كل تقرير يعود مباشرة إلى مدونة رسمية أو مستودع GitHub أو ورقة بحثية معتمدة.',
      rssTitle: 'الاشتراك عبر RSS',
      rssDesc: 'خلاصات مخصصة للعربية والإنجليزية والفارسية والكردية السورانية.',
    },
    article: {
      tldr: 'ملخص في 30 ثانية',
      whyItMatters: 'لماذا هذا مهم؟',
      toc: 'محتويات المقال',
      primarySources: 'المصادر الأصلية الموثّقة',
      verifiedBadge: 'موثّق بالمصدر',
      toolCardTitle: 'بطاقة التشغيل السريع',
      pricingLabel: 'الترخيص / السعر',
      difficultyLabel: 'مستوى الإعداد',
      bestForLabel: 'الأفضل لـ',
      minRead: 'دقيقة قراءة',
      relatedTitle: 'إشارات ذات صلة',
      prevPost: 'التقرير السابق',
      nextPost: 'التقرير التالي',
      switchLang: 'اقرأ بلغة أخرى',
      sourceLabel: 'المصدر',
    },
    archive: {
      title: 'أرشيف الإشارات',
      subtitle: 'خط زمني لجميع نشرات Artech News والنماذج والأبحاث والأدوات.',
      totalPosts: 'إجمالي التقارير',
      noResults: 'لا توجد تقارير ضمن هذا التصنيف.',
    },
    toolsPage: {
      title: 'دليل الأدوات والتطبيقات',
      subtitle: 'تطبيقات ومستودعات مفتوحة المصدر ومسارات عمل عملية تستحق التجربة.',
      empty: 'لا توجد أدوات تطابق هذا الفلتر حالياً.',
    },
    savedPage: {
      title: 'قائمة القراءة الخاصة بي',
      subtitle: 'التقارير والأدوات التي قمت بحفظها للرجوع إليها لاحقاً.',
      emptyTitle: 'لا توجد محفوظات بعد',
      emptyDesc: 'اضغط على أيقونة الحفظ في أي بطاقة أو مقال لإضافته هنا.',
      exploreBtn: 'تصفح النشرات',
      localNotice: 'محفوظة محلياً داخل متصفحك — دون حساب أو قاعدة بيانات.',
    },
    aboutPage: {
      title: 'منهجية التحرير',
      subtitle: 'كيف يفصل Artech News الإشارات المهمة عن الضجيج مرتين يومياً دون خادم.',
      philosophyTitle: 'مصمم ليكون مرجعك اليومي',
      philosophyBody:
        'تكتفي معظم المواقع المؤتمتة بإعادة صياغة العناوين. يعمل Artech News عبر GitHub Actions و Cloudflare Pages في فترتين يومياً: نشرة صباحية لأبرز التطورات أو الأبحاث، ونشرة مسائية لأداة عملية أو مشروع مفتوح المصدر.',
      pipelineTitle: 'خط معالجة مؤتمت من 4 مراحل',
      pipelineSteps: [
        {
          title: '01 · الجمع من المصادر الأولية',
          desc: 'مراقبة مدونات مختبرات الذكاء الاصطناعي الرسمية، Hugging Face Daily Papers، arXiv، Hacker News، ومستودعات GitHub الرائجة.',
        },
        {
          title: '02 · إزالة التكرار والتقييم',
          desc: 'مقارنة السجل لمنع التكرار وترتيب المرشحين حسب الموثوقية والحداثة والفائدة العملية.',
        },
        {
          title: '03 · التحقق والكتابة الموثقة',
          desc: 'إعداد النسخة المرجعية بالإنجليزية من النص الأصلي فقط والتحقق البرمجي من صحة كل رابط.',
        },
        {
          title: '04 · الترجمة والنشر بأربع لغات',
          desc: 'توطين التقرير بدقة إلى العربية والفارسية والكردية السورانية والنشر الفوري على Cloudflare Pages.',
        },
      ],
      sourcesTitle: 'المصادر الأساسية المراقَبة',
      feedsTitle: 'خلاصات RSS حسب اللغة',
    },
    footer: {
      note: 'مركز معلومات ذكاء اصطناعي مؤتمت بلا خادم — يعمل عبر GitHub Actions و Cloudflare Pages.',
      rssFeeds: 'خلاصات RSS',
      rights: 'Artech News · تابع لـ artech-ict.com',
    },
    langDetectTitle: 'Artech News',
    langDetectSubtitle: 'جاري التعرف على لغة المتصفح وفتح النشرة المناسبة...',
  },

  ckb: {
    brandTagline: 'تاقیگەی سیگناڵی ژیری دەستکرد',
    siteDescription:
      'هەموو ڕۆژێک دوو ڕاپۆرتی پشتڕاستکراوی ژیری دەستکرد — گۆڕانکارییە گرنگەکان و ئامرازە بەسوودە نوێیەکان — بە بەستەری ڕاستەوخۆ بۆ سەرچاوەی سەرەکی.',
    nav: {
      briefing: 'ڕاپۆرتی ڕۆژ',
      tools: 'ئامرازەکان',
      archive: 'ئەرشیف',
      saved: 'پاشەکەوتکراوەکان',
      about: 'شێوازی کار',
    },
    actions: {
      search: 'گەڕان',
      searchPlaceholder: 'گەڕان بەدوای مۆدێل، ئامراز، توێژینەوە و تاگەکان...',
      searchEmpty: 'هیچ ئەنجامێک نەدۆزرایەوە.',
      searchHint: 'بۆ داخستن Esc دابگرە',
      themeDark: 'دۆخی شەو',
      themeLight: 'دۆخی ڕۆژ',
      bookmark: 'پاشەکەوت',
      bookmarked: 'پاشەکەوت کرا',
      readMore: 'خوێندنەوەی تەواو',
      copyLink: 'کۆپیکردنی بەستەر',
      copied: 'کۆپی کرا!',
      share: 'هاوبەشکردن',
      openSource: 'سەرچاوەی سەرەکی',
      tryDemo: 'کردنەوەی ماڵپەڕی فەرمی',
      viewRepo: 'ڕیپۆی GitHub',
      readerMode: 'تەرکیز',
      exitReaderMode: 'دەرچوون لە تەرکیز',
      clearAll: 'سڕینەوەی هەموو',
      installApp: 'دامەزراندنی ئەپ',
      backHome: 'گەڕانەوە بۆ ڕاپۆرتی ڕۆژ',
    },
    status: {
      liveSignal: 'سیگناڵ چالاکە',
      updatedLabel: 'دواین نوێکردنەوە',
      cadence: '٢ بابەت لە ڕۆژێکدا',
      sourcesMonitored: '١٠ سەرچاوەی باوەڕپێکراو',
      dispatchesCount: 'ڕاپۆرت',
    },
    shifts: {
      news: 'نۆرەی بەیانی · هەواڵی گرنگ',
      tool: 'نۆرەی ئێوارە · ئامرازی بەسوود',
    },
    categories: {
      all: 'هەموو سیگناڵەکان',
      model: 'مۆدێلەکان',
      tool: 'ئامراز و ئەپ',
      research: 'توێژینەوە',
      ecosystem: 'ئیکۆسیستەم',
    },
    pricing: {
      all: 'هەموو',
      'open-source': 'سەرچاوەکراوە',
      free: 'بەخۆڕایی',
      freemium: 'فریمیەم',
      paid: 'بە پارە',
    },
    difficulty: {
      beginner: 'ئاسان',
      intermediate: 'مامناوەند',
      advanced: 'پێشکەوتوو',
    },
    home: {
      leadBadge: 'سیگناڵی سەرەکی ئەمڕۆ',
      toolSpotlightBadge: 'ئامرازی هەڵبژێردراوی ڕۆژ',
      latestTitle: 'دواین ڕاپۆرتەکان',
      latestSubtitle: 'پوختە و ڕووماڵی باوەڕپێکراوی ژیری دەستکرد — بەبێ دووبارەکردنەوەی هەواڵی ڕووکەش.',
      emptyFilter: 'هێشتا هیچ ڕاپۆرتێک لەم بەشەدا نییە.',
      sourcesTitle: 'تۆڕی سەرچاوە سەرەکییەکان',
      sourcesSubtitle: 'هەموو ڕاپۆرتێک ڕاستەوخۆ دەگەڕێتەوە بۆ بلۆگی فەرمی، ڕیپۆی GitHub، یان توێژینەوەی سەرەکی.',
      rssTitle: 'بەشداربوون لە ڕێگەی RSS',
      rssDesc: 'فیدی تایبەت بۆ کوردی سۆرانی، فارسی، عەرەبی و ئینگلیزی.',
    },
    article: {
      tldr: 'پوختە لە ٣٠ چرکەدا',
      whyItMatters: 'بۆچی ئەمە گرنگە؟',
      toc: 'ناوەڕۆکی بابەت',
      primarySources: 'سەرچاوە سەرەکی و پشتڕاستکراوەکان',
      verifiedBadge: 'بە سەرچاوە پشتڕاستکراوە',
      toolCardTitle: 'کارتی خێرای ئامراز',
      pricingLabel: 'مۆڵەت / نرخ',
      difficultyLabel: 'ئاستی دامەزراندن',
      bestForLabel: 'باشترینە بۆ',
      minRead: 'خولەک خوێندنەوە',
      relatedTitle: 'سیگناڵە پەیوەندیدارەکان',
      prevPost: 'ڕاپۆرتی پێشوو',
      nextPost: 'ڕاپۆرتی دواتر',
      switchLang: 'خوێندنەوە بە زمانێکی تر',
      sourceLabel: 'سەرچاوە',
    },
    archive: {
      title: 'ئەرشیفی سیگناڵەکان',
      subtitle: 'ڕیزبەندی کاتی هەموو ڕاپۆرت، مۆدێل، توێژینەوە و ئامرازەکانی Artech News.',
      totalPosts: 'کۆی ڕاپۆرتەکان',
      noResults: 'هیچ ڕاپۆرتێک لەم پۆلەدا نەدۆزرایەوە.',
    },
    toolsPage: {
      title: 'پێڕستی ئامراز و ئەپەکان',
      subtitle: 'ئەپ، پڕۆژەی سەرچاوەکراوە و شێوازە کردارییەکانی ژیری دەستکرد کە شایەنی تاقیکردنەوەن.',
      empty: 'هیچ ئامرازێک لەم فلتەرەدا نەدۆزرایەوە.',
    },
    savedPage: {
      title: 'لیستی خوێندنەوەی من',
      subtitle: 'ئەو ڕاپۆرت و ئامرازانەی بۆ دواتر پاشەکەوتت کردوون.',
      emptyTitle: 'هێشتا هیچ پاشەکەوت نەکراوە',
      emptyDesc: 'لەسەر ئایکۆنی پاشەکەوت لە هەر کارتێک یان بابەتێک کلیک بکە تا لێرە بمێنێتەوە.',
      exploreBtn: 'بینینی ڕاپۆرتەکان',
      localNotice: 'بە تایبەتی لە ناو وێبگەڕەکەتدا پاشەکەوت دەکرێت — بەبێ هەژمار یان بنکەدراوە.',
    },
    aboutPage: {
      title: 'شێوازی کار و ڕوونی سەرنووسەری',
      subtitle: 'چۆن Artech News بەبێ سێرڤەر ڕۆژی دوو جار سیگناڵی ڕاستەقینە جیا دەکاتەوە.',
      philosophyTitle: 'دروستکراوە بۆ خوێندنەوەی ڕۆژانە',
      philosophyBody:
        'زۆربەی ماڵپەڕە ئۆتۆماتیکییەکان تەنها ناونیشانەکان دووبارە دەنووسنەوە. Artech News بە یارمەتی GitHub Actions و Cloudflare Pages لە دوو نۆرەی ڕۆژانەدا کار دەکات: نۆرەی بەیانی بۆ گۆڕانکاری یان توێژینەوەی گرنگ، و نۆرەی ئێوارە بۆ ئامرازێکی کرداری یان پڕۆژەی سەرچاوەکراوە.',
      pipelineTitle: 'پڕۆسەی ئۆتۆماتیکی چوار قۆناغی',
      pipelineSteps: [
        {
          title: '٠١ · کۆکردنەوە لە سەرچاوە سەرەکییەکان',
          desc: 'چاودێریکردنی بلۆگە فەرمییەکانی AI، Hugging Face Daily Papers، arXiv، Hacker News و ڕیپۆ ترێندەکانی GitHub.',
        },
        {
          title: '٠٢ · لابردنی دووبارەبوونەوە و هەڵسەنگاندن',
          desc: 'پشکنینی مێژوو بۆ ڕێگری لە دووبارەبوونەوە و خاڵدان بەپێی متمانە، نوێبوون و سوودی کرداری.',
        },
        {
          title: '٠٣ · نووسینی پشتڕاستکراو',
          desc: 'نووسینی وەشانی سەرەکی ئینگلیزی تەنها لە دەقی سەرچاوە ڕاستەقینەکان و پشکنینی ئۆتۆماتیکی هەموو بەستەرەکان.',
        },
        {
          title: '٠٤ · وەرگێڕان و بڵاوکردنەوە بە چوار زمان',
          desc: 'وەرگێڕان و گونجاندن بۆ کوردی سۆرانی، فارسی و عەرەبی و بڵاوکردنەوەی خێرا لەسەر Cloudflare Pages.',
        },
      ],
      sourcesTitle: 'سەرچاوە سەرەکییە چاودێریکراوەکان',
      feedsTitle: 'فیدەکانی RSS بەپێی زمان',
    },
    footer: {
      note: 'ناوەندی ئۆتۆماتیکی و بێسێرڤەری ژیری دەستکرد — بە GitHub Actions و Cloudflare Pages.',
      rssFeeds: 'فیدەکانی RSS',
      rights: 'Artech News · بەشێک لە artech-ict.com',
    },
    langDetectTitle: 'Artech News',
    langDetectSubtitle: 'دیاریکردنی زمانی وێبگەڕ و کردنەوەی ڕاپۆرتی ڕۆژ...',
  },
};

export function isValidLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

export function formatDate(date: Date, lang: Lang): string {
  try {
    return new Intl.DateTimeFormat(LANG_META[lang].intlLocale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function formatShortDate(date: Date, lang: Lang): string {
  try {
    return new Intl.DateTimeFormat(LANG_META[lang].intlLocale, {
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return date.toISOString().slice(5, 10);
  }
}

export function getMonthKey(date: Date, lang: Lang): string {
  try {
    return new Intl.DateTimeFormat(LANG_META[lang].intlLocale, {
      year: 'numeric',
      month: 'long',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 7);
  }
}
