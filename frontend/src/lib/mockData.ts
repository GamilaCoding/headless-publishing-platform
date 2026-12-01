import { Article, Category, Author } from '@/types';

export const mockCategories: Category[] = [
  { id: 1, name: 'Cocktails', slug: 'cocktails', description: 'Timeless recipes, modern riffs, and technique breakdowns.' },
  { id: 2, name: 'Bars', slug: 'bars', description: 'Curated guides to the world’s most distinctive cocktail bars.' },
  { id: 3, name: 'People', slug: 'people', description: 'Conversations with master distillers, bartenders, and tastemakers.' },
  { id: 4, name: 'Awards', slug: 'awards', description: 'Recognizing excellence in hospitality and craft mixology.' },
  { id: 5, name: 'Brands', slug: 'brands', description: 'Behind the heritage of legendary distilleries and craft producers.' },
  { id: 6, name: 'Events', slug: 'events', description: 'Global cocktail weeks, seminars, and industry gatherings.' },
];

export const mockAuthors: Author[] = [
  {
    id: 1,
    name: 'Julian Vance',
    slug: 'julian-vance',
    role: 'Senior Beverage Editor',
    bio: 'Julian Vance has spent fifteen years chronicling cocktail history across European capitols and hidden Tokyo bars.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    name: 'Elena Rostova',
    slug: 'elena-rostova',
    role: 'Hospitality Critic & Writer',
    bio: 'Specializing in hospitality architecture, sensory aesthetics, and botanical distillation.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    name: 'Tarek Mansour',
    slug: 'tarek-mansour',
    role: 'Editorial Director',
    bio: 'Author of several travel and beverage anthologies exploring the historic trade routes of herbs and botanicals.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
];

export const mockArticles: Article[] = [
  // Featured cocktails story
  {
    id: 1,
    title: 'The Art of Classic Cocktails: Timeless Recipes',
    slug: 'art-of-classic-cocktails-timeless-recipes',
    excerpt: 'Discover the secrets behind the most iconic cocktails that have stood the test of time, from the Manhattan to the Old Fashioned.',
    content: `
# The Art of Classic Cocktails: Timeless Recipes

Every great cocktail is a study in precision and balance. When we strip away smoky theatrics and unnecessary flourishes, what remains is an elegant chemical dialogue between spirit, bitter, acid, and sweet.

## The Foundation of Elegance
The golden age of cocktails wasn't defined by infinite ingredient options; rather, it thrived on the disciplined perfection of five essential structures:

1. **The Spirit-Forward Core**: Rye, bourbon, cognac, or gin, allowed to speak cleanly without being masked.
2. **The Balancing Element**: Italian sweet vermouth or French dry aperitifs, introducing layered botanicals.
3. **The Harmonic Aromatic**: A precise measure of bitters, tying the edges together like punctuation in literature.

> *"A cocktail is not just a combination of liquids; it is an atmosphere captured within crystal glass."*

### The Old Fashioned: Ritual as Art
When building an Old Fashioned, patience is the primary ingredient. Begin with a single demerara sugar cube soaked in Angostura and orange bitters. A splash of mineral soda dissolves the crystalline sugar before ice and a high-proof rye whiskey are folded into the glass. Stir thirty times clockwise, express the oils of a fresh orange peel across the rim, and serve over clear hand-cut ice.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isNew: true,
    readingTime: 4,
    publishedAt: '2026-01-28',
    locale: 'en',
    category: mockCategories[0],
    author: mockAuthors[0],
    seo: {
      title: 'The Art of Classic Cocktails: Timeless Recipes | Beverage & Bar',
      description: 'Master the iconic cocktails of the golden era with timeless ratios and expert preparation tips.',
    },
  },

  // Mixologist interview story
  {
    id: 2,
    title: 'Behind the Bar: Interview with a Master Mixologist',
    slug: 'behind-the-bar-master-mixologist',
    excerpt: 'An intimate conversation on philosophy, hospitality, and crafting drinks that evoke emotional nostalgia.',
    content: `
# Behind the Bar: Interview with a Master Mixologist

In a quiet corner of Kyoto, behind an unmarked cedar door, Master Hiroshi Tanaka has spent thirty-four years serving a dedicated clientele. There are no menus here; each drink is composed spontaneously following an understated dialogue with the guest.

## Hospitality as an Offering
"People do not visit a bar simply because they are thirsty," Tanaka explains while carefully hand-carving an ice sphere with a Japanese utility knife. "They visit because they seek transition. They want to shed the burden of the day and step into a sanctuary where their presence is received with genuine respect."

### The Precision of Temperature and Dilution
Tanaka’s approach is steeped in thermal awareness:
- Stirring speed is modulated depending on the outdoor humidity.
- Glassware is chilled to precisely minus eight degrees Celsius.
- Spirits are stored in custom temperature zones to preserve delicate aromatic top notes.

The result is a Martini that begins crisp and sharp, gradually blossoming in floral warmth as the temperature naturally ascends in the glass.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    isNew: false,
    readingTime: 6,
    publishedAt: '2026-01-22',
    locale: 'en',
    category: mockCategories[2],
    author: mockAuthors[1],
    seo: {
      title: 'Behind the Bar: Interview with Master Hiroshi Tanaka',
      description: 'Explore the philosophy of Japanese cocktail precision and hospitality with Master Tanaka.',
    },
  },

  // Speakeasies guide story
  {
    id: 3,
    title: 'Top 10 Hidden Speakeasies You Need to Visit',
    slug: 'top-10-hidden-speakeasies',
    excerpt: 'Step behind secret bookshelves and unmarked apothecary doors into the world’s most enchanting secret bars.',
    content: `
# Top 10 Hidden Speakeasies You Need to Visit

The allure of prohibition-style secret bars lies not in novelty gimmicks, but in the deliberate curation of intimacy. When access is intentional, the room transforms into an enclave of shared reverence for craft and conversation.

## 1. The Clockmaker’s Backroom (Vienna)
Disguised as a sleepy mechanical repair shop on Herrengasse, pressing the pendulum of an 18th-century grandfather clock reveals an opulent underground vault with velvet banquettes and an extraordinary vintage amaro collection.

## 2. Apothecary 1924 (London)
Behind a narrow storefront stocking lavender tinctures in Mayfair lies a candlelit salon where drinks are prescribed based on olfactory preference cards handed to guests upon entry.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    isNew: false,
    readingTime: 5,
    publishedAt: '2026-01-19',
    locale: 'en',
    category: mockCategories[1],
    author: mockAuthors[2],
    seo: {
      title: 'Top 10 Hidden Speakeasies You Need to Visit | Bar Magazine',
      description: 'A global guide to secretive, atmospheric cocktail lounges with world-class menus.',
    },
  },

  // 4. Featured Content: The Architecture of Glassware
  {
    id: 4,
    title: 'The Architecture of Glassware: Shape, Aeration, and Scent',
    slug: 'architecture-of-glassware',
    excerpt: 'Why the geometry of a coupe or Nick & Nora glass dictates how aromatics reach the palate.',
    content: `
# The Architecture of Glassware: Shape, Aeration, and Scent

The vessel is never passive. The curvature of crystal rim directs liquid to specific sensory receptors of the tongue, while the aperture width dictates the vaporization rate of volatile botanical oils.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isNew: false,
    readingTime: 3,
    publishedAt: '2026-01-15',
    locale: 'en',
    category: mockCategories[0],
    author: mockAuthors[0],
    seo: {
      title: 'The Architecture of Glassware | Beverage & Bar',
      description: 'Understanding how crystal geometry shapes aromatic enjoyment and cocktail tasting.',
    },
  },

  // 5. Featured Content: Botanical Foraging in Modern Distillation
  {
    id: 5,
    title: 'Wild Botanicals: From Coastal Cliffs to Stillhouse',
    slug: 'wild-botanicals-distillation',
    excerpt: 'Contemporary distillers are ditching industrial flavorings in favor of hyper-local alpine and maritime botanicals.',
    content: `
# Wild Botanicals: From Coastal Cliffs to Stillhouse

On the wind-swept shores of the Hebrides, distillers gather wild juniper, sea kelp, and heather blossom to forge expressions of spirit that taste unmistakably of their origin.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isNew: false,
    readingTime: 5,
    publishedAt: '2026-01-10',
    locale: 'en',
    category: mockCategories[4],
    author: mockAuthors[1],
    seo: {
      title: 'Wild Botanicals in Craft Distillation | Beverage & Bar',
      description: 'How sustainable foraging is reshaping the artisanal craft spirits landscape.',
    },
  },

  // 6. Featured Content: The Resurgence of Vermouth Hours
  {
    id: 6,
    title: 'L’Ora dell’Aperitivo: The European Tradition Reclaimed',
    slug: 'european-aperitivo-tradition',
    excerpt: 'The leisurely ritual of afternoon sips, bitter sodas, and conversation returns to modern urban spaces.',
    content: `
# L’Ora dell’Aperitivo: The European Tradition Reclaimed

Between the close of the workday and the first course of dinner lies a sacred interlude: the aperitivo hour. Rooted in Turin and Milan, this quiet ritual reminds us that drinking is fundamentally social.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isNew: false,
    readingTime: 4,
    publishedAt: '2026-01-05',
    locale: 'en',
    category: mockCategories[5],
    author: mockAuthors[2],
    seo: {
      title: 'L’Ora dell’Aperitivo | Beverage & Bar',
      description: 'Rediscover the timeless European tradition of pre-dinner aperitifs and gathering.',
    },
  },

  // ================= ARABIC ARTICLES =================
  {
    id: 101,
    title: 'فن الكوكتيل الكلاسيكي: وصفات خالدة عبر الزمن',
    slug: 'art-of-classic-cocktails-timeless-recipes',
    excerpt: 'اكتشف الأسرار وراء أشهر المشروبات الأيقونية التي صمدت لعقود بفضل التوازن الدقيق بين النكهات والعطور.',
    content: `
# فن الكوكتيل الكلاسيكي: وصفات خالدة عبر الزمن

يقوم كل مشروب كلاسيكي عظيم على التوازن والانضباط الرياضي. عندما نبتعد عن الاستعراض البصري المبالغ فيه، يتبقى لنا حوار متقن بين النكهات الأساسية والروائح العطرية.

## ركائز الأناقة في المشروبات
لم يكن العصر الذهبي محكوماً بكثرة المكونات، بل بالبراعة الفائقة في التعامل مع العناصر البسيطة:
1. المكون الأساسي النقي بدون طمس ملامحه.
2. التوليفة العطرية المتناغمة من الأعشاب والبهارات.
3. المذاق المتزن المتبقي على الحواس برقي.

> *"المشروب ليس مجرد مزيج عشوائي، بل حالة شعورية ولحظة صفاء تُسكب في كأس كريستال."*
    `,
    coverUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isNew: true,
    readingTime: 4,
    publishedAt: '2026-01-28',
    locale: 'ar',
    category: { id: 1, name: 'كوكتيل', slug: 'cocktails' },
    author: {
      id: 3,
      name: 'طارق منصور',
      slug: 'tarek-mansour',
      role: 'مدير التحرير',
      bio: 'كاتب وباحث في تاريخ الضيافة وتجارة التوابل العطرية وتأثيرها على الثقافة الإنسانية.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    seo: {
      title: 'فن الكوكتيل الكلاسيكي: وصفات خالدة | مجلة بار',
      description: 'تعرف على فلسفة تحضير المشروبات الكلاسيكية ونسب المكونات المثالية لإتقان النكهة.',
    },
  },
  {
    id: 102,
    title: 'وراء المنصة: حوار مع كبير خبراء الضيافة والمزج',
    slug: 'behind-the-bar-master-mixologist',
    excerpt: 'حديث هادئ عن الفلسفة، وحسن الاستقبال، وصناعة مشروبات تثير الحنين وتلامس الذكريات.',
    content: `
# وراء المنصة: حوار مع كبير خبراء الضيافة

في زاوية هادئة من مدينة كيوتو، وراء باب خشبي غير معنون، قضى المعلم هيروشي تاناكا أربعة وثلاثين عاماً في خدمة ضيوفه. لا توجد قوائم طعام هنا؛ فكل مشروب يُصنع خصيصاً بعد حديث وجداني قصير مع الضيف.

## الضيافة كطقس إنساني
"الناس لا يقصدون المنصات لمجرد العطش،" يوضح تاناكا وهو ينحت كرة من الثلج النقي يدوياً. "إنهم يأتون بحثاً عن لحظة فاصلة بين صخب يومهم وملاذ آمن يُستقبل فيه وجودهم باحترام حقيقي."
    `,
    coverUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    isNew: false,
    readingTime: 6,
    publishedAt: '2026-01-22',
    locale: 'ar',
    category: { id: 3, name: 'شخصيات', slug: 'people' },
    author: {
      id: 3,
      name: 'طارق منصور',
      slug: 'tarek-mansour',
      role: 'مدير التحرير',
      bio: 'كاتب وباحث في تاريخ الضيافة.',
    },
    seo: {
      title: 'وراء المنصة: حوار خاص مع هيروشي تاناكا | مجلة بار',
      description: 'فلسفة الضيافة اليابانية والدقة المتناهية في خدمة الضيوف وإعداد المشروبات.',
    },
  },
  {
    id: 103,
    title: 'أفضل 10 أماكن سرية تاريخية تستحق الزيارة',
    slug: 'top-10-hidden-speakeasies',
    excerpt: 'خطوة خلف رفوف الكتب السرية وأبواب الصيدليات القديمة إلى أكثر الأماكن سحراً في العالم.',
    content: `
# أفضل 10 أماكن سرية تاريخية تستحق الزيارة

جاذبية الأماكن السرية التاريخية لا تكمن في الغموض السطحي، بل في الحميمية المتقنة وحرص الحاضرين على خلق مساحة راقية للحوار الهادئ وتبادل الأفكار.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    isNew: false,
    readingTime: 5,
    publishedAt: '2026-01-19',
    locale: 'ar',
    category: { id: 2, name: 'أماكن', slug: 'bars' },
    author: {
      id: 3,
      name: 'طارق منصور',
      slug: 'tarek-mansour',
      role: 'مدير التحرير',
    },
    seo: {
      title: 'أفضل 10 أماكن سرية تاريخية | مجلة بار',
      description: 'دليل حصري لأجمل الصالونات السرية التاريخية حول العالم وأجوائها الساحرة.',
    },
  },
  {
    id: 104,
    title: 'هندسة الكريستال: كيف يؤثر شكل الكأس على النكهة؟',
    slug: 'architecture-of-glassware',
    excerpt: 'لماذا تحدد انحناءات الزجاج تدفق الروائح العطرية ووصولها إلى الحواس بأقصى درجات التركيز.',
    content: `
# هندسة الكريستال: كيف يؤثر شكل الكأس على النكهة؟

الكأس ليس وعاءً صامتاً. إن اتساع الفوهة وسماكة الحافة تحددان سرعة تبخر الزيوت النباتية العطرية وتوجه السائل مباشرة إلى مستشعرات الذوق المناسبة في اللسان.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isNew: false,
    readingTime: 3,
    publishedAt: '2026-01-15',
    locale: 'ar',
    category: { id: 1, name: 'كوكتيل', slug: 'cocktails' },
    author: {
      id: 3,
      name: 'طارق منصور',
      slug: 'tarek-mansour',
      role: 'مدير التحرير',
    },
    seo: {
      title: 'هندسة الكريستال وتأثيرها على النكهة | مجلة بار',
      description: 'أسرار اختيار الأكواب الكريستالية المناسبة لإبراز الروائح العطرية.',
    },
  },
  {
    id: 105,
    title: 'الأعشاب البرية: من المنحدرات الجبلية إلى المعصرة',
    slug: 'wild-botanicals-distillation',
    excerpt: 'كيف يستعيد المنتجون الحرفيون النكهات الأصلية من خلال قطف النباتات البرية الساحلية.',
    content: `
# الأعشاب البرية: من المنحدرات الجبلية إلى المعصرة

على الشواطئ الصخرية العاتية، يجمع الحرفيون نباتات العرعر البري وزهور المرتفعات لاستخلاص جوهر الطبيعة في نكهات نقية وأصلية.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isNew: false,
    readingTime: 5,
    publishedAt: '2026-01-10',
    locale: 'ar',
    category: { id: 5, name: 'علامات', slug: 'brands' },
    author: {
      id: 3,
      name: 'طارق منصور',
      slug: 'tarek-mansour',
      role: 'مدير التحرير',
    },
    seo: {
      title: 'الأعشاب البرية في التقطير الحرفي | مجلة بار',
      description: 'رحلة استكشاف النباتات البرية النادرة في عالم المشروبات الحديثة.',
    },
  },
  {
    id: 106,
    title: 'ساعة الاسترخاء الأوروبية: تقاليد ما قبل المساء',
    slug: 'european-aperitivo-tradition',
    excerpt: 'الطقس البطيء لتناول المشروبات العشبية الخفيفة ومشاركة الأحاديث الدافئة في الساحات المفتوحة.',
    content: `
# ساعة الاسترخاء الأوروبية: تقاليد ما قبل المساء

بين نهاية ساعات العمل وبداية وجبة العشاء، ثمة لحظة مقدسة للاسترخاء. طقس نشأ في تورينو وميلانو ليذكرنا بأن الاجتماع حول طاولة هو جوهر الترابط الإنساني.
    `,
    coverUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isNew: false,
    readingTime: 4,
    publishedAt: '2026-01-05',
    locale: 'ar',
    category: { id: 6, name: 'فعاليات', slug: 'events' },
    author: {
      id: 3,
      name: 'طارق منصور',
      slug: 'tarek-mansour',
      role: 'مدير التحرير',
    },
    seo: {
      title: 'ساعة الاسترخاء الأوروبية | مجلة بار',
      description: 'تاريخ تقاليد الأبيريتيفو الأوروبي وفن الاستمتاع بالحوار والنكهات الهادئة.',
    },
  },
];
