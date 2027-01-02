---
postSlug: huggingface-qwen4-harness-adapter-lora
lang: ar
title: "Hugging Face تطلق محول Qwen4 Harness لبرمجة الوكلاء الذكيين"
excerpt: "قدمت Hugging Face محول LoRA harness لنموذج Qwen4-35B-A3B، مما يحسن كفاءة البرمجة القائمة على الوكلاء عبر جميع مستويات التفكير في إطار عمل Pi agent harness."
date: 2027-01-02T12:34:06.883Z
shift: tool
category: tool
readingTime: 4
cover: /covers/huggingface-qwen4-harness-adapter-lora.png
featured: true
tags: ["lora", "qwen4", "agentic-coding", "hugging-face", "reinforcement-learning"]
tldr:
  - "أطلقت Hugging Face نموذج Qwen4-35B-A3B-pi-adapted، وهو محول LoRA harness موحد للبرمجة القائمة على الوكلاء عبر مستويات التفكير low وhigh وxhigh."
  - "يحقق المحول معدل حل بنسبة 69.3% على مقياس SWE-bench Pro Hard مع استهلاك توكنات مخرجات أقل بنسبة 21% عند الجهد العالي مقارنة بالنموذج الأساسي عند الجهد المنخفض."
  - "تم تدريبه باستخدام TRL AsyncGRPOTrainer على مجموعة بيانات UltraTerminal، وهو متاح كأوزان أو ملفات GGUF مدمجة للتشغيل المحلي عبر llama.cpp."
whyItMatters: "يتيح محول LoRA harness الموحد هذا للمطورين تشغيل وكلاء البرمجة المحليين لـ Qwen4-35B-A3B بدقة عالية في تنفيذ المهام مع تقليل استخدام التوكنات وتكاليف الحوسبة بشكل كبير."
sourceName: "Hugging Face Blog"
sourceUrl: https://huggingface.co/blog/qwen4-harness-adapters
sources:
  - label: "Hugging Face Blog"
    url: https://huggingface.co/blog/qwen4-harness-adapters
toolMeta:
  pricing: open-source
  difficulty: intermediate
  bestFor: "المطورون الذين يشغلون وكلاء برمجة الذكاء الاصطناعي المحليين باستخدام Qwen4-35B-A3B وإطار Pi harness."
  demoUrl: https://huggingface.co/blog/qwen4-harness-adapters
---
أطلقت Hugging Face نموذج **Qwen4-35B-A3B-pi-adapted**، وهو محول Low-Rank Adaptation (LoRA) harness موحد تم تصميمه للبرمجة القائمة على الوكلاء عبر مستويات متعددة من جهد التفكير (`low` و`high` و`xhigh`) في إطار عمل Pi agent harness.

## نموذج محول Harness

محولات الـ Harness هي مجموعات صغيرة من الأوزان القابلة للتدريب التي يتم تحديثها عبر التعلم المعزز (RL) مع الحفاظ على نموذج اللغة الكبير (LLM) الأساسي مجمداً. تعمل هذه المحولات مباشرة داخل إطار عمل الوكيل (agent harness)—وهو البيئة التي توفر مطالبات النظام، وأدوات المحطة الطرفية (terminal tools)، وحلقات التنفيذ—وتعلم النماذج كيفية تنفيذ سير العمل متعدد الخطوات بشكل أكثر فاعلية.

استهدفت وصفات المحولات السابقة باستخدام تحسين السياسة النسبية للمجموعة (GRPO) مستويات جهد فردية. ومع ذلك، ونظراً لأن قوالب مطالبات النظام تغير تعليمات الجهد بين المستويات، فشلت المحولات أحادية المستوى في نقل تحسينات الأداء عبر أنماط التفكير المختلفة. يعالج محول Qwen4-35B-A3B harness هذه الفجوة من خلال تثبيت نقل التفكير متعدد المستويات ضمن وحدة محول واحدة.

## مقاييس الأداء الرئيسية

تظهر التقييمات على مقاييس هندسة البرمجيات وخط الأوامر مكاسب كبيرة في كفاءة المخرجات دون التضحية بدقة الحل:

- **محاذاة عالية الدقة:** على SWE-bench Pro Hard، يحقق المحول الذي يعمل عند جهد تفكير `high` **معدل حل بنسبة 69.3%** (`avg@3`)، مما يطابق ذروة معدل الحل للنموذج الأساسي.
- **كفاءة التوكنات:** عند جهد التفكير `high`، يستهلك المحول **توكنات مخرجات أقل بنسبة 21%** لكل محاولة ناجحة مقارنة بما يتطلبه النموذج الأساسي عند الجهد `low`.
- **تقليل تكاليف الأدوات:** من خلال تحسين تسلسلات التفاعل، يقلل النموذج من استدعاءات الأدوات المكررة والتوليد المفرط لسلسلة التفكير (chain-of-thought) عبر تكوينات `low` و`high` و`xhigh`.

## إعداد التدريب والتنفيذ

تم تدريب محول الـ harness على تنفيذ أوامر المحطة الطرفية ومهام البرمجة من مجموعة بيانات UltraTerminal باستخدام `AsyncGRPOTrainer` الخاص بـ TRL. يتضمن سير عمل التدريب عقوبات الطول وهياكل المكافأة المحاذية للأدبيات الحديثة حول التحكم في الجهد (بما في ذلك الأساليب المتبعة في Nibbling وMiniMax-M4 وBaidu ERNIE).

## البداية

- **توفر المخرجات:** تم نشر أوزان المحول على Hugging Face Hub، إلى جانب نماذج GGUF المدمجة والمجهزة للاستدلال المحلي عبر `llama.cpp`.
- **منظومة Harness:** يمكن للمطورين الذين يبنون سير عمل وكلاء مخصصاً فحص محولات الـ harness مفتوحة المصدر تحت الوسم `harness-adapter` على Hugging Face.
