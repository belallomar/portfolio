import type { Localized } from "./i18n";

export type ImageAsset = {
  src: string;
  alt: Localized;
  width: number;
  height: number;
  caption?: Localized;
};

export type ExperienceItem = {
  role: Localized;
  org: Localized;
  period: Localized;
  location?: Localized;
  summary: Localized;
  bullets: Localized<string>[];
  tags?: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: { en: "Founder & AI / Simulation Lead", ar: "المؤسس وقائد الذكاء الاصطناعي والمحاكاة" },
    org: { en: "Biber — autonomous micro-mobility", ar: "Biber — التنقل الذكي" },
    period: { en: "2023 — present", ar: "٢٠٢٣ — الآن" },
    location: { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" },
    summary: {
      en: "Building a smart-bike ecosystem: a Unity digital twin, a hive-mind dispatch engine, YOLOv9 perception, and a companion rider app.",
      ar: "بناء منظومة دراجات ذكية: توأم رقمي في Unity، ومحرك توزيع بعقل جماعي، ورؤية YOLOv9، وتطبيق مرافق للراكب.",
    },
    bullets: [
      {
        en: "Designed the fleet decision layer: nearest-bike dispatch, battery-aware mid-trip relay handoffs, request chaining, and RL demand rebalancing.",
        ar: "صممت طبقة قرارات الأسطول: إرسال أقرب دراجة، وتسليم منتصف الرحلة عند انخفاض البطارية، وتسلسل الطلبات، وإعادة توزيع قائمة على التعلم المعزز.",
      },
      {
        en: "Rebuilt real road maps into a Unity 3D environment with NavMesh, A* routing, dynamic obstacle detours, and a live minimap.",
        ar: "أعدت بناء خرائط طرق حقيقية في بيئة Unity ثلاثية الأبعاد مع NavMesh وتوجيه A* وانحرافات ديناميكية عن العوائق وخريطة مصغرة حية.",
      },
      {
        en: "Integrated YOLOv9 monocular distance estimation and a 30 m / 10 m LiDAR side-collision safety envelope.",
        ar: "دمجت تقدير المسافة أحادي العين عبر YOLOv9 وهامش أمان LiDAR جانبي عند ٣٠ و١٠ أمتار.",
      },
      {
        en: "Won first place at college level, third place across 18 universities, and a 150,000 EGP research grant; co-authored a peer-reviewed paper.",
        ar: "فزت بالمركز الأول على مستوى الكلية والثالث بين ١٨ جامعة ومنحة بحثية ١٥٠ ألف جنيه؛ وشاركت في تأليف ورقة محكّمة.",
      },
    ],
    tags: ["Unity", "C#", "Python", "YOLOv9", "A*", "Q-learning", "LiDAR"],
  },
  {
    role: { en: "Co-founder & Technical Head", ar: "شريك مؤسس ورئيس تقني" },
    org: { en: "Microsoft Student Club — Suez Canal University", ar: "نادي مايكروسوفت الطلابي — جامعة قناة السويس" },
    period: { en: "2024 — present", ar: "٢٠٢٤ — الآن" },
    location: { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" },
    summary: {
      en: "Co-built a technical community from zero with a quality-first admissions model, a year-long curriculum, and a university-wide competition.",
      ar: "شاركت في بناء مجتمع تقني من الصفر بنموذج قبول يضع الجودة أولاً، ومنهج يمتد عاماً، ومسابقة على مستوى الجامعة.",
    },
    bullets: [
      {
        en: "Reviewed 400+ applications and curated a ~150-member cohort focused on depth over volume.",
        ar: "راجعت أكثر من ٤٠٠ طلب واخترت دفعة من نحو ١٥٠ عضواً تركز على العمق لا العدد.",
      },
      {
        en: "Selected team heads, supervised technical sessions, and set the club’s learning roadmap from day one to competition day.",
        ar: "اخترت رؤساء الفرق، وأشرفت على الجلسات التقنية، وحددت خارطة التعلم من اليوم الأول إلى يوم المسابقة.",
      },
      {
        en: "Designed and ran a 100-participant end-of-year competition, half from inside the community and half from across the university.",
        ar: "صممت وأدرت مسابقة نهاية العام بمشاركة ١٠٠ متسابق، نصفهم من المجتمع ونصفهم من الجامعة.",
      },
      {
        en: "The community passed 1,000 social followers and is still running three years later.",
        ar: "تجاوز المجتمع ١٠٠٠ متابع على وسائل التواصل وما زال يعمل بعد ثلاث سنوات.",
      },
    ],
    tags: ["Community", "Curriculum", "Mentoring", "Events"],
  },
  {
    role: { en: "Vice President", ar: "نائب الرئيس" },
    org: { en: "Greenish Student Community", ar: "مجتمع Greenish الطلابي" },
    period: { en: "2024 — 2025", ar: "٢٠٢٤ — ٢٠٢٥" },
    location: { en: "Suez Canal University", ar: "جامعة قناة السويس" },
    summary: {
      en: "Led a student environmental community through a growth year, then helped take its model into secondary schools across Egypt.",
      ar: "قدت مجتمعاً بيئياً طلابياً خلال عام نمو، ثم ساعدت في نقل نموذجه إلى المدارس الثانوية في مصر.",
    },
    bullets: [
      {
        en: "Grew the club from roughly 10 active members to more than 60 through recruitment, sessions, and competition teams.",
        ar: "وسّعت النادي من نحو ١٠ أعضاء نشطين إلى أكثر من ٦٠ عبر الاستقطاب والجلسات وفرق المسابقات.",
      },
      {
        en: "Completed a week-long leadership bootcamp in facilitation, soft skills, and environmental systems.",
        ar: "أتممت معسكراً قيادياً لأسبوع في التيسير والمهارات الناعمة والأنظمة البيئية.",
      },
      {
        en: "Built partnerships with other clubs and learned how to run a room of people with different abilities and motivations.",
        ar: "بنيت شراكات مع أندية أخرى وتعلمت إدارة قاعة تضم أشخاصاً بقدرات ودوافع مختلفة.",
      },
    ],
    tags: ["Leadership", "Environment", "Facilitation", "Partnerships"],
  },
  {
    role: { en: "AI Committee Member & Session Lead", ar: "عضو لجنة الذكاء الاصطناعي وقائد جلسات" },
    org: { en: "IEEE SCU Student Branch", ar: "فرع IEEE بجامعة قناة السويس" },
    period: { en: "2023 — 2025", ar: "٢٠٢٣ — ٢٠٢٥" },
    location: { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" },
    summary: {
      en: "Started in logistics, earned Golden Member, then moved into the AI group to teach unsupervised learning and compete across the university.",
      ar: "بدأت في اللوجستيات وحصلت على العضوية الذهبية، ثم انتقلت إلى مجموعة الذكاء الاصطناعي لتدريس التعلم غير الموجّه والمنافسة على مستوى الجامعة.",
    },
    bullets: [
      {
        en: "Planned a full day of logistics for a university-wide competition and supported event operations end to end.",
        ar: "خططت يوماً كاملاً من اللوجستيات لمسابقة على مستوى الجامعة ودعمت العمليات من البداية للنهاية.",
      },
      {
        en: "Delivered sessions on K-Means, clustering, and the full unsupervised-learning workflow with animated slides and notebooks.",
        ar: "قدمت جلسات عن K-Means والتجميع وسير عمل التعلم غير الموجّه بالكامل بشرائح متحركة ودفاتر ملاحظات.",
      },
      {
        en: "Won first place across the university in the IEEE diabetes-prediction competition.",
        ar: "فزت بالمركز الأول على مستوى الجامعة في مسابقة IEEE للتنبؤ بالسكري.",
      },
    ],
    tags: ["IEEE", "K-Means", "Teaching", "Competitions"],
  },
  {
    role: { en: "Facilitator & Trainer of Trainers", ar: "ميسّر ومدرب مدربين" },
    org: { en: "Greenish · with the European Union", ar: "Greenish · بالشراكة مع الاتحاد الأوروبي" },
    period: { en: "2025", ar: "٢٠٢٥" },
    location: { en: "27 governorates, Egypt", ar: "٢٧ محافظة، مصر" },
    summary: {
      en: "Turned dense environmental content into games and sessions for teachers launching green clubs in secondary schools.",
      ar: "حوّلت المحتوى البيئي الكثيف إلى ألعاب وجلسات لمعلمين يطلقون أندية بيئية في المدارس الثانوية.",
    },
    bullets: [
      {
        en: "Co-trained 54 teachers — two from each of Egypt’s 27 governorates — on running green clubs.",
        ar: "شاركت في تدريب ٥٤ معلماً — اثنين من كل محافظة من محافظات مصر الـ٢٧ — على إدارة الأندية البيئية.",
      },
      {
        en: "Owned the energy track: converting raw technical content into playable, teachable activities.",
        ar: "توليت مسار الطاقة: تحويل المحتوى التقني الخام إلى أنشطة قابلة للعب والتدريس.",
      },
      {
        en: "Facilitated European Union integration sessions for newcomers from Sudan, focused on belonging and community.",
        ar: "يسّرت جلسات اندماج للاتحاد الأوروبي للقادمين من السودان، ركزت على الانتماء والمجتمع.",
      },
    ],
    tags: ["TOT", "Energy", "Games", "EU programme"],
  },
  {
    role: { en: "Programming Instructor", ar: "مدرّس برمجة" },
    org: { en: "iSchool", ar: "iSchool" },
    period: { en: "2024", ar: "٢٠٢٤" },
    location: { en: "Egypt", ar: "مصر" },
    summary: {
      en: "Taught sixth graders their first real programming course and guided them to build complete games from scratch.",
      ar: "درّست طلاب الصف السادس أول دورة برمجة حقيقية لهم وقدتهم لبناء ألعاب كاملة من الصفر.",
    },
    bullets: [
      {
        en: "Handled 40+ students a day across two groups for a two-month programme.",
        ar: "تعاملت مع أكثر من ٤٠ طالباً يومياً في مجموعتين على مدى برنامج من شهرين.",
      },
      {
        en: "Each student shipped a final game project, moving from concepts to a working build.",
        ar: "قدّم كل طالب مشروع لعبة نهائياً، منتقلاً من المفاهيم إلى بناء يعمل.",
      },
      {
        en: "Maintained instructor ratings in the 90s throughout the programme.",
        ar: "حافظت على تقييمات مدرّس في التسعينات طوال البرنامج.",
      },
    ],
    tags: ["Teaching", "Game design", "Mentoring"],
  },
];

export type Club = {
  name: string;
  role: Localized;
  period: Localized;
  metric: string;
  metricLabel: Localized;
  summary: Localized;
  image: ImageAsset;
  highlights: Localized<string>[];
  accent: string;
};

export const clubs: Club[] = [
  {
    name: "Greenish",
    role: { en: "Vice President", ar: "نائب الرئيس" },
    period: { en: "2023 — 2025", ar: "٢٠٢٣ — ٢٠٢٥" },
    metric: "10 → 60",
    metricLabel: { en: "members in one growth year", ar: "عضواً في عام نمو واحد" },
    summary: {
      en: "A student environmental community that became a national green-club programme. I joined as a member, left as vice president, and returned as a trainer.",
      ar: "مجتمع طلابي بيئي تحوّل إلى برنامج وطني للأندية الخضراء. انضممت عضواً، وخرجت نائباً للرئيس، وعدت مدرّباً.",
    },
    image: {
      src: "/images/leadership/greenish-club.webp",
      width: 1400,
      height: 1050,
      alt: { en: "Greenish club members under a large tree", ar: "أعضاء نادي Greenish تحت شجرة كبيرة" },
    },
    highlights: [
      { en: "Grew the club from 10 to 60+ members", ar: "وسّع النادي من ١٠ إلى أكثر من ٦٠ عضواً" },
      { en: "Completed a week-long facilitation bootcamp", ar: "أتم معسكر تيسير لمدة أسبوع" },
      { en: "Helped train 54 teachers across 27 governorates", ar: "ساعد في تدريب ٥٤ معلماً في ٢٧ محافظة" },
    ],
    accent: "#c9f36a",
  },
  {
    name: "Microsoft Student Club",
    role: { en: "Co-founder & Technical Head", ar: "شريك مؤسس ورئيس تقني" },
    period: { en: "2024 — present", ar: "٢٠٢٤ — الآن" },
    metric: "400 → 150",
    metricLabel: { en: "applicants → curated members", ar: "متقدماً → عضو مختار" },
    summary: {
      en: "A quality-first technical community at Suez Canal University. We built the curriculum, the team, and a competition that filled a hall.",
      ar: "مجتمع تقني يضع الجودة أولاً في جامعة قناة السويس. بنينا المنهج والفريق ومسابقة ملأت القاعة.",
    },
    image: {
      src: "/images/leadership/microsoft-golden.webp",
      width: 1800,
      height: 1013,
      alt: { en: "Microsoft Student Club golden members group photo", ar: "صورة جماعية لأعضاء نادي مايكروسوفت الذهبيين" },
    },
    highlights: [
      { en: "400 applicants, ~150 accepted", ar: "٤٠٠ متقدم، قُبل نحو ١٥٠" },
      { en: "100-participant university competition", ar: "مسابقة جامعية بـ١٠٠ مشارك" },
      { en: "1,000+ social followers, still running", ar: "أكثر من ١٠٠٠ متابع، وما زال يعمل" },
    ],
    accent: "#8fc3ff",
  },
  {
    name: "IEEE SCU",
    role: { en: "AI Committee & Logistics", ar: "لجنة الذكاء الاصطناعي واللوجستيات" },
    period: { en: "2023 — 2025", ar: "٢٠٢٣ — ٢٠٢٥" },
    metric: "1st",
    metricLabel: { en: "place, university-wide AI competition", ar: "المركز الأول في مسابقة ذكاء اصطناعي جامعية" },
    summary: {
      en: "From Golden Member in logistics to teaching unsupervised learning and winning the branch’s diabetes-prediction challenge.",
      ar: "من عضو ذهبي في اللوجستيات إلى تدريس التعلم غير الموجّه والفوز بتحدي التنبؤ بالسكري في الفرع.",
    },
    image: {
      src: "/images/leadership/ieee-group.webp",
      width: 2200,
      height: 733,
      alt: { en: "IEEE SCU student branch group photo", ar: "صورة جماعية لفرع IEEE بجامعة قناة السويس" },
    },
    highlights: [
      { en: "Golden Member in logistics", ar: "عضو ذهبي في اللوجستيات" },
      { en: "Sessions on K-Means & unsupervised learning", ar: "جلسات عن K-Means والتعلم غير الموجّه" },
      { en: "1st place, IEEE diabetes competition", ar: "المركز الأول في مسابقة السكري بـIEEE" },
    ],
    accent: "#f0b9ff",
  },
];

export const facilitation = [
  {
    title: { en: "Greenish × European Union", ar: "Greenish × الاتحاد الأوروبي" },
    role: { en: "Trainer of Trainers & Facilitator", ar: "مدرب مدربين وميسّر" },
    period: { en: "2025", ar: "٢٠٢٥" },
    metric: "54",
    metricLabel: { en: "teachers trained across 27 governorates", ar: "معلماً دُرّبوا في ٢٧ محافظة" },
    summary: {
      en: "Designed playful energy sessions for teachers launching green clubs in secondary schools, then facilitated EU integration meetings for newcomers from Sudan.",
      ar: "صممت جلسات طاقة تفاعلية لمعلمين يطلقون أندية بيئية في المدارس الثانوية، ثم يسّرت لقاءات اندماج للاتحاد الأوروبي للقادمين من السودان.",
    },
    image: "/images/leadership/greenish-teachers.webp",
  },
  {
    title: { en: "iSchool", ar: "iSchool" },
    role: { en: "Programming Instructor", ar: "مدرّس برمجة" },
    period: { en: "2024", ar: "٢٠٢٤" },
    metric: "90s",
    metricLabel: { en: "instructor ratings across the programme", ar: "تقييمات المدرّس طوال البرنامج" },
    summary: {
      en: "Taught 40+ sixth graders a day, across two groups, for two months — ending with each student building a game from scratch.",
      ar: "درّست أكثر من ٤٠ طالباً في الصف السادس يومياً، في مجموعتين، لمدة شهرين — وانتهى كل طالب ببناء لعبة من الصفر.",
    },
    image: "/images/work/ischool-title.webp",
  },
  {
    title: { en: "IEEE AI Sessions", ar: "جلسات IEEE للذكاء الاصطناعي" },
    role: { en: "Session Lead", ar: "قائد جلسات" },
    period: { en: "2024 — 2025", ar: "٢٠٢٤ — ٢٠٢٥" },
    metric: "2",
    metricLabel: { en: "competitions entered, 1st place in one", ar: "مسابقتان، والمركز الأول في إحداهما" },
    summary: {
      en: "Built animated lessons and notebooks that took members from clustering intuition to a working K-Means pipeline, then coached competition teams.",
      ar: "بنيت دروساً متحركة ودفاتر ملاحظات تأخذ الأعضاء من حدس التجميع إلى خط عمل K-Means يعمل، ثم دربت فرق المسابقات.",
    },
    image: "/images/portrait/speaker-ieee.webp",
  },
];

export type Award = {
  title: Localized;
  org: Localized;
  year: string;
  kind: "award" | "grant" | "publication" | "membership";
  featured?: boolean;
};

export const awards: Award[] = [
  {
    title: { en: "First place — ITI × Harvard CS50x final project", ar: "المركز الأول — مشروع CS50x النهائي مع ITI وهارفارد" },
    org: { en: "Information Technology Institute (ITI)", ar: "معهد تكنولوجيا المعلومات" },
    year: "2023",
    kind: "award",
    featured: true,
  },
  {
    title: { en: "First place — Annual Student Research Conference, college level", ar: "المركز الأول — مؤتمر الطلاب البحثي السنوي، مستوى الكلية" },
    org: { en: "Faculty of Science, Suez Canal University", ar: "كلية العلوم، جامعة قناة السويس" },
    year: "2024",
    kind: "award",
    featured: true,
  },
  {
    title: { en: "Fourth place — Annual Student Research Conference across 18 universities", ar: "المركز الرابع — مؤتمر الطلاب البحثي بين ١٨ جامعة" },
    org: { en: "Suez Canal University", ar: "جامعة قناة السويس" },
    year: "2024",
    kind: "award",
  },
  {
    title: { en: "First place — IEEE diabetes prediction competition", ar: "المركز الأول — مسابقة IEEE للتنبؤ بالسكري" },
    org: { en: "IEEE SCU Student Branch", ar: "فرع IEEE بجامعة قناة السويس" },
    year: "2024",
    kind: "award",
    featured: true,
  },
  {
    title: { en: "Third place — 7th Annual Student Conference across all universities", ar: "المركز الثالث — المؤتمر الطلابي السنوي السابع بين كل الجامعات" },
    org: { en: "Suez Canal University", ar: "جامعة قناة السويس" },
    year: "2025",
    kind: "award",
    featured: true,
  },
  {
    title: { en: "EGP 150,000 research grant — Biber", ar: "منحة بحثية ١٥٠٬٠٠٠ جنيه — Biber" },
    org: { en: "Suez Canal University", ar: "جامعة قناة السويس" },
    year: "2025",
    kind: "grant",
    featured: true,
  },
  {
    title: { en: "Peer-reviewed publication — Biber", ar: "ورقة بحثية محكّمة — Biber" },
    org: { en: "Journal of Computing and Communication", ar: "مجلة الحوسبة والاتصالات" },
    year: "2025",
    kind: "publication",
    featured: true,
  },
  {
    title: { en: "Golden Member — IEEE SCU Logistics", ar: "عضو ذهبي — لوجستيات IEEE" },
    org: { en: "IEEE SCU Student Branch", ar: "فرع IEEE بجامعة قناة السويس" },
    year: "2024",
    kind: "membership",
  },
  {
    title: { en: "Golden Member — Microsoft Student Club", ar: "عضو ذهبي — نادي مايكروسوفت الطلابي" },
    org: { en: "Microsoft Learn Student Ambassadors", ar: "سفراء مايكروسوفت للتعلم" },
    year: "2025",
    kind: "membership",
  },
];

export type Credential = {
  title: Localized;
  issuer: Localized;
  year: string;
  group: "ai" | "foundations" | "human";
  image?: string;
};

export const credentials: Credential[] = [
  {
    title: { en: "AI & Data Science — 6-month professional track", ar: "الذكاء الاصطناعي وعلوم البيانات — مسار احترافي ٦ أشهر" },
    issuer: { en: "DEPI · MCIT · Microsoft", ar: "DEPI · وزارة الاتصالات · مايكروسوفت" },
    year: "2024",
    group: "ai",
  },
  {
    title: { en: "Reinforcement Learning Specialization", ar: "تخصص التعلم المعزز" },
    issuer: { en: "University of Alberta · Coursera", ar: "جامعة ألبرتا · Coursera" },
    year: "2024",
    group: "ai",
  },
  {
    title: { en: "Database Fundamentals", ar: "أساسيات قواعد البيانات" },
    issuer: { en: "MaharaTech · ITIDA", ar: "مهارة تك · إيتيدا" },
    year: "2024",
    group: "ai",
  },
  {
    title: { en: "CS50x — Introduction to Computer Science", ar: "CS50x — مقدمة علوم الحاسب" },
    issuer: { en: "Harvard University · ITI", ar: "جامعة هارفارد · معهد تكنولوجيا المعلومات" },
    year: "2023",
    group: "foundations",
    image: "/images/certificates/cs50-iti.webp",
  },
  {
    title: { en: "ALX Founder Academy", ar: "أكاديمية المؤسسين ALX" },
    issuer: { en: "ALX", ar: "ALX" },
    year: "2024",
    group: "foundations",
    image: "/images/certificates/alx-founder.webp",
  },
  {
    title: { en: "Backend Fundamentals with Node.js", ar: "أساسيات الواجهة الخلفية بـNode.js" },
    issuer: { en: "Professional certificate", ar: "شهادة مهنية" },
    year: "2024",
    group: "foundations",
    image: "/images/certificates/backend-nodejs.webp",
  },
  {
    title: { en: "Employability Skills Track", ar: "مسار مهارات التوظيف" },
    issuer: { en: "Aspire · USAID", ar: "Aspire · الوكالة الأمريكية للتنمية" },
    year: "2024",
    group: "human",
    image: "/images/certificates/employability-skills.webp",
  },
  {
    title: { en: "Introduction to Digital Business Skills", ar: "مقدمة في مهارات الأعمال الرقمية" },
    issuer: { en: "HP Foundation", ar: "مؤسسة HP" },
    year: "2024",
    group: "human",
  },
  {
    title: { en: "Business English", ar: "إنجليزية الأعمال" },
    issuer: { en: "DEPI · MCIT", ar: "DEPI · وزارة الاتصالات" },
    year: "2024",
    group: "human",
    image: "/images/certificates/depi-business-english.webp",
  },
  {
    title: { en: "Python Development Fundamentals", ar: "أساسيات تطوير Python" },
    issuer: { en: "Professional certificate", ar: "شهادة مهنية" },
    year: "2024",
    group: "foundations",
  },
];

export const skills = [
  {
    title: { en: "Machine learning", ar: "تعلم الآلة" },
    items: ["Python", "scikit-learn", "PyTorch", "Hugging Face", "Azure ML", "Q-learning", "SMOTE / SMOTEENN", "Model evaluation"],
  },
  {
    title: { en: "Simulation & autonomy", ar: "المحاكاة والاستقلالية" },
    items: ["Unity", "C#", "A* / NavMesh", "YOLOv9", "OpenCV", "LiDAR safety logic", "Digital twins", "RL environments"],
  },
  {
    title: { en: "Product engineering", ar: "هندسة المنتجات" },
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Node.js", "PostgreSQL", "REST APIs"],
  },
  {
    title: { en: "Data & delivery", ar: "البيانات والتسليم" },
    items: ["pandas", "NumPy", "Matplotlib", "Docker", "Streamlit", "Git / GitHub", "Vercel", "Technical writing"],
  },
];

export type LabItem = {
  title: string;
  description: Localized;
  year: string;
  href: string;
  tags: string[];
};

export const lab: LabItem[] = [
  {
    title: "Gmail AI Reader",
    description: {
      en: "A local-first agent that triages Gmail, rescues legitimate spam, auto-accepts LinkedIn invites, and pings WhatsApp for job offers.",
      ar: "وكيل محلي يفرز Gmail، وينقذ الرسائل الشرعية من المهملات، ويقبل دعوات LinkedIn، وينبّه واتساب عند عروض العمل.",
    },
    year: "2026",
    href: "https://github.com/belallomar/Gmail_AI_Reader",
    tags: ["LLM agents", "Playwright", "Automation"],
  },
  {
    title: "Enigma Cipher",
    description: {
      en: "A C++ encryption machine inspired by the WWII Enigma — my ITI × Harvard CS50x final project and first-place win.",
      ar: "آلة تشفير بلغة C++ مستوحاة من إنجما الحرب العالمية الثانية — مشروعي النهائي في CS50x وفوزه بالمركز الأول.",
    },
    year: "2023",
    href: "https://github.com/belallomar",
    tags: ["C++", "Cryptography", "CS50x"],
  },
  {
    title: "XOR MLP from scratch",
    description: {
      en: "A 2-2-1 multilayer perceptron learning XOR with sigmoid activations and backprop — no deep-learning framework.",
      ar: "شبكة عصبية ٢-٢-١ تتعلم XOR بدوال سيجمويد والانتشار العكسي — دون أي إطار تعلم عميق.",
    },
    year: "2024",
    href: "https://github.com/belallomar/XOR_MLP_AI_no_libraries",
    tags: ["Neural nets", "NumPy", "From scratch"],
  },
  {
    title: "Hugging Face Language",
    description: {
      en: "A Streamlit app for Arabic, English, Russian, and Chinese translation plus English grammar correction.",
      ar: "تطبيق Streamlit للترجمة بين العربية والإنجليزية والروسية والصينية وتصحيح قواعد الإنجليزية.",
    },
    year: "2024",
    href: "https://github.com/belallomar/Huggingface_Language",
    tags: ["Transformers", "Streamlit", "NLP"],
  },
  {
    title: "Biber Web Concept",
    description: {
      en: "An early HTML/CSS/JS storefront for the Biber idea, with bike listings, a detail view, and a localStorage cart.",
      ar: "واجهة متجر مبكرة بـHTML/CSS/JS لفكرة Biber، بقوائم دراجات وصفحة تفاصيل وسلة محفوظة محلياً.",
    },
    year: "2024",
    href: "https://github.com/belallomar/Biber_Web_design",
    tags: ["Vanilla JS", "Front-end", "Concept"],
  },
  {
    title: "Autonomous Lab",
    description: {
      en: "A zero-dependency Node.js slugify utility with architecture notes, ADRs, and a full test suite.",
      ar: "أداة slugify بـNode.js بلا اعتماديات، مع ملاحظات معمارية وقرارات موثقة وحزمة اختبارات كاملة.",
    },
    year: "2026",
    href: "https://github.com/belallomar/autonomous-lab",
    tags: ["Node.js", "Testing", "Architecture"],
  },
];

export type GalleryItem = ImageAsset & { group: "conferences" | "leadership" | "teaching" };

export const gallery: GalleryItem[] = [
  {
    src: "/images/portrait/dean-award.webp",
    width: 1800,
    height: 1350,
    group: "conferences",
    alt: { en: "Belal holding his first-place certificate with the college dean", ar: "بلال يحمل شهادة المركز الأول مع عميد الكلية" },
    caption: { en: "First place at the 6th Annual Student Conference, with the dean of the Faculty of Science.", ar: "المركز الأول في المؤتمر الطلابي السنوي السادس مع عميد كلية العلوم." },
  },
  {
    src: "/images/gallery/winners-6th.webp",
    width: 1800,
    height: 1350,
    group: "conferences",
    alt: { en: "Winners of the 6th Annual Student Conference on the university steps", ar: "الفائزون في المؤتمر الطلابي السنوي السادس على درج الجامعة" },
    caption: { en: "The 6th Annual Student Conference cohort — first place in the college, fourth across 18 universities.", ar: "دفعة المؤتمر الطلابي السنوي السادس — الأول على الكلية والرابع بين ١٨ جامعة." },
  },
  {
    src: "/images/gallery/paper-book.webp",
    width: 1600,
    height: 2133,
    group: "conferences",
    alt: { en: "Published conference book containing Belal's research abstract", ar: "كتاب المؤتمر المنشور الذي يضم ملخص بحث بلال" },
    caption: { en: "The published conference book with the Biber abstract.", ar: "كتاب المؤتمر المنشور مع ملخص Biber." },
  },
  {
    src: "/images/gallery/paper-abstract.webp",
    width: 1800,
    height: 1350,
    group: "conferences",
    alt: { en: "Close-up of Belal's published research abstract", ar: "صورة مقربة من ملخص البحث المنشور لبلال" },
    caption: { en: "Biber’s abstract in print — the first public version of the idea.", ar: "ملخص Biber مطبوعاً — أول نسخة علنية من الفكرة." },
  },
  {
    src: "/images/portrait/presenting.webp",
    width: 900,
    height: 1350,
    group: "conferences",
    alt: { en: "Belal presenting on stage with a microphone", ar: "بلال يقدّم على المسرح بميكروفون" },
    caption: { en: "Presenting the Biber paper at the conference.", ar: "تقديم ورقة Biber في المؤتمر." },
  },
  {
    src: "/images/gallery/teammate.webp",
    width: 1400,
    height: 1867,
    group: "conferences",
    alt: { en: "Belal with a teammate holding conference badges", ar: "بلال مع زميل يحملان شارات المؤتمر" },
    caption: { en: "Conference day with the team.", ar: "يوم المؤتمر مع الفريق." },
  },
  {
    src: "/images/gallery/team-3rd.webp",
    width: 1600,
    height: 1219,
    group: "conferences",
    alt: { en: "Biber team holding the third-place award at the 7th conference", ar: "فريق Biber يحمل جائزة المركز الثالث في المؤتمر السابع" },
    caption: { en: "Third place across all universities at the 7th Annual Student Conference.", ar: "المركز الثالث بين كل الجامعات في المؤتمر الطلابي السنوي السابع." },
  },
  {
    src: "/images/gallery/winning-3rd.webp",
    width: 1400,
    height: 933,
    group: "conferences",
    alt: { en: "Team celebrating with the third-place medal", ar: "الفريق يحتفل بميدالية المركز الثالث" },
    caption: { en: "The 3rd-place medal and the 150,000 EGP grant year.", ar: "ميدالية المركز الثالث وعام منحة الـ١٥٠ ألف جنيه." },
  },
  {
    src: "/images/gallery/colleagues-7th.webp",
    width: 1800,
    height: 1350,
    group: "conferences",
    alt: { en: "Students seated in the conference auditorium", ar: "طلاب جالسون في قاعة المؤتمر" },
    caption: { en: "In the room at the 7th Annual Student Conference.", ar: "في قاعة المؤتمر الطلابي السنوي السابع." },
  },
  {
    src: "/images/leadership/greenish-club.webp",
    width: 1400,
    height: 1050,
    group: "leadership",
    alt: { en: "Greenish members under a tree", ar: "أعضاء Greenish تحت شجرة" },
    caption: { en: "Greenish: the community that taught me how to build a room.", ar: "Greenish: المجتمع الذي علّمني كيف أبني غرفة." },
  },
  {
    src: "/images/leadership/greenish-session.webp",
    width: 1800,
    height: 1200,
    group: "leadership",
    alt: { en: "Belal facilitating a Greenish session for teachers", ar: "بلال ييسّر جلسة Greenish للمعلمين" },
    caption: { en: "Facilitating the energy track for green-club teachers.", ar: "تيسير مسار الطاقة لمعلمي الأندية البيئية." },
  },
  {
    src: "/images/leadership/greenish-team.webp",
    width: 1800,
    height: 1200,
    group: "leadership",
    alt: { en: "Greenish technical team group photo", ar: "صورة جماعية للفريق التقني في Greenish" },
    caption: { en: "The technical team behind the teacher-training programme.", ar: "الفريق التقني وراء برنامج تدريب المعلمين." },
  },
  {
    src: "/images/leadership/greenish-board.webp",
    width: 1400,
    height: 1050,
    group: "leadership",
    alt: { en: "Greenish club board members", ar: "أعضاء مجلس إدارة نادي Greenish" },
    caption: { en: "The board that grew the club from 10 to 60+ members.", ar: "المجلس الذي وسّع النادي من ١٠ إلى أكثر من ٦٠ عضواً." },
  },
  {
    src: "/images/leadership/ieee-group.webp",
    width: 2200,
    height: 733,
    group: "leadership",
    alt: { en: "IEEE SCU members in a park", ar: "أعضاء IEEE في حديقة" },
    caption: { en: "IEEE SCU: logistics, AI sessions, and a first-place competition.", ar: "IEEE: لوجستيات وجلسات ذكاء اصطناعي ومسابقة بالمركز الأول." },
  },
  {
    src: "/images/leadership/ieee-golden.webp",
    width: 1000,
    height: 1000,
    group: "leadership",
    alt: { en: "IEEE golden member recognition", ar: "تكريم العضوية الذهبية في IEEE" },
    caption: { en: "Golden Member recognition from IEEE SCU.", ar: "تكريم العضوية الذهبية من IEEE." },
  },
  {
    src: "/images/leadership/microsoft-golden.webp",
    width: 1800,
    height: 1013,
    group: "leadership",
    alt: { en: "Microsoft Student Club golden members", ar: "الأعضاء الذهبيون في نادي مايكروسوفت" },
    caption: { en: "Microsoft Student Club golden members — the cohort we curated.", ar: "الأعضاء الذهبيون في نادي مايكروسوفت — الدفعة التي اخترناها." },
  },
  {
    src: "/images/leadership/microsoft-thanks.webp",
    width: 1200,
    height: 1200,
    group: "leadership",
    alt: { en: "Thank-you post from the Microsoft club at season end", ar: "منشور شكر من نادي مايكروسوفت في نهاية الموسم" },
    caption: { en: "Season-end thanks from the Microsoft club team.", ar: "شكر نهاية الموسم من فريق نادي مايكروسوفت." },
  },
  {
    src: "/images/portrait/microsoft-banner.webp",
    width: 1400,
    height: 1867,
    group: "leadership",
    alt: { en: "Belal beside the Microsoft Student Ambassadors banner", ar: "بلال بجانب لافتة سفراء مايكروسوفت" },
    caption: { en: "Microsoft Learn Student Ambassadors — technical head and co-founder.", ar: "سفراء مايكروسوفت للتعلم — رئيس تقني وشريك مؤسس." },
  },
  {
    src: "/images/work/ischool-title.webp",
    width: 1280,
    height: 720,
    group: "teaching",
    alt: { en: "iSchool Grade 6 session title slide", ar: "شريحة عنوان جلسة الصف السادس في iSchool" },
    caption: { en: "iSchool Grade 6: the first step into programming for 40+ students a day.", ar: "iSchool الصف السادس: أول خطوة في البرمجة لأكثر من ٤٠ طالباً يومياً." },
  },
  {
    src: "/images/work/ischool-group-2.webp",
    width: 1280,
    height: 681,
    group: "teaching",
    alt: { en: "iSchool students with their instructor", ar: "طلاب iSchool مع مدرّسهم" },
    caption: { en: "The iSchool cohort at the end of the game-building programme.", ar: "دفعة iSchool في نهاية برنامج بناء الألعاب." },
  },
  {
    src: "/images/portrait/speaker-ieee.webp",
    width: 1400,
    height: 1750,
    group: "teaching",
    alt: { en: "IEEE Tech Nights speaker poster featuring Belal", ar: "بوستر متحدثي IEEE Tech Nights ويظهر فيه بلال" },
    caption: { en: "IEEE Tech Nights — invited speaker and moderator for the AI track.", ar: "IEEE Tech Nights — متحدث ومدير جلسات لمسار الذكاء الاصطناعي." },
  },
  {
    src: "/images/leadership/greenish-mentor.webp",
    width: 1800,
    height: 1200,
    group: "teaching",
    alt: { en: "Belal working with teachers during a Greenish workshop", ar: "بلال يعمل مع المعلمين في ورشة Greenish" },
    caption: { en: "Working with teachers on turning energy content into games.", ar: "العمل مع المعلمين على تحويل محتوى الطاقة إلى ألعاب." },
  },
];

export const education = {
  degree: { en: "B.Sc. Computer Science", ar: "بكالوريوس علوم الحاسب" },
  school: { en: "Suez Canal University — Faculty of Science", ar: "جامعة قناة السويس — كلية العلوم" },
  period: { en: "Graduated 2025", ar: "تخرّج ٢٠٢٥" },
  location: { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" },
};
