---
postSlug: pyckamil-skyfall-macos-computer-use-agent
lang: ar
title: "PycKamil/skyfall: وكيل حاسوبي محلي لأجهزة macOS"
excerpt: "وكيل حاسوبي محلي لنظام macOS مدعوم بواسطة Gemma و Apple Core AI، مصمم لفهم شاشتك واقترح إجراءات بشكل خاص."
date: 2027-01-01T15:52:52.253Z
shift: tool
category: tool
readingTime: 3
cover: /covers/pyckamil-skyfall-macos-computer-use-agent.png
featured: true
tags: ["macos", "agent", "privacy", "opensource", "apple-silicon"]
tldr:
  - "Skyfall هو وكيل حاسوبي محلي لنظام macOS يقرأ شاشتك ويخطط للإجراءات محلياً."
  - "يعتمد على Apple Core AI ونماذج مثل Gemma، ويتم تشغيله بالكامل على الجهاز دون استدلال سحابي."
  - "البرنامج في مرحلة ألفا ويتطلب حالياً إعداداً على أجهزة Apple Silicon التي تعمل بنظام macOS."
whyItMatters: "يمثل Skyfall توجهاً متنامياً نحو وكلاء سطح المكتب المحليين بالكامل والمحافظين على الخصوصية، والذي يزيل الاعتماد على البيانات السحابية من خلال الاستفادة من الأجهزة المتخصصة مثل Apple Neural Engine."
sourceName: "GitHub"
sourceUrl: https://github.com/PycKamil/skyfall
sources:
  - label: "GitHub Repository"
    url: https://github.com/PycKamil/skyfall
  - label: "Official Website"
    url: https://skyfallmac.github.io
toolMeta:
  pricing: open-source
  difficulty: advanced
  bestFor: "أتمتة سطح المكتب المحلي لنظام macOS ووكلاء الشاشة المرتكزة على الخصوصية"
  demoUrl: https://skyfallmac.github.io
  repoUrl: https://github.com/PycKamil/skyfall
---
## نظرة عامة على Skyfall

سكاي فال (Skyfall) هو وكيل حاسوبي مفتوح المصدر ومحلي الصنع مخصص لنظام macOS. يقع في شريط القوائم، مما يسمح للمستخدمين كتابة أو التحدث بالطلبات، ومراجعة الإجراءات المقترحة، وتنفيذ الأتمتة على سطح المكتب دون إرسال إطارات الشاشة أو النصوص أو الأوامر إلى السحابة.

## البنية والتشغيل المحلي

يعمل الوكيل بالكامل على الجهاز عن طريق تنفيذ التخطيط وفهم الشاشة من خلال نماذج مثبتة محلياً على Apple Silicon. وهو يستفيد من دعم LiteRT-LM و Apple Core AI، مشغلاً نماذج مثل Gemma على محرك Apple Neural Engine. يساعد الربط البصري (Vision grounding) في عناصر واجهة المستخدم التي لا تستطيع شجيرات إمكانية الوصول القياسية كشفها، بينما يمكن التعامل مع المدخلات الصوتية الاختيارية عبر نماذج محلية مثل Parakeet TDT أو SpeechAnalyzer من Apple.

## ضوابط الخصوصية والأمان

At7daf التصميم الخاصة بـ Skyfall ترفض صراحة نقاط نهاية الاستدلال المستضافة لحماية خصوصية المستخدم. تشمل آليات الأمان الرئيسية ما يلي:
- **الإذن الصريح:** يطالب Skyfall المستخدمين قبل اتخاذ أي إجراء في التطبيق، مقدماً خيارات مثل السماح مرة واحدة، السماح دائمًا، أو إظهار لي فقط.
- **فحوصات الإجراءات غير القابلة للتراجع:** يؤكد النظام دائماً على الإجراءات عالية المخاطر أو التي لا رجعة فيها قبل المتابعة.
- **حلقة الاتصال المحلية (Local Loopback):** لا تلمس مدخلات النموذج الخدمات المستضافة مطلقاً بعد تنزيلات النموذج الأولية.

## الدروس المستفادة للمطورين

- **تحذير مرحلة ألفا:** يعمل Skyfall حالياً على الإصدارات الليلية (nightly builds) لدعم LiteRT-LM و Apple Core AI، مما يعني أنه يجب على المطورين توقع الأخطاء والتغييرات الجذرية.
- **تنزيلات النموذج:** يقوم الإعداد الأولي بتنزيل الأصول المطلوبة، مثل نموذج Gemma Core AI (حوالي ٣.٢ جيجابايت) ونماذج الصوت الاختيارية، باستخدام التحقق من المجموع التفقدي المقفل وفحص مساحة القرص.
- **التثبيت:** متاح عبر نصوص البناء اليدوية أو تثبيت Homebrew cask لإعدادات macOS المتوافقة.
