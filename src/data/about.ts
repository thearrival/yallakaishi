import type { Localized } from '../i18n';

export const values: { icon: string; title: Localized; body: Localized }[] = [
  {
    icon: 'eye',
    title: {
      en: 'Say the uncomfortable thing early',
      zh: '难听的话早点说',
      ar: 'قل المزعج مبكرًا',
    },
    body: {
      en: 'If a plan will not survive a regulator, a bank or a buyer, you hear it in the discovery call — not after the invoice.',
      zh: '若某个方案经不起监管、银行或买方的检验，您会在诊断通话中听到 — 而不是在收到账单之后。',
      ar: 'إن لم تصمد الخطة أمام منظّم أو بنك أو مشتري، تسمع ذلك في مكالمة الاستكشاف لا بعد الفاتورة.',
    },
  },
  {
    icon: 'document',
    title: { en: 'Deliverables, not decks', zh: '交付物，不是幻灯片', ar: 'مخرجات لا عروض' },
    body: {
      en: 'Every engagement ends with documents someone can act on: a checklist, a filing, a contract, a register with owners against dates.',
      zh: '每次合作都以可执行的文档收尾：清单、申报、合同，以及带责任人与日期的登记表。',
      ar: 'ينتهي كل تعاقد بمستندات قابلة للتنفيذ: قائمة، أو ملف، أو عقد، أو سجل بأصحابه ومواعيده.',
    },
  },
  {
    icon: 'translate',
    title: { en: 'Bilingual by default', zh: '双语是默认设置', ar: 'ثنائية اللغة هي الأصل' },
    body: {
      en: 'Important words are verified in all three languages before they reach an authority — because the expensive mistakes are almost always translation mistakes.',
      zh: '重要措辞在提交机关前均经三语验 — 因为昂贵的错误几乎都是翻译错误。',
      ar: 'تُتحقق الكلمات المهمة بلغات الثلاث قبل وصولها للجهات — لأن الأخطاء الباهظة غالبًا أخطاء ترجمة.',
    },
  },
  {
    icon: 'clock',
    title: { en: 'Own the deadline', zh: '对截止日期负责', ar: 'الالتزام بالموعد' },
    body: {
      en: 'We track authority processing times and tell you when they slip — before you have to ask.',
      zh: '我们跟踪机关审批时长，一旦延误会主动告知 — 无需您来追问。',
      ar: 'نتتبع أوقات معالجة الجهات ونخبرك عند التأخر — قبل أن تسأل.',
    },
  },
];

export const founder = {
  name: { en: 'Ismail Ahmed', zh: '韦德', ar: 'اسماعيل أحمد' },
  role: { en: 'Founder', zh: '创始人', ar: 'المؤسس' },
  quote: {
    en: 'Great Chinese companies deserve more than market access — they deserve a brand story that wins customers and real growth abroad.',
    zh: '优秀的中国企业不只需要进入市场，更需要能打动客户、带来真实增长的品牌故事。',
    ar: 'الشركات الصينية الرائعة لا تستحق الوصول إلى الأسواق فحسب، بل تستحق قصة علامة تجارية تكسب العملاء وتحقق نموًا حقيقيًا في الخارج.',
  },
  bio: {
    en: 'Ismail Ahmed leads our market entry strategy and has helped numerous Chinese companies successfully establish presence in international markets.',
    zh: 'Ismail Ahmed leads our market entry strategy and has helped numerous Chinese companies successfully establish presence in international markets.',
    ar: 'Ismail Ahmed يقود استراتيجية دخول السوق وقد ساعد العديد من الشركات الصينية بنجاح على تأسيس حضورها في الأسواق الدولية.',
  },
  languages: {
    en: 'Arabic · English · Mandarin',
    zh: '阿拉伯语 · 英语 · 普通话',
    ar: 'العربية · الإنجليزية · الماندرين',
  },
};

export const founderTwo = {
  name: { en: 'Liu Li', zh: '刘丽', ar: 'ليو لي' },
  role: { en: 'Co-founder', zh: '合伙人', ar: 'شريك تأسيس' },
  quote: {
    en: 'When Chinese companies expand overseas, the right marketing and local strategy turn ambition into lasting business.',
    zh: '当中国企业走向海外，精准的营销与本地化策略能把雄心变成真正可持续的业务增长。',
    ar: 'عندما تتوسع الشركات الصينية عالميًا، فإن التسويق الصحيح والاستراتيجية المحلية يحوّلان الطموح إلى أعمال مستدامة.',
  },
  bio: {
    en: 'Liu Li brings deep expertise in cross-border regulatory compliance and helps Chinese companies navigate the complexities of international expansion with confidence.',
    zh: '刘丽在跨境监管合规方面拥有深厚专业知识，帮助中国公司以信心应对国际扩张的复杂性。',
    ar: 'ليو لي يمتلك خبرة عميقة في الامتثال عبر الحدود ويساعد الشركات الصينية على navigating تعقيدات التوسع الدولي بثقة.',
  },
  languages: {
    en: 'Arabic · English · Mandarin',
    zh: '阿拉伯语 · 英语 · 普通话',
    ar: 'العربية · الإنجليزية · الماندرين',
  },
};
