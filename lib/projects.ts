import type { Localized } from "./i18n";
import type { ImageAsset } from "./site";

export type ProjectCategory = "mobility" | "ai" | "product";
export type ArtworkKind = "nlp" | "clinical" | "voice" | "broker";

export type ProjectLink = {
  type: "github" | "live" | "paper";
  href: string;
  label?: Localized;
};

export type ProjectMetric = {
  value: string;
  label: Localized;
};

export type ProjectTable = {
  headers: Localized<string[]>;
  rows: { label: Localized; values: string[] }[];
};

export type Project = {
  slug: string;
  number: string;
  category: ProjectCategory;
  title: Localized;
  tagline: Localized;
  summary: Localized;
  role: Localized;
  period: Localized;
  stack: string[];
  links: ProjectLink[];
  metrics: ProjectMetric[];
  cover?: ImageAsset;
  artwork?: ArtworkKind;
  accent: string;
  featured: boolean;
  overview: Localized<string>[];
  challenge: Localized;
  approach: { title: Localized; body: Localized }[];
  results: Localized<string>[];
  resultTable?: ProjectTable;
  note?: Localized;
  quote?: Localized;
  gallery: ImageAsset[];
};

export const projects: Project[] = [
  {
    slug: "biber",
    number: "01",
    category: "mobility",
    title: { en: "Biber", ar: "Biber" },
    tagline: {
      en: "An autonomous bike fleet with a hive mind.",
      ar: "أسطول دراجات ذاتي بعقل جماعي.",
    },
    summary: {
      en: "A smart-mobility system that turns any bicycle into a self-riding, sensor-equipped agent — coordinated by a central fleet brain that predicts demand and rebalances itself.",
      ar: "منظومة تنقل ذكي تحوّل أي دراجة إلى وكيل ذاتي الحركة مزوّد بالحساسات — ينسّقه عقل مركزي يتوقع الطلب ويعيد توزيع الأسطول.",
    },
    role: { en: "Founder · AI & simulation lead", ar: "المؤسس · قائد الذكاء الاصطناعي والمحاكاة" },
    period: { en: "2023 — present", ar: "٢٠٢٣ — الآن" },
    stack: ["Unity", "C#", "Python", "YOLOv9", "A*", "Q-learning", "LiDAR"],
    links: [
      { type: "github", href: "https://github.com/belallomar/Biber" },
      { type: "github", href: "https://github.com/belallomar/hive-mind-bike-sim-2d", label: { en: "2D simulation", ar: "محاكاة 2D" } },
      { type: "paper", href: "https://jocc.journals.ekb.eg/article_521598.html" },
    ],
    metrics: [
      { value: "1st", label: { en: "place, college conference", ar: "المركز الأول، مؤتمر الكلية" } },
      { value: "3rd", label: { en: "across 18 universities", ar: "بين ١٨ جامعة" } },
      { value: "150K", label: { en: "EGP research grant", ar: "جنيه منحة بحثية" } },
    ],
    cover: {
      src: "/images/projects/biber/prototype-1.webp",
      width: 1400,
      height: 1867,
      alt: { en: "Biber hardware prototype mounted on a bicycle", ar: "نموذج Biber المثبّت على دراجة" },
    },
    accent: "#c9f36a",
    featured: true,
    overview: [
      {
        en: "In Ismailia, the car is the default. Biber asks a different question: what if the bike became the smarter option — not by building a new bike, but by adding a brain to the one people already own?",
        ar: "في الإسماعيلية، السيارة هي الخيار الافتراضي. يطرح Biber سؤالاً مختلفاً: ماذا لو أصبحت الدراجة الخيار الأذكى — لا ببناء دراجة جديدة، بل بإضافة عقل إلى الدراجة التي يملكها الناس بالفعل؟",
      },
      {
        en: "The system combines a Unity 3D digital twin, an A* routing and obstacle-avoidance stack, YOLOv9 perception with a LiDAR safety envelope, and a central hive-mind dispatcher that handles battery relay handoffs, request chaining, and demand-aware rebalancing.",
        ar: "يجمع النظام بين توأم رقمي ثلاثي الأبعاد في Unity، وحزمة توجيه A* وتفادي عوائق، ورؤية YOLOv9 مع هامش أمان LiDAR، وموزّع مركزي بعقل جماعي يتولى تسليم البطارية وتسلسل الطلبات وإعادة التوزيع الواعية بالطلب.",
      },
    ],
    challenge: {
      en: "Dockless bike-share fails in three predictable ways: bikes cluster where people are not, batteries strand riders mid-trip, and no one wants to walk to a fixed dock. A fleet that only moves is not enough. It has to decide.",
      ar: "يفشل تأجير الدراجات الحر بثلاث طرق متوقعة: تتكدس الدراجات حيث لا يوجد الناس، وتترك البطاريات الركاب في منتصف الطريق، ولا أحد يريد المشي إلى محطة ثابتة. الأسطول الذي يتحرك فقط لا يكفي. عليه أن يقرر.",
    },
    approach: [
      {
        title: { en: "A city as a simulation", ar: "مدينة كمحاكاة" },
        body: {
          en: "We segmented real Google Maps road layers by colour into roads, pavements, and buildings, then rebuilt the district in Unity with calibrated world dimensions, NavMesh baking, and A* routing. The bike sees a city, not a test plane.",
          ar: "قسّمنا طبقات خرائط Google الحقيقية حسب اللون إلى طرق وأرصفة ومبانٍ، ثم أعدنا بناء الحي في Unity بأبعاد عالمية معايرة وNavMesh وتوجيه A*. الدراجة ترى مدينة، لا مستوى اختبار.",
        },
      },
      {
        title: { en: "Perception with a safety envelope", ar: "إدراك مع هامش أمان" },
        body: {
          en: "A forward YOLOv9 camera detects people and vehicles and estimates monocular distance from bounding-box width. A side-facing LiDAR adds a 30 m early-warning zone and a 10 m emergency-stop interlock that overrides navigation.",
          ar: "كاميرا YOLOv9 أمامية تكتشف الناس والمركبات وتقدّر المسافة أحادي العين من عرض الصندوق المحيط. ويضيف LiDAR جانبي منطقة إنذار مبكر عند ٣٠ متراً وقفل توقف طارئ عند ١٠ أمتار يتجاوز الملاحة.",
        },
      },
      {
        title: { en: "The hive mind", ar: "العقل الجماعي" },
        body: {
          en: "A central dispatcher assigns the closest bike with enough battery, monitors rider health and danger zones, and executes mid-trip relay handoffs to a second bike when the first cannot finish. Idle bikes move toward stations predicted to need them, using a reward that balances demand against energy cost.",
          ar: "موزّع مركزي يعيّن أقرب دراجة لديها بطارية كافية، ويراقب سلامة الراكب ومناطق الخطر، وينفّذ تسليماً في منتصف الرحلة إلى دراجة ثانية عندما تعجز الأولى. وتتحرك الدراجات الخاملة نحو المحطات المتوقع احتياجها، بمكافأة توازن بين الطلب وتكلفة الطاقة.",
        },
      },
      {
        title: { en: "A 30-day stress test", ar: "اختبار إجهاد لمدة ٣٠ يوماً" },
        body: {
          en: "The companion 2D simulation compresses a full day into about 60 seconds. It runs 15 bikes, 3 stations, and 60 citizens on a 197×248 city grid, learns hourly demand with tabular Q-learning, and logs every request, abandonment, and battery event.",
          ar: "تضغط محاكاة 2D المرافقة يوماً كاملاً في نحو ٦٠ ثانية. تشغّل ١٥ دراجة و٣ محطات و٦٠ مواطناً على شبكة مدينة ١٩٧×٢٤٨، وتتعلم الطلب الساعي بـQ-learning جدولي، وتسجل كل طلب وتخلٍّ وحدث بطارية.",
        },
      },
    ],
    results: [
      {
        en: "First place at college level and fourth across 18 universities at the 6th Annual Student Conference (2024).",
        ar: "المركز الأول على مستوى الكلية والرابع بين ١٨ جامعة في المؤتمر الطلابي السنوي السادس (٢٠٢٤).",
      },
      {
        en: "Third place across all participating universities at the 7th Annual Student Conference (2025), plus a 150,000 EGP research grant.",
        ar: "المركز الثالث بين كل الجامعات المشاركة في المؤتمر الطلابي السنوي السابع (٢٠٢٥)، مع منحة بحثية ١٥٠٬٠٠٠ جنيه.",
      },
      {
        en: "Published in the Journal of Computing and Communication.",
        ar: "نُشر البحث في مجلة الحوسبة والاتصالات.",
      },
      {
        en: "Built and tested a physical prototype with motorized steering, battery pack, LiDAR, and onboard compute.",
        ar: "بُني واختُبر نموذج مادي بتوجيه محركي وحزمة بطاريات وLiDAR وحوسبة على المتن.",
      },
      {
        en: "The 30-day simulation served 5,182 of 5,184 requests (99.96%) with an online demand MAE of 1.222.",
        ar: "قدّمت محاكاة الثلاثين يوماً ٥٬١٨٢ من ٥٬١٨٤ طلباً (٩٩٫٩٦٪) بمتوسط خطأ مطلق للطلب ١٫٢٢٢.",
      },
    ],
    quote: {
      en: "The hard part is not making a bike move. It is making a fleet agree.",
      ar: "الجزء الصعب ليس تحريك دراجة. بل جعل الأسطول يتفق.",
    },
    gallery: [
      {
        src: "/images/projects/biber/prototype-2.webp",
        width: 1400,
        height: 1867,
        alt: { en: "Biber prototype rear electronics and motor assembly", ar: "إلكترونيات ومحرك نموذج Biber الخلفي" },
        caption: { en: "Rear drive, battery, and control electronics.", ar: "الدفع الخلفي والبطارية وإلكترونيات التحكم." },
      },
      {
        src: "/images/projects/biber/prototype-3.webp",
        width: 1400,
        height: 1867,
        alt: { en: "Biber steering motor and belt assembly", ar: "محرك التوجيه وحزام نموذج Biber" },
        caption: { en: "Motorized steering assembly and belt drive.", ar: "مجموعة التوجيه المحركي والحزام." },
      },
      {
        src: "/images/projects/biber/prototype-4.webp",
        width: 1400,
        height: 1867,
        alt: { en: "Biber handlebar sensor and LiDAR mount", ar: "حساس المقود وحامل LiDAR في Biber" },
        caption: { en: "Handlebar sensors, LiDAR, and onboard compute.", ar: "حساسات المقود وLiDAR والحوسبة على المتن." },
      },
      {
        src: "/images/projects/biber/prototype-5.webp",
        width: 1400,
        height: 1867,
        alt: { en: "Close-up of the Biber prototype controls", ar: "صورة مقربة من أدوات التحكم في نموذج Biber" },
        caption: { en: "The prototype under construction.", ar: "النموذج أثناء البناء." },
      },
      {
        src: "/images/projects/biber/prototype-6.webp",
        width: 1400,
        height: 1867,
        alt: { en: "Full Biber prototype bicycle", ar: "دراجة Biber الكاملة" },
        caption: { en: "The full prototype, ready for a street test.", ar: "النموذج الكامل، جاهزاً لاختبار الشارع." },
      },
      {
        src: "/images/projects/biber/unity-sim.webp",
        width: 1400,
        height: 787,
        alt: { en: "Biber Unity simulation with minimap", ar: "محاكاة Biber في Unity مع خريطة مصغرة" },
        caption: { en: "Unity digital twin with live minimap and route.", ar: "التوأم الرقمي في Unity مع خريطة مصغرة ومسار حي." },
      },
      {
        src: "/images/projects/biber/hive-mind-ui.webp",
        width: 1600,
        height: 704,
        alt: { en: "Biber hive-mind simulation dashboard", ar: "لوحة محاكاة العقل الجماعي في Biber" },
        caption: { en: "The hive-mind dashboard: service, fleet, stations.", ar: "لوحة العقل الجماعي: الخدمة والأسطول والمحطات." },
      },
      {
        src: "/images/portrait/biber-app.webp",
        width: 900,
        height: 1950,
        alt: { en: "Biber companion rider app concept on a phone", ar: "تطبيق Biber المرافق للراكب على الهاتف" },
        caption: { en: "Companion rider app concept.", ar: "تصور تطبيق الراكب المرافق." },
      },
    ],
  },
  {
    slug: "hive-mind-simulation",
    number: "02",
    category: "mobility",
    title: { en: "Hive-Mind Simulation", ar: "محاكاة العقل الجماعي" },
    tagline: {
      en: "A 30-day proving ground for a fleet that learns demand.",
      ar: "ساحة اختبار لثلاثين يوماً لأسطول يتعلم الطلب.",
    },
    summary: {
      en: "A self-contained Unity 2D testbed simulating 15 bikes, 3 stations, and 60 citizens across a real city grid — with tabular Q-learning forecasting demand and a central dispatcher keeping service above 99%.",
      ar: "بيئة اختبار 2D مستقلة في Unity تحاكي ١٥ دراجة و٣ محطات و٦٠ مواطناً على شبكة مدينة حقيقية — مع Q-learning جدولي يتوقع الطلب وموزّع مركزي يحافظ على خدمة تتجاوز ٩٩٪.",
    },
    role: { en: "Simulation & RL engineer", ar: "مهندس محاكاة وتعلم معزز" },
    period: { en: "2026", ar: "٢٠٢٦" },
    stack: ["Unity", "C#", "A*", "Q-learning", "Python", "Matplotlib"],
    links: [{ type: "github", href: "https://github.com/belallomar/hive-mind-bike-sim-2d" }],
    metrics: [
      { value: "99.96%", label: { en: "rides served over 30 days", ar: "من الرحلات قُدّمت خلال ٣٠ يوماً" } },
      { value: "1.222", label: { en: "online demand MAE", ar: "متوسط الخطأ المطلق للطلب" } },
      { value: "5,184", label: { en: "requests simulated", ar: "طلباً تمت محاكاته" } },
    ],
    cover: {
      src: "/images/projects/hive/training-30day.webp",
      width: 2080,
      height: 1365,
      alt: { en: "30-day bike-sharing simulation dashboard", ar: "لوحة محاكاة مشاركة الدراجات لثلاثين يوماً" },
    },
    accent: "#8fc3ff",
    featured: true,
    overview: [
      {
        en: "Before a fleet can run a city, it has to survive a month. This simulation compresses 30 days into minutes, so dispatch rules, rider patience, battery limits, and demand learning can be tested honestly before hardware is on the street.",
        ar: "قبل أن يدير الأسطول مدينة، عليه أن يصمد شهراً. تضغط هذه المحاكاة ٣٠ يوماً في دقائق، حتى تُختبر قواعد التوزيع وصبر الركاب وحدود البطارية وتعلّم الطلب بصدق قبل نزول العتاد إلى الشارع.",
      },
      {
        en: "It is deliberately self-contained: an OnGUI renderer that works under HDRP without custom sprites, deterministic headless runs, file-sentinel automation, and CSV telemetry for every day.",
        ar: "وهي مستقلة عمداً: عارض OnGUI يعمل تحت HDRP دون رسوم أو مواد مخصصة، وتشغيلات بلا واجهة قابلة للتكرار، وأتمتة عبر ملفات الإشارة، وبيانات CSV لكل يوم.",
      },
    ],
    challenge: {
      en: "How do you test a fleet without a fleet? The world needed to be fast enough to run a month, rich enough to expose failure, and honest enough that the results meant something.",
      ar: "كيف تختبر أسطولاً بلا أسطول؟ كان يجب أن يكون العالم سريعاً بما يكفي لتشغيل شهر، وغنيّاً بما يكفي لكشف الفشل، وصادقاً بما يجعل النتائج ذات معنى.",
    },
    approach: [
      {
        title: { en: "Real map, small world", ar: "خريطة حقيقية، عالم صغير" },
        body: {
          en: "The world is a 197×248 cell city grid with 3 stations (West, Central, East), 15 bikes, and 60 persistent citizens. Requests spawn from 06:00 to 20:00, and a full day ends at 24:00.",
          ar: "العالم شبكة مدينة ١٩٧×٢٤٨ خلية بثلاث محطات (غرب، وسط، شرق)، و١٥ دراجة، و٦٠ مواطناً دائماً. تظهر الطلبات من ٠٦:٠٠ إلى ٢٠:٠٠، وينتهي اليوم عند ٢٤:٠٠.",
        },
      },
      {
        title: { en: "Central intelligence, no bike ego", ar: "ذكاء مركزي، بلا غرور للدراجات" },
        body: {
          en: "Bikes never decide. A central hive mind computes cached 8-neighbour A* paths, drains battery only on autonomous deadheads, models rider patience with deadlines, and routes out-of-map trips to a boundary cell while notifying the nearest station.",
          ar: "لا تقرر الدراجات أبداً. يحسب عقل مركزي مسارات A* مخزنة بثمانية جيران، ويستهلك البطارية فقط في التنقل الذاتي، ويحاكي صبر الركاب بمواعيد نهائية، ويوجه الرحلات خارج الخريطة إلى خلية حدودية مع إشعار أقرب محطة.",
        },
      },
      {
        title: { en: "Learning the rhythm of the city", ar: "تعلّم إيقاع المدينة" },
        body: {
          en: "A contextual Q-learning model learns hourly pickups per station across 40 pretraining epochs, then updates online as each day unfolds. A 120-minute lookahead feeds rebalancing decisions.",
          ar: "يتعلم نموذج Q-learning سياقي عدد الرحلات الساعية لكل محطة عبر ٤٠ حقبة تدريب مسبق، ثم يتحدث آنياً مع كل يوم. وتغذي توقعات ١٢٠ دقيقة قرارات إعادة التوزيع.",
        },
      },
      {
        title: { en: "Proof, not vibes", ar: "إثبات، لا انطباعات" },
        body: {
          en: "Every run writes service metrics, abandoned requests, out-of-map rides, battery levels, and RL error to CSV. Screenshots are captured at fixed simulated times so the visual proof matches the data.",
          ar: "كل تشغيل يكتب مقاييس الخدمة والطلبات المتروكة والرحلات خارج الخريطة ومستويات البطارية وخطأ التعلم إلى CSV. وتُلتقط اللقطات في أوقات محاكاة ثابتة لتطابق الأدلة البصرية البيانات.",
        },
      },
    ],
    results: [
      {
        en: "5,184 requests generated; 5,182 served — a 99.96% service rate across 30 simulated days.",
        ar: "٥٬١٨٤ طلباً تم توليده؛ ٥٬١٨٢ قُدّم — معدل خدمة ٩٩٫٩٦٪ خلال ٣٠ يوماً محاكى.",
      },
      {
        en: "Only 2 requests lost to patience, on days 10 and 29.",
        ar: "طلبان فقط ضاعا بسبب نفاد الصبر، في اليومين ١٠ و٢٩.",
      },
      {
        en: "452 out-of-map rides routed to boundary cells, with the nearest station notified.",
        ar: "٤٥٢ رحلة خارج الخريطة وُجهت إلى خلايا حدودية مع إشعار أقرب محطة.",
      },
      {
        en: "One stranded bike recovered; average online demand MAE of 1.222 people/hour.",
        ar: "استُعيدت دراجة واحدة متعطلة؛ ومتوسط الخطأ المطلق للطلب ١٫٢٢٢ شخص/ساعة.",
      },
      {
        en: "The morning peak concentrated at West station; the afternoon peak hit all three stations around 16:00–18:00.",
        ar: "تركزت ذروة الصباح في المحطة الغربية؛ وضربت ذروة العصر المحطات الثلاث حول ١٦:٠٠–١٨:٠٠.",
      },
    ],
    note: {
      en: "This is a simulation, not a deployed service. Its value is in making dispatch failures cheap to find and easy to reproduce.",
      ar: "هذه محاكاة، لا خدمة منشورة. قيمتها في جعل إخفاقات التوزيع رخيصة الاكتشاف وسهلة التكرار.",
    },
    gallery: [
      {
        src: "/images/projects/hive/sim-peak.webp",
        width: 1714,
        height: 754,
        alt: { en: "Hive-mind simulation at the afternoon peak", ar: "محاكاة العقل الجماعي في ذروة العصر" },
        caption: { en: "Afternoon peak: 91 requests, 88 served, 5 bikes moving.", ar: "ذروة العصر: ٩١ طلباً، ٨٨ خُدِمت، ٥ دراجات تتحرك." },
      },
      {
        src: "/images/projects/hive/sim-start.webp",
        width: 1714,
        height: 754,
        alt: { en: "Hive-mind simulation at the start of a day", ar: "محاكاة العقل الجماعي في بداية اليوم" },
        caption: { en: "Start of day: one request, one served, fourteen idle.", ar: "بداية اليوم: طلب واحد، واحد خُدم، أربع عشرة خاملة." },
      },
      {
        src: "/images/projects/hive/sim-midday.webp",
        width: 1714,
        height: 754,
        alt: { en: "Hive-mind simulation at midday", ar: "محاكاة العقل الجماعي في منتصف اليوم" },
        caption: { en: "Midday: 47 requests, 47 served, 3 out-of-map.", ar: "منتصف اليوم: ٤٧ طلباً، ٤٧ خُدمت، ٣ خارج الخريطة." },
      },
      {
        src: "/images/projects/hive/training-30day.webp",
        width: 2080,
        height: 1365,
        alt: { en: "30-day training dashboard with demand, MAE, and heatmap", ar: "لوحة تدريب ٣٠ يوماً بالطلب والخطأ والخريطة الحرارية" },
        caption: { en: "The 30-day dashboard: demand, service, MAE, and hourly heatmap.", ar: "لوحة الثلاثين يوماً: الطلب والخدمة والخطأ والخريطة الحرارية." },
      },
    ],
  },
  {
    slug: "cyberbullying-detector",
    number: "03",
    category: "ai",
    title: { en: "Cyberbullying Detector", ar: "كاشف التنمّر الإلكتروني" },
    tagline: {
      en: "NLP that catches what moderation misses.",
      ar: "معالجة لغة تلتقط ما تفوته الإدارة.",
    },
    summary: {
      en: "An end-to-end text-classification suite comparing TF-IDF + SVM pipelines with a fine-tuned BERT model on 47,692 social-media posts.",
      ar: "حزمة تصنيف نصوص متكاملة تقارن خطوط TF-IDF + SVM بنموذج BERT مُدقّق على ٤٧٬٦٩٢ منشوراً من وسائل التواصل.",
    },
    role: { en: "ML engineer", ar: "مهندس تعلم آلة" },
    period: { en: "2024", ar: "٢٠٢٤" },
    stack: ["Python", "scikit-learn", "SMOTE", "TruncatedSVD", "PyTorch", "Hugging Face", "Streamlit"],
    links: [{ type: "github", href: "https://github.com/belallomar/The_Cyber_Pullying_Detector" }],
    metrics: [
      { value: "47,692", label: { en: "posts analyzed", ar: "منشوراً تم تحليله" } },
      { value: "88.27%", label: { en: "BERT accuracy", ar: "دقة BERT" } },
      { value: "0.9039", label: { en: "best F1 score", ar: "أفضل نتيجة F1" } },
    ],
    artwork: "nlp",
    accent: "#f0b9ff",
    featured: true,
    overview: [
      {
        en: "Online harm is a language problem at scale. Moderation teams cannot read everything, and keyword filters miss context, sarcasm, and coded language. This project asks how far classical ML and a fine-tuned transformer can go on the same dataset — and where each one breaks.",
        ar: "الأذى الرقمي مشكلة لغة على نطاق واسع. لا تستطيع فرق الإدارة قراءة كل شيء، وتفوّت فلاتر الكلمات المفتاحية السياق والسخرية واللغة المشفرة. يسأل هذا المشروع إلى أي مدى يمكن أن يصل تعلم الآلة الكلاسيكي ونموذج محوّل مُدقّق على البيانات نفسها — وأين ينكسر كل منهما.",
      },
    ],
    challenge: {
      en: "The dataset is imbalanced across six categories, the positive class is emotionally expensive to miss, and a false positive can silence someone. The job was not just accuracy — it was understanding the trade-off between recall, latency, and review capacity.",
      ar: "البيانات غير متوازنة عبر ست فئات، وفقدان الحالة الإيجابية مكلف عاطفياً، والإنذار الكاذب قد يُسكت شخصاً. لم تكن المهمة الدقة فقط — بل فهم المقايضة بين الاستدعاء والزمن وسعة المراجعة.",
    },
    approach: [
      {
        title: { en: "Dataset and target", ar: "البيانات والهدف" },
        body: {
          en: "47,692 tweets across religion, age, gender, ethnicity, other cyberbullying, and not-cyberbullying. All five harmful categories were mapped to 1; the rest to 0 for binary detection.",
          ar: "٤٧٬٦٩٢ تغريدة بين الدين والعمر والجنس والعرق وأشكال أخرى والتنمّر غير الموجود. جُمعت الفئات الضارة الخمس إلى ١، والباقي إلى ٠ للكشف الثنائي.",
        },
      },
      {
        title: { en: "A classical baseline", ar: "خط أساس كلاسيكي" },
        body: {
          en: "TF-IDF with 5,000 features and an RBF SVM on undersampled classes established a fast, CPU-only baseline at 84.69% accuracy.",
          ar: "TF-IDF بخمسة آلاف ميزة وSVM بشعاع RBF على فئات مخفّضة أنشأ خط أساس سريعاً على المعالج بدقة ٨٤٫٦٩٪.",
        },
      },
      {
        title: { en: "Tuned, balanced, compressed", ar: "معاير، متوازن، مضغوط" },
        body: {
          en: "The stronger classical pipeline used 1–3 n-grams, 10,000 features, SMOTE, GridSearchCV, and TruncatedSVD to 300 dimensions — reaching 0.9039 F1 while keeping inference lightweight.",
          ar: "استخدم الخط الأقوى n-grams من ١ إلى ٣، و١٠ آلاف ميزة، وSMOTE، وGridSearchCV، وTruncatedSVD إلى ٣٠٠ بُعد — فبلغ F1 ٠٫٩٠٣٩ مع إبقاء الاستدلال خفيفاً.",
        },
      },
      {
        title: { en: "A transformer, fine-tuned", ar: "محوّل مُدقّق" },
        body: {
          en: "bert-base-uncased was fine-tuned for 3 epochs at lr=2e-5, batch size 8, and max length 128. It produced the best accuracy (88.27%) but showed rising evaluation loss, a clear early-stopping signal.",
          ar: "دُقّق bert-base-uncased لثلاث حقب بمعدل تعلم 2e-5 وحجم دفعة ٨ وطول أقصى ١٢٨. حقق أفضل دقة (٨٨٫٢٧٪) لكنه أظهر ارتفاع خسارة التقييم، إشارة واضحة للتوقف المبكر.",
        },
      },
      {
        title: { en: "A usable interface", ar: "واجهة قابلة للاستخدام" },
        body: {
          en: "A Streamlit app lets a reviewer select a model and classify a message, turning the notebooks into a tool instead of a table of numbers.",
          ar: "يتيح تطبيق Streamlit للمراجع اختيار نموذج وتصنيف رسالة، محوّلاً دفاتر الملاحظات إلى أداة بدلاً من جدول أرقام.",
        },
      },
    ],
    results: [
      {
        en: "BERT delivered the highest accuracy at 88.27% and weighted F1 of 0.8774.",
        ar: "قدّم BERT أعلى دقة عند ٨٨٫٢٧٪ وF1 موزون ٠٫٨٧٧٤.",
      },
      {
        en: "The tuned SVM + SMOTE pipeline reached the best F1 (0.9039) with far lower inference cost.",
        ar: "بلغ خط SVM + SMOTE المعاير أفضل F1 (٠٫٩٠٣٩) بتكلفة استدلال أقل بكثير.",
      },
      {
        en: "The comparison makes the real decision explicit: accuracy is not the only production constraint.",
        ar: "المقارنة تجعل القرار الحقيقي واضحاً: الدقة ليست القيد الوحيد في الإنتاج.",
      },
    ],
    resultTable: {
      headers: {
        en: ["Model", "Accuracy", "Precision", "Recall", "F1"],
        ar: ["النموذج", "الدقة", "الإحكام", "الاستدعاء", "F1"],
      },
      rows: [
        { label: { en: "Baseline SVM", ar: "SVM الأساسي" }, values: ["84.69%", "85.29%", "84.69%", "0.8459"] },
        { label: { en: "Tuned SVM + SMOTE + SVD", ar: "SVM + SMOTE + SVD" }, values: ["84.80%", "89.29%", "91.52%", "0.9039"] },
        { label: { en: "Fine-tuned BERT", ar: "BERT المُدقّق" }, values: ["88.27%", "87.53%", "88.27%", "0.8774"] },
      ],
    },
    note: {
      en: "This is a research prototype, not an automated moderation authority. False positives can silence people; any real deployment needs human review, calibration, and an appeal path.",
      ar: "هذا نموذج بحثي، لا سلطة إدارة آلية. الإنذارات الكاذبة قد تُسكت الناس؛ وأي نشر حقيقي يحتاج مراجعة بشرية ومعايرة ومسار طعن.",
    },
    gallery: [],
  },
  {
    slug: "diabetes-prediction",
    number: "04",
    category: "ai",
    title: { en: "Diabetes Prediction", ar: "التنبؤ بالسكري" },
    tagline: {
      en: "A competition-winning clinical ML pipeline.",
      ar: "خط تعلم آلة طبي فائز بمسابقة.",
    },
    summary: {
      en: "A classification pipeline built for the IEEE Suez Canal University challenge — outlier filtering, SMOTEENN balancing, and a tuned Random Forest wrapped in bagging to 97.22% test accuracy.",
      ar: "خط تصنيف بُني لتحدي IEEE بجامعة قناة السويس — تصفية القيم الشاذة، وموازنة SMOTEENN، وغابة عشوائية معايرة داخل تجميع، بدقة اختبار ٩٧٫٢٢٪.",
    },
    role: { en: "ML engineer", ar: "مهندس تعلم آلة" },
    period: { en: "2024", ar: "٢٠٢٤" },
    stack: ["Python", "pandas", "scikit-learn", "imbalanced-learn", "GridSearchCV"],
    links: [{ type: "github", href: "https://github.com/belallomar/Diabeties_AI_Detection" }],
    metrics: [
      { value: "1st", label: { en: "place, IEEE competition", ar: "المركز الأول، مسابقة IEEE" } },
      { value: "97.22%", label: { en: "test accuracy", ar: "دقة الاختبار" } },
      { value: "1.00", label: { en: "recall", ar: "استدعاء" } },
    ],
    artwork: "clinical",
    accent: "#ffb68f",
    featured: true,
    overview: [
      {
        en: "The IEEE SCU challenge asked students across the university to build the strongest diabetes-prediction model on a small clinical dataset. The winning approach was not a bigger model — it was careful cleaning, balanced resampling, and an ensemble that refused to miss a positive case.",
        ar: "طلب تحدي IEEE من طلاب الجامعة بناء أقوى نموذج للتنبؤ بالسكري على بيانات سريرية صغيرة. لم يكن النهج الفائز نموذجاً أكبر — بل تنظيف دقيق، وإعادة معايرة متوازنة، وتجميع يرفض تفويت حالة إيجابية.",
      },
    ],
    challenge: {
      en: "768 records, eight features, class imbalance, and extreme tail values. In a clinical screen, a false negative is more expensive than a false positive — so recall mattered as much as accuracy.",
      ar: "٧٦٨ سجلاً وثماني ميزات وعدم توازن طبقي وقيم متطرفة. في الفحص السريري، السلبية الكاذبة أغلى من الإيجابية الكاذبة — لذا كان الاستدعاء مهماً كالدقة.",
    },
    approach: [
      {
        title: { en: "Clean the tails first", ar: "نظّف الأطراف أولاً" },
        body: {
          en: "Filtered 14 rows with Pregnancies > 12.5 and 2 rows with BMI ≥ 59, leaving 752 records. Extreme values distort split thresholds and synthetic interpolation.",
          ar: "صُفّيت ١٤ صفاً بحمل > ١٢٫٥ وصفّان بمؤشر كتلة ≥ ٥٩، تاركة ٧٥٢ سجلاً. القيم المتطرفة تشوّه حدود التقسيم والاستيفاء الاصطناعي.",
        },
      },
      {
        title: { en: "Balance, then split", ar: "وازن، ثم قسّم" },
        body: {
          en: "SMOTEENN combined oversampling with edited-nearest-neighbour cleaning, producing 538 samples (308 positive, 230 negative), then an 80/20 stratified split.",
          ar: "جمع SMOTEENN بين زيادة العينات وتنظيف الجار الأقرب المعدّل، منتجاً ٥٣٨ عينة (٣٠٨ إيجابية، ٢٣٠ سلبية)، ثم تقسيم طبقي ٨٠/٢٠.",
        },
      },
      {
        title: { en: "Tune the forest", ar: "عاير الغابة" },
        body: {
          en: "A 5-fold GridSearchCV over tree count, depth, split, leaf, and feature strategies selected a balanced Random Forest, then a BaggingClassifier of 20 estimators reduced variance.",
          ar: "اختار GridSearchCV بخمس طيات عبر عدد الأشجار والعمق والتقسيم والأوراق واستراتيجيات الميزات غابة عشوائية متوازنة، ثم قلّل BaggingClassifier بعشرين مقدّراً التباين.",
        },
      },
      {
        title: { en: "Read the confusion matrix", ar: "اقرأ مصفوفة الالتباس" },
        body: {
          en: "The test set had zero false negatives — every positive case was caught — at the cost of three false positives. That is often the right trade in a screening context.",
          ar: "لم تحتوِ مجموعة الاختبار على أي سلبيات كاذبة — أُمسك بكل حالة إيجابية — مقابل ثلاث إيجابيات كاذبة. غالباً ما تكون هذه المقايضة الصحيحة في سياق الفحص.",
        },
      },
    ],
    results: [
      {
        en: "First place across Suez Canal University in the IEEE diabetes-prediction competition.",
        ar: "المركز الأول على مستوى جامعة قناة السويس في مسابقة IEEE للتنبؤ بالسكري.",
      },
      {
        en: "97.22% test accuracy, 95.38% precision, 1.0000 recall, and 0.9764 F1.",
        ar: "دقة اختبار ٩٧٫٢٢٪، وإحكام ٩٥٫٣٨٪، واستدعاء ١٫٠٠٠٠، وF1 ٠٫٩٧٦٤.",
      },
      {
        en: "Test confusion matrix: 43 true negatives, 3 false positives, 0 false negatives, 62 true positives.",
        ar: "مصفوفة الالتباس: ٤٣ سلبية صحيحة، ٣ إيجابيات كاذبة، ٠ سلبيات كاذبة، ٦٢ إيجابية صحيحة.",
      },
    ],
    resultTable: {
      headers: {
        en: ["Metric", "Score"],
        ar: ["المقياس", "النتيجة"],
      },
      rows: [
        { label: { en: "Test accuracy", ar: "دقة الاختبار" }, values: ["97.22%"] },
        { label: { en: "Precision", ar: "الإحكام" }, values: ["95.38%"] },
        { label: { en: "Recall", ar: "الاستدعاء" }, values: ["100.00%"] },
        { label: { en: "F1 score", ar: "نتيجة F1" }, values: ["97.64%"] },
      ],
    },
    note: {
      en: "Resampling before the train/test split can let synthetic neighbours cross the boundary, which can inflate test scores. The honest next step is nested cross-validation and a separate untouched holdout.",
      ar: "إعادة المعايرة قبل تقسيم التدريب/الاختبار قد تسمح لجيران اصطناعيين بعبور الحدود، ما قد يضخم النتائج. الخطوة الصادقة التالية هي تحقق متقاطع متداخل وعينة اختبار منفصلة غير ملموسة.",
    },
    gallery: [],
  },
  {
    slug: "mouslim-ordering",
    number: "05",
    category: "product",
    title: { en: "Mouslim Ordering", ar: "مطعم مسلم — الطلبات" },
    tagline: {
      en: "An Arabic-first restaurant experience, from menu to kitchen.",
      ar: "تجربة مطعم عربية أولاً، من القائمة إلى المطبخ.",
    },
    summary: {
      en: "A full-stack ordering platform for a real Egyptian restaurant: bilingual RTL storefront, cart, accounts, live order timelines, and a role-gated admin dashboard.",
      ar: "منصة طلبات متكاملة لمطعم مصري حقيقي: واجهة عربية RTL، وسلة، وحسابات، ومتابعة طلبات حية، ولوحة إدارة محمية بالأدوار.",
    },
    role: { en: "Full-stack engineer", ar: "مهندس متكامل" },
    period: { en: "2025", ar: "٢٠٢٥" },
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "Zod", "Vitest"],
    links: [
      { type: "live", href: "https://restaurant-ordering-demo-chi.vercel.app" },
      { type: "github", href: "https://github.com/belallomar/restaurant-ordering-demo" },
    ],
    metrics: [
      { value: "11", label: { en: "real menu pages", ar: "صفحات قائمة حقيقية" } },
      { value: "3", label: { en: "role-based experiences", ar: "تجارب حسب الدور" } },
      { value: "100%", label: { en: "server-side pricing", ar: "تسعير من الخادم" } },
    ],
    cover: {
      src: "/images/projects/mouslim/food-tray.webp",
      width: 1000,
      height: 950,
      alt: { en: "Mouslim restaurant food tray with burgers and fries", ar: "صينية طعام مطعم مسلم بالبرجر والبطاطس" },
    },
    accent: "#ff7a3d",
    featured: true,
    overview: [
      {
        en: "Most food-ordering templates treat Arabic as an afterthought: flipped layouts, broken line-height, and menu data invented by a designer. This build starts from the restaurant’s actual printed menu, its real photography, and an RTL-first layout.",
        ar: "معظم قوالب طلبات الطعام تتعامل مع العربية كفكرة لاحقة: تخطيطات مقلوبة وارتفاعات أسطر مكسورة وبيانات قائمة اخترعها مصمم. يبدأ هذا البناء من قائمة المطعم المطبوعة فعلاً، وصوره الحقيقية، وتخطيط RTL أولاً.",
      },
      {
        en: "The platform covers the full loop: browse, cart, checkout, account, order history, and an admin dashboard where staff update status and manage products and categories.",
        ar: "تغطي المنصة الحلقة الكاملة: التصفح والسلة والدفع والحساب وسجل الطلبات ولوحة إدارة يحدّث فيها الفريق الحالة ويدير المنتجات والفئات.",
      },
    ],
    challenge: {
      en: "The hard parts were not visual: protecting prices from the browser, modelling roles safely with row-level security, and making an admin tool simple enough for a restaurant team to use during service.",
      ar: "لم تكن الأجزاء الصعبة بصرية: حماية الأسعار من المتصفح، ونمذجة الأدوار بأمان عبر أمان مستوى الصف، وجعل أداة الإدارة بسيطة بما يكفي لفريق مطعم أثناء الخدمة.",
    },
    approach: [
      {
        title: { en: "Real content, RTL first", ar: "محتوى حقيقي، RTL أولاً" },
        body: {
          en: "Eleven real menu pages, Arabic size labels (وسط، كبير، كبير أوي), Cairo typography, and a warm orange/green/cream brand system. No stock food photography.",
          ar: "إحدى عشرة صفحة قائمة حقيقية، ومسميات أحجام عربية (وسط، كبير، كبير أوي)، وخط Cairo، ونظام ألوان دافئ برتقالي/أخضر/كريمي. لا صور طعام جاهزة.",
        },
      },
      {
        title: { en: "Accounts that mean something", ar: "حسابات لها معنى" },
        body: {
          en: "Supabase email/password auth with confirmation, protected account pages, order history, live status timelines, and delivery or pickup checkout with validated details.",
          ar: "مصادقة بريد وكلمة مرور عبر Supabase مع تأكيد، وصفحات حساب محمية، وسجل طلبات، ومتابعة حالة حية، ودفع للتوصيل أو الاستلام ببيانات مُتحقق منها.",
        },
      },
      {
        title: { en: "The browser cannot set a price", ar: "المتصفح لا يستطيع تحديد سعر" },
        body: {
          en: "Server-side re-pricing through a SECURITY DEFINER Postgres function. Cart contents are validated and re-priced on the server; the client never supplies a total.",
          ar: "إعادة تسعير من الخادم عبر دالة Postgres بـSECURITY DEFINER. تُتحقق محتويات السلة وتُسعّر من جديد على الخادم؛ ولا يرسل العميل أي إجمالي.",
        },
      },
      {
        title: { en: "Admin without the anxiety", ar: "إدارة بلا قلق" },
        body: {
          en: "Role-gated order, product, and category management with filters and search. RLS policies protect every table, and a trigger blocks self-promotion to admin.",
          ar: "إدارة طلبات ومنتجات وفئات محمية بالأدوار مع فلاتر وبحث. تحمي سياسات RLS كل جدول، ويمنع مشغّل ترقية المستخدم نفسه إلى مدير.",
        },
      },
    ],
    results: [
      {
        en: "A deployed, end-to-end ordering experience with real restaurant content.",
        ar: "تجربة طلبات منشورة ومتكاملة بمحتوى مطعم حقيقي.",
      },
      {
        en: "Server-side pricing and RLS on every application table; the browser can never author a price.",
        ar: "تسعير من الخادم وRLS على كل جدول تطبيقي؛ لا يستطيع المتصفح تأليف سعر.",
      },
      {
        en: "Admin order-status updates appear immediately in the customer timeline.",
        ar: "تظهر تحديثات حالة الطلب من الإدارة فوراً في خط زمن العميل.",
      },
      {
        en: "Zod validation in API routes and equivalent Postgres constraints, plus a mock payment clearly labelled as non-financial.",
        ar: "تحقق Zod في مسارات API وقيود Postgres مكافئة، مع دفع تجريبي موسوم بوضوح بأنه غير مالي.",
      },
    ],
    note: {
      en: "The payment layer is a labelled mock; a Paymob provider interface is present but intentionally inert. The project is a demonstration, not a live financial system.",
      ar: "طبقة الدفع تجريبية وموسومة؛ وواجهة مزود Paymob موجودة لكنها معطلة عمداً. المشروع عرض توضيحي، لا نظام مالي حي.",
    },
    gallery: [
      {
        src: "/images/projects/mouslim/storefront.webp",
        width: 900,
        height: 1046,
        alt: { en: "Mouslim restaurant storefront in Egypt", ar: "واجهة مطعم مسلم في مصر" },
        caption: { en: "The real storefront and brand system.", ar: "الواجهة الحقيقية ونظام الهوية." },
      },
      {
        src: "/images/projects/mouslim/food-tray.webp",
        width: 1000,
        height: 950,
        alt: { en: "Mouslim food tray with wrapped burgers and fries", ar: "صينية طعام مسلم بالبرجر المغلف والبطاطس" },
        caption: { en: "Real menu photography, not stock.", ar: "صور قائمة حقيقية، لا صور جاهزة." },
      },
      {
        src: "/images/projects/mouslim/interior.webp",
        width: 1400,
        height: 909,
        alt: { en: "Mouslim restaurant interior dining room", ar: "صالة الطعام داخل مطعم مسلم" },
        caption: { en: "The dining room used in the about page.", ar: "صالة الطعام المستخدمة في صفحة عن المطعم." },
      },
      {
        src: "/images/projects/mouslim/dining.webp",
        width: 1000,
        height: 1173,
        alt: { en: "Brick dining area at Mouslim", ar: "منطقة طعام بالطوب في مطعم مسلم" },
        caption: { en: "Brand warmth translated into interface colour.", ar: "دفء العلامة مترجماً إلى ألوان الواجهة." },
      },
    ],
  },
  {
    slug: "sama3ly",
    number: "06",
    category: "ai",
    title: { en: "Sama3ly", ar: "سمعلي" },
    tagline: {
      en: "A voice-first study partner that quizzes you out loud.",
      ar: "رفيق دراسة صوتي يختبرك بصوت عالٍ.",
    },
    summary: {
      en: "An early prototype of an interactive voice learning assistant: Azure OpenAI generates questions, Whisper transcribes spoken answers, and TTS talks back with feedback.",
      ar: "نموذج مبكر لمساعد تعلم صوتي تفاعلي: يولّد Azure OpenAI الأسئلة، وينسخ Whisper الإجابات المنطوقة، ويعيد TTS التغذية الراجعة صوتاً.",
    },
    role: { en: "AI engineer · product prototype", ar: "مهندس ذكاء اصطناعي · نموذج منتج" },
    period: { en: "2024", ar: "٢٠٢٤" },
    stack: ["Python", "Streamlit", "Azure OpenAI", "Whisper", "Hugging Face", "pyttsx3"],
    links: [{ type: "github", href: "https://github.com/belallomar/Sama3ly" }],
    metrics: [
      { value: "4", label: { en: "steps in the voice loop", ar: "خطوات في حلقة الصوت" } },
      { value: "3", label: { en: "suggestions when wrong", ar: "اقتراحات عند الخطأ" } },
      { value: "1", label: { en: "study partner, out loud", ar: "رفيق دراسة صوتي" } },
    ],
    artwork: "voice",
    accent: "#a8e6cf",
    featured: false,
    overview: [
      {
        en: "Sama3ly — from the Arabic سمعلي, “listen to me” or “quiz me” — started from a simple frustration: reading notes is passive, and most study apps still feel like flashcard decks. The prototype makes the loop conversational and spoken.",
        ar: "بدأ سمعلي من إحباط بسيط: قراءة الملاحظات سلبية، ومعظم تطبيقات الدراسة لا تزال تبدو كبطاقات تعليمية. يجعل النموذج الحلقة محادثة ومنطوقة.",
      },
    ],
    challenge: {
      en: "The loop had to feel like a tutor, not a form: generate a non-repeating question, speak it, record an answer, transcribe it, judge it, explain the gap, and offer a fact — without losing state between Streamlit reruns.",
      ar: "كان يجب أن تبدو الحلقة كمدرّس لا كنموذج إدخال: توليد سؤال غير متكرر، ونطقه، وتسجيل إجابة، ونسخها، والحكم عليها، وشرح الفجوة، وتقديم معلومة — دون فقدان الحالة بين إعادات Streamlit.",
    },
    approach: [
      {
        title: { en: "Question generation", ar: "توليد الأسئلة" },
        body: {
          en: "Azure OpenAI generates a short, clear question on the chosen topic, tracking previous questions in the session to avoid repetition.",
          ar: "يولّد Azure OpenAI سؤالاً قصيراً وواضحاً عن الموضوع المختار، مع تتبع الأسئلة السابقة في الجلسة لتجنب التكرار.",
        },
      },
      {
        title: { en: "Speak, listen, transcribe", ar: "انطق، استمع، انسخ" },
        body: {
          en: "The question is spoken with TTS; the microphone records via sounddevice and soundfile; Whisper large-v3-turbo transcribes the answer through Hugging Face.",
          ar: "يُنطق السؤال بـTTS؛ ويسجل الميكروفون عبر sounddevice وsoundfile؛ وينسخ Whisper large-v3-turbo الإجابة عبر Hugging Face.",
        },
      },
      {
        title: { en: "Judge and teach", ar: "احكم وعلّم" },
        body: {
          en: "The evaluator marks the answer correct or incorrect, gives three actionable suggestions when wrong, adds a related fact, and lets the learner continue or switch topics.",
          ar: "يصنّف المقيّم الإجابة صحيحة أو خاطئة، ويعطي ثلاثة اقتراحات قابلة للتنفيذ عند الخطأ، ويضيف معلومة مرتبطة، ويتيح للمتعلم المتابعة أو تغيير الموضوع.",
        },
      },
    ],
    results: [
      {
        en: "A working voice-first prototype spanning generation, speech, transcription, and evaluation.",
        ar: "نموذج صوتي عامل يغطي التوليد والكلام والنسخ والتقييم.",
      },
      {
        en: "Preserved as an archived learning snapshot with credentials removed.",
        ar: "محفوظ كلمحة تعلم مؤرشفة مع إزالة بيانات الاعتماد.",
      },
    ],
    note: {
      en: "This is an early prototype, not a production tutor. Streamlit reruns and microphone state make the recording loop experimental; the next step would be a proper state machine and a real audio queue.",
      ar: "هذا نموذج مبكر، لا مدرّساً إنتاجياً. إعادات Streamlit وحالة الميكروفون تجعل حلقة التسجيل تجريبية؛ والخطوة التالية آلة حالة مناسبة وقائمة صوتية حقيقية.",
    },
    gallery: [],
  },
  {
    slug: "little-broker",
    number: "07",
    category: "ai",
    title: { en: "Little Broker", ar: "سمسار" },
    tagline: {
      en: "A domain-tuned LLM for Egypt’s apartment hunt.",
      ar: "نموذج لغوي مخصص لسوق الشقق في مصر.",
    },
    summary: {
      en: "A five-person project that fine-tuned Llama 3.1 with Unsloth on ~300k real-estate prompts and shipped a Streamlit assistant for apartment search in Egypt.",
      ar: "مشروع بخمسة أشخاص دقّق Llama 3.1 بـUnsloth على نحو ٣٠٠ ألف استعلام عقاري وأطلق مساعد Streamlit للبحث عن الشقق في مصر.",
    },
    role: { en: "ML engineer · team of five", ar: "مهندس تعلم آلة · فريق من خمسة" },
    period: { en: "2024", ar: "٢٠٢٤" },
    stack: ["Llama 3.1", "Unsloth", "PEFT", "bitsandbytes", "Streamlit", "BeautifulSoup", "RAG"],
    links: [{ type: "github", href: "https://github.com/belallomar/my_little_broker" }],
    metrics: [
      { value: "300K", label: { en: "training prompts generated", ar: "استعلام تدريبي تم توليده" } },
      { value: "5", label: { en: "person team", ar: "أشخاص في الفريق" } },
      { value: "8-bit", label: { en: "optimized training", ar: "تدريب محسّن" } },
    ],
    artwork: "broker",
    accent: "#ffd166",
    featured: false,
    overview: [
      {
        en: "Apartment hunting in Egypt runs on informal brokers and scattered listings. Little Broker (سمسار) explored whether a domain-tuned language model could make search feel like a conversation — “a two-bedroom near the university, under this budget” — instead of twenty open tabs.",
        ar: "يعتمد البحث عن الشقق في مصر على السماسرة غير الرسميين والإعلانات المتناثرة. استكشف سمسار ما إذا كان نموذج لغوي مخصص يمكن أن يجعل البحث محادثة — «شقة بغرفتين قرب الجامعة في هذا النطاق السعري» — بدلاً من عشرين تبويباً.",
      },
    ],
    challenge: {
      en: "The data was messy, the domain was local, and cloud GPU cost was real. The team had to decide between fine-tuning and retrieval, and then make either one run on a budget.",
      ar: "كانت البيانات فوضوية، والمجال محلياً، وتكلفة GPU السحابية حقيقية. كان على الفريق الاختيار بين التدقيق والاسترجاع، ثم جعل أي منهما يعمل بميزانية محدودة.",
    },
    approach: [
      {
        title: { en: "Scrape the real market", ar: "اجمع السوق الحقيقي" },
        body: {
          en: "Listings were collected with BeautifulSoup, normalized, and converted into Alpaca-format prompts — generating up to 300,000 training examples across locations, sizes, and budgets.",
          ar: "جُمعت الإعلانات بـBeautifulSoup، وطُبّعت، وحُوّلت إلى استعلامات بصيغة Alpaca — مولّدة حتى ٣٠٠ ألف مثال تدريبي عبر المواقع والمساحات والميزانيات.",
        },
      },
      {
        title: { en: "Fine-tune with Unsloth", ar: "دقّق بـUnsloth" },
        body: {
          en: "Llama 3.1 was fine-tuned with Unsloth, Accelerate, PEFT, and bitsandbytes 8-bit optimization to keep training feasible without a dedicated cluster.",
          ar: "دُقّق Llama 3.1 بـUnsloth وAccelerate وPEFT وتحسين bitsandbytes 8-bit لإبقاء التدريب ممكناً دون عنقود مخصص.",
        },
      },
      {
        title: { en: "RAG over blind fine-tuning", ar: "الاسترجاع بدل التدقيق الأعمى" },
        body: {
          en: "The team concluded that retrieval-augmented generation was more effective than pure fine-tuning for factual listings, and combined the approaches in the Streamlit app.",
          ar: "خلص الفريق إلى أن التوليد المعزز بالاسترجاع أكثر فعالية من التدقيق المحض للإعلانات الواقعية، ودمج المقاربتين في تطبيق Streamlit.",
        },
      },
    ],
    results: [
      {
        en: "A working Arabic real-estate assistant with a deployed Streamlit interface.",
        ar: "مساعد عقاري عربي عامل بواجهة Streamlit منشورة.",
      },
      {
        en: "A reproducible data pipeline from scraped listings to ~300k Alpaca-format prompts.",
        ar: "خط بيانات قابل للتكرار من الإعلانات المجموعة إلى نحو ٣٠٠ ألف استعلام بصيغة Alpaca.",
      },
      {
        en: "A five-person team shipped the model, app, and documentation together.",
        ar: "فريق من خمسة أشخاص أطلق النموذج والتطبيق والتوثيق معاً.",
      },
    ],
    note: {
      en: "The biggest lesson was deployment reality: a model that trains on a laptop still needs CUDA infrastructure to serve at scale. RAG plus a smaller model was the more practical product bet.",
      ar: "كان أكبر درس هو واقع النشر: النموذج الذي يتدرب على حاسوب محمول لا يزال يحتاج بنية CUDA للخدمة على نطاق واسع. كان الاسترجاع مع نموذج أصغر الرهان العملي.",
    },
    gallery: [],
  },
  {
    slug: "mediator",
    number: "08",
    category: "product",
    title: { en: "Mediator", ar: "ميدياتور" },
    tagline: {
      en: "A clinic records system with three points of view.",
      ar: "نظام سجلات عيادة بثلاث وجهات نظر.",
    },
    summary: {
      en: "A desktop application for doctor–patient records: role-based login, patient search and profiles, medication alternatives and conflicts, and a patient-facing dashboard.",
      ar: "تطبيق سطح مكتب لسجلات الطبيب والمريض: دخول حسب الدور، وبحث وملفات مرضى، وبدائل أدوية وتعارضات، ولوحة للمريض.",
    },
    role: { en: "Desktop application developer", ar: "مطوّر تطبيقات سطح مكتب" },
    period: { en: "2023", ar: "٢٠٢٣" },
    stack: ["C#", ".NET", "SQL Server", "WinForms"],
    links: [{ type: "github", href: "https://github.com/belallomar/Mediator" }],
    metrics: [
      { value: "3", label: { en: "role-based experiences", ar: "تجارب حسب الدور" } },
      { value: "5+", label: { en: "core screens", ar: "شاشات أساسية" } },
      { value: "1", label: { en: "relational source of truth", ar: "مصدر حقيقة علائقي" } },
    ],
    cover: {
      src: "/images/projects/mediator/login.webp",
      width: 1600,
      height: 900,
      alt: { en: "Mediator clinic records login screen", ar: "شاشة دخول نظام ميدياتور" },
    },
    accent: "#7aa7ff",
    featured: false,
    overview: [
      {
        en: "Mediator is a desktop clinic-records application built around three roles: doctors create and search patient records, patients see their own profile and prescriptions, and administrators manage the underlying medicines and diseases.",
        ar: "ميدياتور تطبيق سطح مكتب لسجلات العيادة مبني حول ثلاثة أدوار: ينشئ الأطباء سجلات المرضى ويبحثون فيها، ويرى المرضى ملفاتهم ووصفاتهم، ويدير المسؤولون الأدوية والأمراض الأساسية.",
      },
    ],
    challenge: {
      en: "A clinic record is not a form. It is a permission problem: who can see what, who can change it, and how do you make a doctor’s search fast enough to use during a consultation?",
      ar: "سجل العيادة ليس نموذجاً. إنه مشكلة صلاحيات: من يرى ماذا، ومن يغيّر، وكيف تجعل بحث الطبيب سريعاً بما يكفي للاستخدام أثناء الكشف؟",
    },
    approach: [
      {
        title: { en: "Three doors, one system", ar: "ثلاثة أبواب، نظام واحد" },
        body: {
          en: "Separate login paths for patients, doctors, and administrators, each landing on a different dashboard with its own permissions.",
          ar: "مسارات دخول منفصلة للمرضى والأطباء والمسؤولين، كل منها يهبط على لوحة مختلفة بصلاحياتها.",
        },
      },
      {
        title: { en: "Doctor workflow first", ar: "سير عمل الطبيب أولاً" },
        body: {
          en: "Create a patient from the dashboard, search by name or disease, open a profile, and add or remove records without leaving the flow.",
          ar: "أنشئ مريضاً من اللوحة، وابحث بالاسم أو المرض، وافتح الملف، وأضف أو احذف سجلات دون مغادرة التدفق.",
        },
      },
      {
        title: { en: "Medication intelligence", ar: "ذكاء الأدوية" },
        body: {
          en: "A lookup shows medications, effective alternatives, known conflicts, and the diseases they treat — the information a doctor needs at the moment of prescribing.",
          ar: "يعرض البحث الأدوية والبدائل الفعالة والتعارضات المعروفة والأمراض التي تعالجها — المعلومات التي يحتاجها الطبيب لحظة الوصف.",
        },
      },
    ],
    results: [
      {
        en: "A working Windows desktop app with a SQL Server backend and role-based access.",
        ar: "تطبيق سطح مكتب Windows عامل بخادم SQL Server وصلاحيات حسب الدور.",
      },
      {
        en: "Doctor, patient, and administrator journeys implemented end to end.",
        ar: "رحلات الطبيب والمريض والمسؤول منفذة من البداية للنهاية.",
      },
      {
        en: "A documented roadmap for validation, editable records, and report export.",
        ar: "خارطة طريق موثقة للتحقق والسجلات القابلة للتعديل وتصدير التقارير.",
      },
    ],
    note: {
      en: "This is an academic desktop project. A real clinical deployment would need encryption at rest, audit logging, consent flows, and regulatory review before patient data could touch it.",
      ar: "هذا مشروع أكاديمي لسطح المكتب. النشر السريري الحقيقي يحتاج تشفيراً عند التخزين وتسجيل تدقيق وتدفقات موافقة ومراجعة تنظيمية قبل لمس بيانات المرضى.",
    },
    gallery: [
      {
        src: "/images/projects/mediator/create-patient.webp",
        width: 1600,
        height: 900,
        alt: { en: "Mediator create patient account screen", ar: "شاشة إنشاء حساب مريض في ميدياتور" },
        caption: { en: "Doctor-side patient creation.", ar: "إنشاء مريض من جهة الطبيب." },
      },
      {
        src: "/images/projects/mediator/doctor-search.webp",
        width: 1600,
        height: 900,
        alt: { en: "Mediator doctor search dashboard", ar: "لوحة بحث الطبيب في ميدياتور" },
        caption: { en: "Search across patients or diseases.", ar: "البحث بين المرضى أو الأمراض." },
      },
      {
        src: "/images/projects/mediator/disease-lookup.webp",
        width: 1600,
        height: 900,
        alt: { en: "Mediator medication and disease lookup", ar: "بحث الأدوية والأمراض في ميدياتور" },
        caption: { en: "Medications, alternatives, and conflicts.", ar: "الأدوية والبدائل والتعارضات." },
      },
      {
        src: "/images/projects/mediator/patient-dashboard.webp",
        width: 1600,
        height: 900,
        alt: { en: "Mediator patient dashboard", ar: "لوحة المريض في ميدياتور" },
        caption: { en: "The patient’s own view of diseases and medicines.", ar: "رؤية المريض لأمراضه وأدويتها." },
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

export function getPreviousProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index - 1 + projects.length) % projects.length];
}
