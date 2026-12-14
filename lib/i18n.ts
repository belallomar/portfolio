export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export type Localized<T = string> = Record<Locale, T>;

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean === "/" ? "" : clean}`;
}

export const site = {
  name: "Belal Walid",
  fullName: {
    en: "Belal Walid Hussien",
    ar: "بلال وليد حسين",
  } satisfies Localized,
  role: {
    en: "AI & Machine Learning Engineer",
    ar: "مهندس ذكاء اصطناعي وتعلّم آلة",
  } satisfies Localized,
  email: "belallomar28@gmail.com",
  github: "https://github.com/belallomar",
  linkedin: "https://www.linkedin.com/in/belall-omar-60b6a4237/",
  paper: "https://jocc.journals.ekb.eg/article_521598.html",
  location: {
    en: "Alexandria, Egypt",
    ar: "الإسكندرية، مصر",
  } satisfies Localized,
  availability: {
    en: "Open to AI/ML roles & research collaborations",
    ar: "متاح لأدوار الذكاء الاصطناعي والتعاون البحثي",
  } satisfies Localized,
} as const;

export const ui = {
  meta: {
    title: {
      en: "Belal Walid — AI & Machine Learning Engineer",
      ar: "بلال وليد — مهندس ذكاء اصطناعي وتعلّم آلة",
    },
    description: {
      en: "Belal Walid Hussien is an AI and machine learning engineer from Alexandria, Egypt. Founder of Biber, builder of autonomous mobility systems, NLP tools, and communities.",
      ar: "بلال وليد حسين، مهندس ذكاء اصطناعي وتعلّم آلة من الإسكندرية، مصر. مؤسس Biber، وباني أنظمة التنقل الذاتي وأدوات معالجة اللغة والمجتمعات.",
    },
  },
  nav: {
    work: { en: "Work", ar: "الأعمال" },
    about: { en: "About", ar: "عني" },
    leadership: { en: "Leadership", ar: "القيادة" },
    gallery: { en: "Gallery", ar: "المعرض" },
    contact: { en: "Contact", ar: "تواصل" },
    cta: { en: "Let’s talk", ar: "لنتحدث" },
    menu: { en: "Menu", ar: "القائمة" },
    close: { en: "Close", ar: "إغلاق" },
    language: { en: "العربية", ar: "English" },
    languageLabel: { en: "Switch to Arabic", ar: "التبديل إلى الإنجليزية" },
    skip: { en: "Skip to content", ar: "انتقل إلى المحتوى" },
  },
  common: {
    available: { en: "Available for select work", ar: "متاح لمشاريع مختارة" },
    basedIn: { en: "Based in", ar: "مقرّه" },
    scroll: { en: "Scroll to explore", ar: "مرّر للاستكشاف" },
    viewProject: { en: "View case study", ar: "اطّلع على الحالة" },
    viewAllWork: { en: "View all work", ar: "عرض كل الأعمال" },
    readStory: { en: "Read my story", ar: "اقرأ قصتي" },
    exploreWork: { en: "Explore selected work", ar: "استكشف أعمالي" },
    getInTouch: { en: "Get in touch", ar: "تواصل معي" },
    backToWork: { en: "All work", ar: "كل الأعمال" },
    nextProject: { en: "Next project", ar: "المشروع التالي" },
    previousProject: { en: "Previous project", ar: "المشروع السابق" },
    role: { en: "Role", ar: "الدور" },
    year: { en: "Timeline", ar: "الفترة" },
    stack: { en: "Stack", ar: "التقنيات" },
    links: { en: "Links", ar: "الروابط" },
    overview: { en: "Overview", ar: "نظرة عامة" },
    challenge: { en: "The challenge", ar: "التحدي" },
    approach: { en: "The approach", ar: "المنهجية" },
    howItWorks: { en: "How it was built", ar: "كيف بُني" },
    results: { en: "The results", ar: "النتائج" },
    whatItProves: { en: "What it proved", ar: "ماذا أثبت" },
    gallery: { en: "Gallery", ar: "المعرض" },
    note: { en: "A note on the work", ar: "ملاحظة عن العمل" },
    sourceCode: { en: "Source code", ar: "الشيفرة المصدرية" },
    liveDemo: { en: "Live demo", ar: "العرض الحي" },
    publication: { en: "Read the paper", ar: "اقرأ الورقة البحثية" },
    viewCertificate: { en: "View certificate", ar: "عرض الشهادة" },
    all: { en: "All", ar: "الكل" },
    filter: { en: "Filter", ar: "تصفية" },
    projects: { en: "projects", ar: "مشاريع" },
    photo: { en: "Photo", ar: "صورة" },
    close: { en: "Close", ar: "إغلاق" },
    prev: { en: "Previous", ar: "السابق" },
    next: { en: "Next", ar: "التالي" },
    copyEmail: { en: "Copy email", ar: "انسخ البريد" },
    copied: { en: "Copied", ar: "تم النسخ" },
    print: { en: "Print / save PDF", ar: "اطبع أو احفظ PDF" },
    emailMe: { en: "Email me", ar: "راسلني" },
    openGithub: { en: "GitHub", ar: "GitHub" },
    openLinkedin: { en: "LinkedIn", ar: "LinkedIn" },
    currently: { en: "Currently", ar: "حالياً" },
  },
  home: {
    hero: {
      eyebrow: { en: "AI & ML engineer · Founder · Community builder", ar: "مهندس ذكاء اصطناعي · مؤسس · باني مجتمعات" },
      title: { en: "I build systems that think, move, and connect.", ar: "أبني أنظمةً تفكّر، تتحرّك، وتتواصل." },
      intro: {
        en: "I’m Belal Walid Hussien — an AI engineer from Alexandria, Egypt. I turn ambitious ideas into working systems: autonomous bike fleets, language models, NLP tools, and communities that outlast me.",
        ar: "أنا بلال وليد حسين — مهندس ذكاء اصطناعي من الإسكندرية، مصر. أحوّل الأفكار الطموحة إلى أنظمة تعمل فعلاً: أساطيل دراجات ذاتية، نماذج لغوية، أدوات لمعالجة اللغة، ومجتمعات تبقى بعدي.",
      },
      availability: { en: "Open to AI/ML roles & research collaborations", ar: "متاح لأدوار الذكاء الاصطناعي والتعاون البحثي" },
      badge: { en: "Biber founder", ar: "مؤسس Biber" },
      badgeTwo: { en: "3× competition podium", ar: "٣ منصات تكريم" },
      imageAlt: { en: "Belal Walid standing in front of the Faculty of Science at Suez Canal University", ar: "بلال وليد أمام كلية العلوم بجامعة قناة السويس" },
      scroll: { en: "Scroll", ar: "مرّر" },
    },
    stats: [
      { value: "3×", en: "Competition podiums", ar: "منصات تكريم في مسابقات" },
      { value: "150K", en: "EGP research funding", ar: "جنيه تمويل بحثي" },
      { value: "99.96%", en: "Fleet service in simulation", ar: "خدمة الأسطول في المحاكاة" },
      { value: "1,000+", en: "Community members reached", ar: "عضو في مجتمعات قادها" },
    ],
    manifesto: {
      eyebrow: { en: "The throughline", ar: "الخيط الناظم" },
      title: { en: "Machine learning is most interesting when it leaves the notebook.", ar: "تعلم الآلة يصبح أكثر أهمية عندما يخرج من دفتر الملاحظات." },
      body: {
        en: "My work sits where intelligent systems meet the physical world — a bike that navigates a street, a fleet that predicts demand, a model that reads harm in language, a community that teaches people to build.",
        ar: "عملي يقف حيث تلتقي الأنظمة الذكية بالعالم المادي — دراجة تبحر في شارع، أسطول يتوقع الطلب، نموذج يقرأ الأذى في اللغة، ومجتمع يعلّم الناس كيف يبنون.",
      },
    },
    selectedWork: {
      eyebrow: { en: "Selected work", ar: "أعمال مختارة" },
      title: { en: "Proof, not promises.", ar: "إثبات، لا وعود." },
      intro: {
        en: "Eight builds across autonomous mobility, applied ML, NLP, and full-stack product — each one shipped far enough to meet reality.",
        ar: "ثمانية مشاريع في التنقل الذاتي، وتعلم الآلة التطبيقي، ومعالجة اللغة، والمنتجات المتكاملة — كل منها وصل إلى مرحلة اختبار الواقع.",
      },
    },
    biber: {
      eyebrow: { en: "Flagship system", ar: "النظام الرئيسي" },
      title: { en: "A bike with a brain. A fleet with a mind.", ar: "دراجة بعقل. وأسطول بوعي." },
      body: {
        en: "Biber turns any bicycle into a self-riding, sensor-equipped agent. A central hive mind dispatches the closest bike, predicts demand, and hands riders between bikes when battery runs low — tested first in Unity, then in hardware.",
        ar: "يحوّل Biber أي دراجة إلى وكيل ذاتي الحركة مزوّد بالحساسات. عقل مركزي للأسطول يرسل أقرب دراجة، ويتوقع الطلب، وينقل الراكب بين الدراجات عند انخفاض البطارية — اختُبر أولاً في Unity ثم في العتاد الفعلي.",
      },
      cta: { en: "Read the Biber case study", ar: "اقرأ دراسة Biber" },
      capabilities: [
        { en: "Digital-twin city from real maps", ar: "مدينة توأم رقمي من خرائط حقيقية" },
        { en: "A* routing + dynamic obstacle avoidance", ar: "توجيه A* وتفادي ديناميكي للعوائق" },
        { en: "YOLOv9 vision + LiDAR safety envelope", ar: "رؤية YOLOv9 وحماية LiDAR" },
        { en: "RL demand forecasting + fleet rebalancing", ar: "تنبؤ بالطلب عبر التعلم المعزز وإعادة توزيع الأسطول" },
      ],
    },
    story: {
      eyebrow: { en: "The story", ar: "القصة" },
      title: { en: "From cleaning up campuses to coordinating autonomous fleets.", ar: "من تنظيف الحرم الجامعي إلى تنسيق أساطيل ذاتية." },
      body: {
        en: "I started in environmental work: recycling ideas, green clubs, and the uncomfortable realisation that good intentions need good systems. That led me to machine learning — and to building systems where decisions have consequences.",
        ar: "بدأت من العمل البيئي: أفكار لإعادة التدوير، أندية خضراء، وإدراك صادم أن النوايا الطيبة تحتاج أنظمة جيدة. قادني ذلك إلى تعلم الآلة — وإلى بناء أنظمة تتخذ قرارات لها عواقب.",
      },
      cta: { en: "More about me", ar: "المزيد عني" },
      quote: {
        en: "I care less about the demo and more about what happens on day 30.",
        ar: "أهتم أقل بالعرض التجريبي، وأكثر بما يحدث في اليوم الثلاثين.",
      },
    },
    leadership: {
      eyebrow: { en: "Beyond the code", ar: "خارج الكود" },
      title: { en: "I build people, too.", ar: "أبني الناس أيضاً." },
      intro: {
        en: "Clubs were my first engineering problem: how do you turn 10 interested students into a community of 60 — and then into a national teacher-training programme?",
        ar: "كانت الأندية أول مشكلة هندسية أواجهها: كيف تحوّل ١٠ طلاب مهتمين إلى مجتمع من ٦٠ — ثم إلى برنامج تدريبي للمعلمين على مستوى الجمهورية؟",
      },
      cta: { en: "Explore leadership work", ar: "استكشف العمل القيادي" },
    },
    credentials: {
      eyebrow: { en: "Always learning", ar: "التعلّم المستمر" },
      title: { en: "Certificates are receipts. The skills are the point.", ar: "الشهادات إيصالات. المهارات هي الغاية." },
      intro: {
        en: "A decade of deliberate learning across AI, data, backend engineering, business, and the human side of facilitation.",
        ar: "رحلة تعلّم واعية عبر الذكاء الاصطناعي والبيانات وهندسة الواجهات الخلفية والأعمال والجانب الإنساني للتيسير.",
      },
      cta: { en: "See all credentials", ar: "كل الشهادات" },
    },
    gallery: {
      eyebrow: { en: "Field notes", ar: "من الميدان" },
      title: { en: "The rooms behind the results.", ar: "الغرف التي صنعت النتائج." },
      cta: { en: "Open the gallery", ar: "افتح المعرض" },
    },
    contact: {
      eyebrow: { en: "Let’s build", ar: "لنبنِ شيئاً" },
      title: { en: "Have a hard problem? Good. I like those.", ar: "لديك مشكلة صعبة؟ جيد. أحبّ هذه." },
      body: {
        en: "I’m open to AI/ML engineering roles, research collaborations, and products that need someone to own the messy middle between model and reality.",
        ar: "أنا متاح لأدوار هندسة الذكاء الاصطناعي، والتعاون البحثي، والمنتجات التي تحتاج من يملك المنطقة الوعرة بين النموذج والواقع.",
      },
      cta: { en: "Start a conversation", ar: "ابدأ محادثة" },
    },
  },
  work: {
    hero: {
      eyebrow: { en: "The work", ar: "الأعمال" },
      title: { en: "Built to survive contact with reality.", ar: "مبنيّ ليصمد أمام الواقع." },
      intro: {
        en: "Eight projects, from a competition-winning clinical model to an autonomous bike fleet. Filter by the kind of problem — or start with Biber.",
        ar: "ثمانية مشاريع، من نموذج طبي فائز بمسابقة إلى أسطول دراجات ذاتي. صفِّ حسب نوع المشكلة — أو ابدأ بـ Biber.",
      },
    },
    filters: {
      all: { en: "All work", ar: "كل الأعمال" },
      mobility: { en: "Mobility & simulation", ar: "التنقل والمحاكاة" },
      ai: { en: "Applied AI", ar: "ذكاء اصطناعي تطبيقي" },
      product: { en: "Product engineering", ar: "هندسة المنتجات" },
    },
    lab: {
      eyebrow: { en: "Lab notes & archives", ar: "ملاحظات المختبر والأرشيف" },
      title: { en: "Smaller experiments, same curiosity.", ar: "تجارب أصغر، نفس الفضول." },
      intro: {
        en: "Not every idea needs a case study. These are the sketches, from-scratch builds, and automations that keep the toolkit sharp.",
        ar: "ليست كل فكرة تحتاج دراسة حالة. هذه هي الاسكتشات والبناء من الصفر والأتمتة التي تُبقي الأدوات حادة.",
      },
    },
    cta: {
      title: { en: "There’s more in the repositories.", ar: "هناك المزيد في المستودعات." },
      body: { en: "Browse the code, notebooks, and works in progress on GitHub.", ar: "تصفّح الكود ودفاتر الملاحظات والأعمال الجارية على GitHub." },
      button: { en: "Visit GitHub", ar: "زر GitHub" },
    },
  },
  about: {
    hero: {
      eyebrow: { en: "About Belal", ar: "عن بلال" },
      title: { en: "Engineer by training. Systems thinker by habit.", ar: "مهندس بالتدريب. مفكّر أنظمة بالعادة." },
      intro: {
        en: "I’m a 2025 computer science graduate from Suez Canal University. My path ran through environmental clubs, student politics, teaching, and machine learning — and it all points at the same thing: making complex systems work for people.",
        ar: "أنا خريج علوم حاسب من جامعة قناة السويس دفعة ٢٠٢٥. مرّ طريقي عبر الأندية البيئية والعمل الطلابي والتدريس وتعلم الآلة — وكل ذلك يشير إلى الشيء نفسه: جعل الأنظمة المعقدة تعمل لصالح الناس.",
      },
    },
    bio: {
      eyebrow: { en: "The longer version", ar: "النسخة الأطول" },
      title: { en: "I didn’t start with AI. I started with waste.", ar: "لم أبدأ بالذكاء الاصطناعي. بدأت بالمخلفات." },
      paragraphs: [
        {
          en: "In my first year at university, I joined Greenish, a student community focused on the environment. I learned the science, then the facilitation, then the uncomfortable truth that awareness without infrastructure changes very little. I tried to build a startup turning agricultural waste into plates and bags. It stalled — a four-month hospital stay will do that — but the instinct stayed: build the system, not just the message.",
          ar: "في سنتي الأولى بالجامعة، انضممت إلى Greenish، مجتمع طلابي يهتم بالبيئة. تعلمت العلم، ثم التيسير، ثم الحقيقة الصعبة أن الوعي دون بنية تحتية يغيّر القليل. حاولت بناء شركة ناشئة تحوّل المخلفات الزراعية إلى أطباق وأكياس. توقفت — أربعة أشهر في المستشفى تفعل ذلك — لكن الغريزة بقيت: ابنِ النظام، لا الرسالة فقط.",
        },
        {
          en: "Biber began as a question in that same spirit: what if the bike became smarter instead of asking people to buy a new one? A device on any bike, a fleet that coordinates itself, and a city that depends a little less on cars. The first paper placed first at my college and fourth across 18 universities. The next year we returned with a working prototype, a 150,000 EGP grant, and third place across all participating universities.",
          ar: "بدأ Biber كسؤال في الروح نفسها: ماذا لو أصبحت الدراجة أذكى بدلاً من مطالبة الناس بشراء واحدة جديدة؟ جهاز على أي دراجة، أسطول ينسّق نفسه، ومدينة تعتمد على السيارات أقل قليلاً. حصلت الورقة الأولى على المركز الأول في كليتي والرابع بين ١٨ جامعة. وفي العام التالي عدنا بنموذج أولي عامل، ومنحة ١٥٠ ألف جنيه، والمركز الثالث بين كل الجامعات المشاركة.",
        },
        {
          en: "Along the way I co-founded a Microsoft Student Club, served as vice president of Greenish, led AI sessions at IEEE, taught programming to sixth graders, and learned that the hardest engineering problem is usually the human one. Today I build applied AI systems — and I still care about day 30.",
          ar: "على الطريق، شاركت في تأسيس نادي مايكروسوفت الطلابي، وعملت نائباً لرئيس Greenish، وقدت جلسات ذكاء اصطناعي في IEEE، ودرّست البرمجة لطلاب الصف السادس، وتعلمت أن أصعب مشكلة هندسية هي عادةً المشكلة البشرية. اليوم أبني أنظمة ذكاء اصطناعي تطبيقية — وما زلت أهتم باليوم الثلاثين.",
        },
      ],
      quote: {
        en: "Good systems make the right thing the easy thing.",
        ar: "الأنظمة الجيدة تجعل الفعل الصحيح هو الفعل السهل.",
      },
    },
    values: {
      eyebrow: { en: "How I work", ar: "كيف أعمل" },
      title: { en: "Principles I keep coming back to.", ar: "مبادئ أعود إليها دائماً." },
      items: [
        {
          title: { en: "Make it real", ar: "اجعله واقعياً" },
          body: { en: "A model that never leaves the notebook is a hypothesis. I optimize for the first honest test in the real world.", ar: "النموذج الذي لا يخرج من الدفتر فرضية. أُحسّن من أجل أول اختبار صادق في العالم الحقيقي." },
        },
        {
          title: { en: "Design for day 30", ar: "صمّم لليوم الثلاثين" },
          body: { en: "Demos are easy. I care about drift, battery, patience, failure modes, and what happens after the first week.", ar: "العروض سهلة. أهتم بالانحراف والبطارية والصبر وأنماط الفشل وما يحدث بعد الأسبوع الأول." },
        },
        {
          title: { en: "Teach to compound", ar: "علّم لتتضاعف" },
          body: { en: "Every club, session, and workshop is a bet that knowledge grows when it’s shared.", ar: "كل نادٍ وجلسة وورشة هي رهان على أن المعرفة تنمو حين تُشارك." },
        },
        {
          title: { en: "Stay honest", ar: "ابقَ صادقاً" },
          body: { en: "Report the caveat, name the limitation, show the confusion matrix. Trust is the real metric.", ar: "اذكر التحفظ، وسمِّ القيد، وأظهر مصفوفة الالتباس. الثقة هي المقياس الحقيقي." },
        },
      ],
    },
    experience: {
      eyebrow: { en: "Experience", ar: "الخبرة" },
      title: { en: "Roles, not just projects.", ar: "أدوار، لا مشاريع فقط." },
    },
    education: {
      eyebrow: { en: "Education", ar: "التعليم" },
      title: { en: "Where the foundation was laid.", ar: "حيث وُضع الأساس." },
      degree: { en: "B.Sc. Computer Science", ar: "بكالوريوس علوم الحاسب" },
      school: { en: "Suez Canal University — Faculty of Science", ar: "جامعة قناة السويس — كلية العلوم" },
      period: { en: "Graduated 2025", ar: "تخرّج ٢٠٢٥" },
      note: {
        en: "Computer science foundation with a parallel education in environmental systems, facilitation, and community building through Greenish, IEEE, and Microsoft Student Club.",
        ar: "أساس في علوم الحاسب، مع تعليم موازٍ في الأنظمة البيئية والتيسير وبناء المجتمعات عبر Greenish وIEEE ونادي مايكروسوفت الطلابي.",
      },
    },
    awards: {
      eyebrow: { en: "Recognition", ar: "التكريم" },
      title: { en: "The scoreboard.", ar: "لوحة النتائج." },
    },
    skills: {
      eyebrow: { en: "Toolkit", ar: "الأدوات" },
      title: { en: "What I reach for.", ar: "ما أعتمد عليه." },
      groups: [
        { title: { en: "Machine learning", ar: "تعلم الآلة" }, items: ["Python", "scikit-learn", "PyTorch", "Hugging Face", "Azure ML", "Q-learning", "SMOTE / SMOTEENN", "Model evaluation"] },
        { title: { en: "Simulation & autonomy", ar: "المحاكاة والاستقلالية" }, items: ["Unity", "C#", "A* / NavMesh", "YOLOv9", "OpenCV", "LiDAR safety logic", "Digital twins", "RL environments"] },
        { title: { en: "Product engineering", ar: "هندسة المنتجات" }, items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Node.js", "PostgreSQL", "REST APIs"] },
        { title: { en: "Data & delivery", ar: "البيانات والتسليم" }, items: ["pandas", "NumPy", "Matplotlib", "Docker", "Streamlit", "Git / GitHub", "Vercel", "Technical writing"] },
      ],
    },
    credentials: {
      eyebrow: { en: "Credentials", ar: "الشهادات" },
      title: { en: "The paper trail.", ar: "الأثر الموثّق." },
      intro: {
        en: "Selected certificates across AI, data, backend, business, and facilitation. Available on request as PDFs.",
        ar: "شهادات مختارة في الذكاء الاصطناعي والبيانات والواجهات الخلفية والأعمال والتيسير. متاحة عند الطلب بصيغة PDF.",
      },
    },
    cv: {
      title: { en: "One page, all signal.", ar: "صفحة واحدة، كل الإشارات." },
      body: { en: "A print-friendly overview of experience, education, awards, and skills.", ar: "ملخص جاهز للطباعة عن الخبرة والتعليم والجوائز والمهارات." },
      button: { en: "Open résumé", ar: "افتح السيرة" },
    },
  },
  leadership: {
    hero: {
      eyebrow: { en: "Leadership & community", ar: "القيادة والمجتمع" },
      title: { en: "The best systems are made of people.", ar: "أفضل الأنظمة مصنوعة من الناس." },
      intro: {
        en: "Before I coordinated fleets, I coordinated humans. Student clubs taught me how to recruit, train, delegate, run a room, and build something that keeps going after I leave.",
        ar: "قبل أن أنسّق الأساطيل، نسّقت البشر. علّمتني الأندية الطلابية كيف أستقطب وأدرّب وأفوّض وأدير قاعة وأبني شيئاً يستمر بعد رحيلي.",
      },
    },
    clubs: {
      eyebrow: { en: "Communities built", ar: "مجتمعات بُنيت" },
      title: { en: "Three rooms, three lessons.", ar: "ثلاث غرف، ثلاثة دروس." },
    },
    work: {
      eyebrow: { en: "Facilitation & teaching", ar: "التيسير والتدريس" },
      title: { en: "Standing in front of a room.", ar: "الوقوف أمام قاعة." },
      intro: {
        en: "Teaching is the fastest feedback loop I know. These are the programmes where I turned dense material into sessions people could use.",
        ar: "التدريس أسرع حلقة تغذية راجعة أعرفها. هذه البرامج التي حوّلت فيها المواد الكثيفة إلى جلسات يمكن للناس استخدامها.",
      },
    },
    philosophy: {
      eyebrow: { en: "The method", ar: "المنهج" },
      title: { en: "Build the room, not just the slide deck.", ar: "ابنِ الغرفة، لا العرض فقط." },
      items: [
        { title: { en: "Recruit for curiosity", ar: "استقطب الفضول" }, body: { en: "400 applied to Microsoft Student Club. We accepted ~150 because we optimized for people who would show up and build, not just collect a certificate.", ar: "تقدّم ٤٠٠ إلى نادي مايكروسوفت. قبلنا نحو ١٥٠ لأننا فضّلنا من سيحضر ويبني، لا من يجمع شهادة فقط." } },
        { title: { en: "Train the trainers", ar: "درّب المدرّبين" }, body: { en: "With Greenish, I helped prepare 54 teachers from 27 governorates to run green clubs in secondary schools — turning energy content into games.", ar: "مع Greenish، ساعدت في إعداد ٥٤ معلماً من ٢٧ محافظة لإدارة أندية بيئية في المدارس الثانوية — بتحويل محتوى الطاقة إلى ألعاب." } },
        { title: { en: "Make the room safe", ar: "اجعل القاعة آمنة" }, body: { en: "Facilitation is not performance. It is making it easy for quiet people to contribute and hard for ego to dominate.", ar: "التيسير ليس عرضاً. إنه تسهيل مساهمة الهادئين وصعوبة سيطرة الغرور." } },
      ],
    },
  },
  gallery: {
    hero: {
      eyebrow: { en: "Gallery", ar: "المعرض" },
      title: { en: "Receipts from the field.", ar: "إيصالات من الميدان." },
      intro: {
        en: "Competitions, classrooms, club rooms, and the people who made the work possible. Click any image to open it full-screen.",
        ar: "مسابقات، فصول، غرف أندية، والناس الذين جعلوا العمل ممكناً. اضغط أي صورة لفتحها بالحجم الكامل.",
      },
    },
    groups: {
      conferences: { en: "Conferences & competitions", ar: "المؤتمرات والمسابقات" },
      leadership: { en: "Clubs & community", ar: "الأندية والمجتمع" },
      teaching: { en: "Teaching & facilitation", ar: "التدريس والتيسير" },
    },
    note: {
      en: "A selection of moments from 2023–2026. More on LinkedIn.",
      ar: "مختارات من لحظات ٢٠٢٣–٢٠٢٦. المزيد على LinkedIn.",
    },
  },
  contact: {
    hero: {
      eyebrow: { en: "Contact", ar: "التواصل" },
      title: { en: "Let’s make the next system real.", ar: "لنجعل النظام القادم واقعاً." },
      intro: {
        en: "Whether it’s a role, a research idea, or a product that needs an AI engineer who ships — my inbox is open.",
        ar: "سواء كان دوراً وظيفياً، أو فكرة بحثية، أو منتجاً يحتاج مهندس ذكاء اصطناعي ينفّذ — بريدي مفتوح.",
      },
    },
    form: {
      name: { en: "Your name", ar: "اسمك" },
      email: { en: "Your email", ar: "بريدك الإلكتروني" },
      subject: { en: "What is this about?", ar: "ما موضوع الرسالة؟" },
      message: { en: "Tell me about the problem", ar: "أخبرني عن المشكلة" },
      send: { en: "Open email draft", ar: "افتح مسودة البريد" },
      note: {
        en: "This opens your email client with the message pre-filled. No data is stored on this site.",
        ar: "سيفتح هذا تطبيق البريد لديك بالرسالة جاهزة. لا تُحفظ أي بيانات على هذا الموقع.",
      },
      opened: {
        en: "Your email app should be opening with the message ready.",
        ar: "يُفترض أن يفتح تطبيق بريدك والرسالة جاهزة.",
      },
      placeholderSubject: { en: "Role, collaboration, or project", ar: "دور، تعاون، أو مشروع" },
      placeholderMessage: { en: "A little context, the timeline, and what success looks like.", ar: "سياق مختصر، والجدول الزمني، وما يعنيه النجاح." },
    },
    details: {
      email: { en: "Email", ar: "البريد" },
      location: { en: "Location", ar: "الموقع" },
      availability: { en: "Availability", ar: "التوفر" },
      response: { en: "I usually reply within 2–3 days.", ar: "عادةً أرد خلال ٢–٣ أيام." },
    },
    social: { en: "Find me online", ar: "تجدني على" },
  },
  footer: {
    tagline: { en: "AI engineer, founder, and builder of systems that leave the notebook.", ar: "مهندس ذكاء اصطناعي، مؤسس، وباني أنظمة تخرج من الدفتر." },
    nav: { en: "Navigate", ar: "التنقل" },
    elsewhere: { en: "Elsewhere", ar: "في مكان آخر" },
    rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
    credit: { en: "Designed & built with intention.", ar: "صُمّم وبُني بعناية." },
    backTop: { en: "Back to top", ar: "إلى الأعلى" },
  },
  resume: {
    eyebrow: { en: "Résumé", ar: "السيرة الذاتية" },
    title: { en: "Belal Walid Hussien", ar: "بلال وليد حسين" },
    subtitle: { en: "AI & Machine Learning Engineer", ar: "مهندس ذكاء اصطناعي وتعلّم آلة" },
    profile: { en: "Profile", ar: "الملف" },
    summary: { en: "Summary", ar: "الملخص" },
    training: { en: "Training & Certifications", ar: "التدريب والشهادات" },
    collegeProjects: { en: "College Projects", ar: "مشاريع الكلية" },
    extracurricular: { en: "Extracurricular Activities", ar: "الأنشطة خارج المناهج" },
    experience: { en: "Experience", ar: "الخبرة" },
    projects: { en: "Selected projects", ar: "مشاريع مختارة" },
    education: { en: "Education", ar: "التعليم" },
    awards: { en: "Awards & recognition", ar: "الجوائز والتكريم" },
    skills: { en: "Skills", ar: "المهارات" },
    languages: { en: "Languages", ar: "اللغات" },
    arabic: { en: "Arabic — native", ar: "العربية — اللغة الأم" },
    english: { en: "English — professional", ar: "الإنجليزية — احترافية" },
  },
} as const;
