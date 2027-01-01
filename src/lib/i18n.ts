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
  partOfBrand: string;
  visitMainSite: string;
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
    openLink: string;
    tryDemo: string;
    viewRepo: string;
    readerMode: string;
    exitReaderMode: string;
    clearAll: string;
    installApp: string;
    backHome: string;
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
    featuredLabel: string;
    latestSidebarTitle: string;
    latestTitle: string;
    emptyFilter: string;
  };
  article: {
    tldr: string;
    whyItMatters: string;
    toc: string;
    references: string;
    toolCardTitle: string;
    pricingLabel: string;
    difficultyLabel: string;
    bestForLabel: string;
    minRead: string;
    relatedTitle: string;
    prevPost: string;
    nextPost: string;
    switchLang: string;
    byLabel: string;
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
  };
  aboutPage: {
    title: string;
    subtitle: string;
    missionTitle: string;
    missionBody: string;
    teamTitle: string;
    teamSubtitle: string;
    editionsTitle: string;
    contactTitle: string;
    contactBody: string;
  };
  footer: {
    note: string;
    rssFeeds: string;
    rights: string;
  };
  projectCta: {
    eyebrow: string;
    title: string;
    desc: string;
    button: string;
  };
}

export const DICT: Record<Lang, Dictionary> = {
  en: {
    brandTagline: 'AI & Technology',
    partOfBrand: 'Part of Artech',
    visitMainSite: 'Visit Artech',
    siteDescription:
      'AI, software, and technology news by Aram Azarm & Artech — serving Erbil, Kurdistan Region, and Iraq in four languages.',
    nav: {
      briefing: 'Latest',
      tools: 'Tools',
      archive: 'Archive',
      saved: 'Saved',
      about: 'About',
    },
    actions: {
      search: 'Search',
      searchPlaceholder: 'Search stories, tools, topics...',
      searchEmpty: 'No matching articles found.',
      searchHint: 'Esc to close',
      themeDark: 'Dark theme',
      themeLight: 'Light theme',
      bookmark: 'Save',
      bookmarked: 'Saved',
      readMore: 'Read article',
      copyLink: 'Copy link',
      copied: 'Copied',
      share: 'Share',
      openLink: 'Visit link',
      tryDemo: 'Official website',
      viewRepo: 'View on GitHub',
      readerMode: 'Focus',
      exitReaderMode: 'Exit focus',
      clearAll: 'Clear all',
      installApp: 'Install app',
      backHome: 'All stories',
    },
    categories: {
      all: 'All',
      model: 'Models',
      tool: 'Tools',
      research: 'Research',
      ecosystem: 'Industry',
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
      featuredLabel: 'Featured',
      latestSidebarTitle: 'Editors’ Picks',
      latestTitle: 'Latest Stories',
      emptyFilter: 'No stories in this section yet.',
    },
    article: {
      tldr: 'Key Takeaways',
      whyItMatters: 'Why It Matters',
      toc: 'In This Article',
      references: 'References',
      toolCardTitle: 'At a Glance',
      pricingLabel: 'License',
      difficultyLabel: 'Level',
      bestForLabel: 'Best For',
      minRead: 'min read',
      relatedTitle: 'More from Artech News',
      prevPost: 'Previous',
      nextPost: 'Next',
      switchLang: 'Read in',
      byLabel: 'By',
    },
    archive: {
      title: 'Archive',
      subtitle: 'Browse every story, research note, and tool review published on Artech News.',
      totalPosts: 'articles',
      noResults: 'No articles found in this category.',
    },
    toolsPage: {
      title: 'Tools & Software',
      subtitle: 'Selected AI applications, libraries, and open-source projects worth exploring.',
      empty: 'No tools match this filter yet.',
    },
    savedPage: {
      title: 'Saved Articles',
      subtitle: 'Stories you bookmarked to read or revisit anytime.',
      emptyTitle: 'Your reading list is empty',
      emptyDesc: 'Tap the bookmark icon on any article to keep it here for later.',
      exploreBtn: 'Browse latest stories',
    },
    aboutPage: {
      title: 'About Artech News',
      subtitle: 'The official AI and technology publication of Artech — published in four languages.',
      missionTitle: 'What we cover',
      missionBody:
        'Artech News focuses on developments that genuinely matter to builders, researchers, and curious readers. We cut through noise to bring clear briefings on model releases, scientific papers, industry shifts, and practical tools across English, Persian, Arabic, and Sorani Kurdish.',
      teamTitle: 'Editor & Publisher',
      teamSubtitle: 'Published by Aram Azarm as part of Artech (artech-ict.com).',
      editionsTitle: 'Editions & RSS',
      contactTitle: 'Part of Artech',
      contactBody: 'Artech News is an official division and publication of the Artech brand and main website.',
    },
    footer: {
      note: 'An official publication of Artech (artech-ict.com) covering AI, research, and emerging software.',
      rssFeeds: 'RSS',
      rights: 'Artech',
    },
    projectCta: {
      eyebrow: 'Work with Artech · Erbil, Kurdistan & Iraq',
      title: 'Building an AI product, website, or automation project?',
      desc: 'Partner directly with Aram Azarm and Artech for custom software, web platforms, and practical AI solutions tailored to businesses in Erbil, Kurdistan Region, and Iraq.',
      button: 'Start a project on artech-ict.com',
    },
  },

  fa: {
    brandTagline: 'هوش مصنوعی و فناوری',
    partOfBrand: 'بخشی از برند Artech',
    visitMainSite: 'وب‌سایت اصلی Artech',
    siteDescription:
      'اخبار هوش مصنوعی، فناوری و نرم‌افزار توسط Aram Azarm و Artech — اربیل، اقلیم کردستان و عراق به چهار زبان.',
    nav: {
      briefing: 'تازه‌ها',
      tools: 'ابزارها',
      archive: 'آرشیو',
      saved: 'ذخیره‌ها',
      about: 'درباره ما',
    },
    actions: {
      search: 'جست‌وجو',
      searchPlaceholder: 'جست‌وجوی مقالات، ابزارها و موضوعات...',
      searchEmpty: 'مقاله‌ای با این عبارت پیدا نشد.',
      searchHint: 'برای بستن Esc',
      themeDark: 'تم شب',
      themeLight: 'تم روز',
      bookmark: 'ذخیره',
      bookmarked: 'ذخیره شد',
      readMore: 'مطالعه مقاله',
      copyLink: 'کپی لینک',
      copied: 'کپی شد',
      share: 'اشتراک‌گذاری',
      openLink: 'مشاهده لینک',
      tryDemo: 'وب‌سایت رسمی',
      viewRepo: 'صفحه GitHub',
      readerMode: 'تمرکز',
      exitReaderMode: 'خروج',
      clearAll: 'پاک‌کردن همه',
      installApp: 'نصب اپ',
      backHome: 'همه مطالب',
    },
    categories: {
      all: 'همه',
      model: 'مدل‌ها',
      tool: 'ابزارها',
      research: 'پژوهش',
      ecosystem: 'صنعت',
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
      featuredLabel: 'برگزیده',
      latestSidebarTitle: 'انتخاب تحریریه',
      latestTitle: 'آخرین مطالب',
      emptyFilter: 'هنوز مطلبی در این بخش منتشر نشده است.',
    },
    article: {
      tldr: 'نکات کلیدی',
      whyItMatters: 'چرا مهم است؟',
      toc: 'در این مقاله',
      references: 'منابع و ارجاعات',
      toolCardTitle: 'در یک نگاه',
      pricingLabel: 'مجوز',
      difficultyLabel: 'سطح',
      bestForLabel: 'مناسب برای',
      minRead: 'دقیقه مطالعه',
      relatedTitle: 'مطالب دیگر Artech News',
      prevPost: 'قبلی',
      nextPost: 'بعدی',
      switchLang: 'مطالعه به زبان',
      byLabel: 'نویسنده:',
    },
    archive: {
      title: 'آرشیو',
      subtitle: 'مرور همه گزارش‌ها، یادداشت‌های پژوهشی و معرفی ابزارهای منتشرشده در Artech News.',
      totalPosts: 'مطلب',
      noResults: 'مطلبی در این دسته پیدا نشد.',
    },
    toolsPage: {
      title: 'ابزارها و نرم‌افزارها',
      subtitle: 'گزیده‌ای از اپلیکیشن‌ها، کتابخانه‌ها و پروژه‌های متن‌باز کاربردی در دنیای هوش مصنوعی.',
      empty: 'هنوز ابزاری در این فیلتر ثبت نشده است.',
    },
    savedPage: {
      title: 'مطالب ذخیره‌شده',
      subtitle: 'مقاله‌ها و ابزارهایی که برای مطالعه بعدی نشانه‌گذاری کرده‌اید.',
      emptyTitle: 'فهرست مطالعه شما خالی است',
      emptyDesc: 'روی آیکون ذخیره در هر مقاله کلیک کنید تا همیشه اینجا در دسترس باشد.',
      exploreBtn: 'مشاهده تازه‌ها',
    },
    aboutPage: {
      title: 'درباره Artech News',
      subtitle: 'رسانه رسمی هوش مصنوعی و فناوری مجموعه Artech — منتشرشده به چهار زبان.',
      missionTitle: 'چه چیزهایی را پوشش می‌دهیم؟',
      missionBody:
        'Artech News بر تحولاتی تمرکز دارد که واقعاً برای برنامه‌نویسان، پژوهشگران و علاقه‌مندان به فناوری اهمیت دارند. به‌دور از هیاهو، گزارش‌های گزیده‌ای از مدل‌های جدید، مقالات علمی، تغییرات صنعت و ابزارهای کاربردی را به فارسی، انگلیسی، عربی و کوردی سورانی منتشر می‌کنیم.',
      teamTitle: 'سردبیر و ناشر',
      teamSubtitle: 'منتشرشده توسط Aram Azarm به‌عنوان بخشی از برند Artech (artech-ict.com).',
      editionsTitle: 'نسخه‌ها و RSS',
      contactTitle: 'بخشی از برند Artech',
      contactBody: 'Artech News زیرمجموعه و رسانه رسمی برند و وب‌سایت Artech است.',
    },
    footer: {
      note: 'رسانه رسمی مجموعه Artech (artech-ict.com) در حوزه هوش مصنوعی، پژوهش و نرم‌افزار.',
      rssFeeds: 'RSS',
      rights: 'Artech',
    },
    projectCta: {
      eyebrow: 'همکاری با Artech · اربیل، کردستان و عراق',
      title: 'برای پروژه وب، نرم‌افزار یا اتوماسیون هوش مصنوعی برنامه‌ریزی می‌کنید؟',
      desc: 'با Aram Azarm و مجموعه Artech برای طراحی وب‌سایت، نرم‌افزار اختصاصی و پیاده‌سازی راهکارهای کاربردی AI در اربیل، اقلیم کردستان و عراق در تماس باشید.',
      button: 'شروع پروژه در artech-ict.com',
    },
  },

  ar: {
    brandTagline: 'الذكاء الاصطناعي والتقنية',
    partOfBrand: 'جزء من Artech',
    visitMainSite: 'موقع Artech الرئيسي',
    siteDescription:
      'أخبار الذكاء الاصطناعي والبرمجيات والتقنية بإشراف Aram Azarm و Artech — أربيل، إقليم كردستان والعراق بأربع لغات.',
    nav: {
      briefing: 'الأحدث',
      tools: 'الأدوات',
      archive: 'الأرشيف',
      saved: 'المحفوظات',
      about: 'من نحن',
    },
    actions: {
      search: 'بحث',
      searchPlaceholder: 'ابحث في المقالات والأدوات والمواضيع...',
      searchEmpty: 'لم يتم العثور على نتائج مطابقة.',
      searchHint: 'اضغط Esc للإغلاق',
      themeDark: 'الوضع الليلي',
      themeLight: 'الوضع النهاري',
      bookmark: 'حفظ',
      bookmarked: 'محفوظ',
      readMore: 'قراءة المقال',
      copyLink: 'نسخ الرابط',
      copied: 'تم النسخ',
      share: 'مشاركة',
      openLink: 'فتح الرابط',
      tryDemo: 'الموقع الرسمي',
      viewRepo: 'صفحة GitHub',
      readerMode: 'تركيز',
      exitReaderMode: 'خروج',
      clearAll: 'مسح الكل',
      installApp: 'تثبيت التطبيق',
      backHome: 'كل المقالات',
    },
    categories: {
      all: 'الكل',
      model: 'النماذج',
      tool: 'الأدوات',
      research: 'الأبحاث',
      ecosystem: 'الصناعة',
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
      featuredLabel: 'مختار',
      latestSidebarTitle: 'اختيارات التحرير',
      latestTitle: 'أحدث المقالات',
      emptyFilter: 'لا توجد مقالات في هذا القسم حالياً.',
    },
    article: {
      tldr: 'أبرز النقاط',
      whyItMatters: 'لماذا هذا مهم؟',
      toc: 'في هذا المقال',
      references: 'المراجع',
      toolCardTitle: 'لمحة سريعة',
      pricingLabel: 'الترخيص',
      difficultyLabel: 'المستوى',
      bestForLabel: 'الأفضل لـ',
      minRead: 'دقيقة قراءة',
      relatedTitle: 'المزيد من Artech News',
      prevPost: 'السابق',
      nextPost: 'التالي',
      switchLang: 'اقرأ باللغة',
      byLabel: 'بقلم',
    },
    archive: {
      title: 'الأرشيف',
      subtitle: 'تصفح جميع المقالات والتقارير البحثية ومراجعات الأدوات في Artech News.',
      totalPosts: 'مقال',
      noResults: 'لا توجد مقالات في هذا القسم.',
    },
    toolsPage: {
      title: 'الأدوات والبرمجيات',
      subtitle: 'مجموعة مختارة من تطبيقات الذكاء الاصطناعي والمشاريع مفتوحة المصدر الجديرة بالتجربة.',
      empty: 'لا توجد أدوات تطابق هذا الفلتر حالياً.',
    },
    savedPage: {
      title: 'المقالات المحفوظة',
      subtitle: 'المقالات والأدوات التي حفظتها للرجوع إليها لاحقاً.',
      emptyTitle: 'قائمة القراءة فارغة',
      emptyDesc: 'اضغط على أيقونة الحفظ في أي مقال لإضافته هنا.',
      exploreBtn: 'تصفح الأحدث',
    },
    aboutPage: {
      title: 'حول Artech News',
      subtitle: 'المنصة الرسمية لأخبار الذكاء الاصطناعي والتقنية التابعة لـ Artech بأربع لغات.',
      missionTitle: 'ما الذي نغطيه',
      missionBody:
        'يركّز Artech News على التطورات التي تهمّ المطورين والباحثين والقراء المهتمين بالتقنية. نبتعد عن الضجيج لنقدم تقارير رصينة حول النماذج الجديدة والأبحاث العلمية وتحولات الصناعة والأدوات العملية بالعربية والإنجليزية والفارسية والكردية السورانية.',
      teamTitle: 'المحرر والناشر',
      teamSubtitle: 'يُصدره Aram Azarm كجزء من علامة Artech وموقعها (artech-ict.com).',
      editionsTitle: 'النسخ و RSS',
      contactTitle: 'جزء من Artech',
      contactBody: 'Artech News منصة رسمية تابعة للعلامة التجارية والموقع الرئيسي لـ Artech.',
    },
    footer: {
      note: 'المنصة الرسمية التابعة لـ Artech (artech-ict.com) لتغطية الذكاء الاصطناعي والأبحاث والبرمجيات.',
      rssFeeds: 'RSS',
      rights: 'Artech',
    },
    projectCta: {
      eyebrow: 'تعاون مع Artech · أربيل، كردستان والعراق',
      title: 'هل تخطط لمشروع موقع أو نظام برمجي أو أتمتة بالذكاء الاصطناعي؟',
      desc: 'تواصل مباشرة مع Aram Azarm عبر Artech لتطوير المواقع والتطبيقات وحلول الذكاء الاصطناعي العملية في أربيل وإقليم كردستان والعراق.',
      button: 'ابدأ مشروعك عبر artech-ict.com',
    },
  },

  ckb: {
    brandTagline: 'ژیری دەستکرد و تەکنەلۆجیا',
    partOfBrand: 'بەشێک لە Artech',
    visitMainSite: 'ماڵپەڕی سەرەکی Artech',
    siteDescription:
      'هەواڵەکانی ژیری دەستکرد، نەرمەکاڵا و تەکنەلۆجیا لەلایەن Aram Azarm و Artech — هەولێر، هەرێمی کوردستان و عێراق.',
    nav: {
      briefing: 'نوێترین',
      tools: 'ئامرازەکان',
      archive: 'ئەرشیف',
      saved: 'پاشەکەوتکراو',
      about: 'دەربارە',
    },
    actions: {
      search: 'گەڕان',
      searchPlaceholder: 'گەڕان لە بابەت و ئامرازەکاندا...',
      searchEmpty: 'هیچ بابەتێک نەدۆزرایەوە.',
      searchHint: 'بۆ داخستن Esc',
      themeDark: 'دۆخی شەو',
      themeLight: 'دۆخی ڕۆژ',
      bookmark: 'پاشەکەوت',
      bookmarked: 'پاشەکەوت کرا',
      readMore: 'خوێندنەوە',
      copyLink: 'کۆپیکردنی بەستەر',
      copied: 'کۆپی کرا',
      share: 'هاوبەشکردن',
      openLink: 'کردنەوەی بەستەر',
      tryDemo: 'ماڵپەڕی فەرمی',
      viewRepo: 'پەڕەی GitHub',
      readerMode: 'تەرکیز',
      exitReaderMode: 'دەرچوون',
      clearAll: 'سڕینەوەی هەموو',
      installApp: 'دامەزراندنی ئەپ',
      backHome: 'هەموو بابەتەکان',
    },
    categories: {
      all: 'هەموو',
      model: 'مۆدێلەکان',
      tool: 'ئامرازەکان',
      research: 'توێژینەوە',
      ecosystem: 'پیشەسازی',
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
      featuredLabel: 'هەڵبژێردراو',
      latestSidebarTitle: 'هەڵبژاردەی سەرنووسەر',
      latestTitle: 'دواین بابەتەکان',
      emptyFilter: 'هێشتا هیچ بابەتێک لەم بەشەدا نییە.',
    },
    article: {
      tldr: 'خاڵە سەرەکییەکان',
      whyItMatters: 'بۆچی گرنگە؟',
      toc: 'لەم بابەتەدا',
      references: 'سەرچاوەکان',
      toolCardTitle: 'لە نیگایەکدا',
      pricingLabel: 'مۆڵەت',
      difficultyLabel: 'ئاست',
      bestForLabel: 'باشترینە بۆ',
      minRead: 'خولەک خوێندنەوە',
      relatedTitle: 'بابەتی تر لە Artech News',
      prevPost: 'پێشوو',
      nextPost: 'دواتر',
      switchLang: 'خوێندنەوە بە',
      byLabel: 'نووسین:',
    },
    archive: {
      title: 'ئەرشیف',
      subtitle: 'بینینی هەموو ڕاپۆرت، توێژینەوە و ناساندنی ئامرازەکانی Artech News.',
      totalPosts: 'بابەت',
      noResults: 'هیچ بابەتێک لەم بەشەدا نەدۆزرایەوە.',
    },
    toolsPage: {
      title: 'ئامراز و نەرمەکاڵاکان',
      subtitle: 'هەڵبژاردەیەک لە ئەپ، کتێبخانە و پڕۆژە سەرچاوەکراوە بەسوودەکانی ژیری دەستکرد.',
      empty: 'هیچ ئامرازێک لەم فلتەرەدا نەدۆزرایەوە.',
    },
    savedPage: {
      title: 'بابەتە پاشەکەوتکراوەکان',
      subtitle: 'ئەو بابەت و ئامرازانەی بۆ خوێندنەوەی دواتر هەڵتگرتوون.',
      emptyTitle: 'لیستی خوێندنەوەت بەتاڵە',
      emptyDesc: 'لەسەر ئایکۆنی پاشەکەوت لە هەر بابەتێک کلیک بکە تا لێرە بمێنێتەوە.',
      exploreBtn: 'بینینی نوێترینەکان',
    },
    aboutPage: {
      title: 'دەربارەی Artech News',
      subtitle: 'پەخشی فەرمی ژیری دەستکرد و تەکنەلۆجیای براندی Artech بە چوار زمان.',
      missionTitle: 'چی دەخەینە ڕوو؟',
      missionBody:
        'Artech News تیشک دەخاتە سەر ئەو پێشکەوتنانەی کە بەڕاستی گرنگن بۆ گەشەپێدەر، توێژەر و خوێنەرانی تەکنەلۆجیا. دوور لە هەڵڵا، ڕاپۆرتی پوخت لەسەر مۆدێلە نوێیەکان، توێژینەوەی زانستی و ئامرازە کردارییەکان بە کوردی سۆرانی، فارسی، عەرەبی و ئینگلیزی بڵاو دەکەینەوە.',
      teamTitle: 'سەرنووسەر و بڵاوکەرەوە',
      teamSubtitle: 'لەلایەن Aram Azarm وەک بەشێک لە براندی Artech (artech-ict.com) بڵاو دەکرێتەوە.',
      editionsTitle: 'وەشانەکان و RSS',
      contactTitle: 'بەشێک لە Artech',
      contactBody: 'Artech News بەش و پەخشی فەرمی براند و ماڵپەڕی سەرەکی Artechە.',
    },
    footer: {
      note: 'پەخشی فەرمی Artech (artech-ict.com) بۆ ژیری دەستکرد، توێژینەوە و نەرمەکاڵای نوێ.',
      rssFeeds: 'RSS',
      rights: 'Artech',
    },
    projectCta: {
      eyebrow: 'هاوکاری لەگەڵ Artech · هەولێر، کوردستان و عێراق',
      title: 'پێویستت بە ماڵپەڕ، نەرمەکاڵا یان پڕۆژەی ژیری دەستکردە؟',
      desc: 'ڕاستەوخۆ لەگەڵ Aram Azarm و Artech کار بکە بۆ دروستکردنی ماڵپەڕ، سیستەمی تایبەت و چارەسەری AI لە هەولێر، هەرێمی کوردستان و عێراق.',
      button: 'دەستپێکردنی پڕۆژە لە artech-ict.com',
    },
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
