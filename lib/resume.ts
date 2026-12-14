export type Localized = { en: string; ar: string };

export type ResumeBullet = Localized;

export type ResumeExperienceItem = {
  role: Localized;
  org: Localized;
  period: Localized;
  bullets: ResumeBullet[];
};

export const resume = {
  name: { en: "Belal Omar", ar: "بلال عمر" },
  location: { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" },
  phone: { en: "01153952522", ar: "01153952522" },
  email: { en: "belallomar28@gmail.com", ar: "belallomar28@gmail.com" },
  github: "github.com/belallomar",
  linkedin: "linkedin.com/in/belall-omar-60b6a4237",

  summary: {
    en: "Machine learning engineer with expertise in deep learning, NLP, and data analysis. Strong foundation in Python, C++, and AI frameworks. Experienced in deploying and optimizing ML models for real-world applications, including Alzheimer's detection and NLP-based educational tools.",
    ar: "مهندس ذكاء اصطناعي معتمد في التعلم العميق وتحليل البيانات وتحليل اللغة الطبيعية. أساس قوي في Python وC++ وأدوات إطارات العمل للذكاء الاصطناعي. متمرس في نشر وتحسين نماذج التعلم الآلي للتطبيقات الواقعية، بما في ذلك اكتشاف الزهايمر وبناء أدوات تعليمية مبنية على NLP.",
  },

  experience: [
    {
      role: { en: "AI & Coding Instructor", ar: "مُعَلِّم ذكاء اصطناعي وبرمجة" },
      org: { en: "ISchool", ar: "iSchool" },
      period: { en: "7/2025 - 9/2025", ar: "٧/٢٠٢٥ - ٩/٢٠٢٥" },
      bullets: [
        {
          en: "Delivered summer AI and coding courses for 6th-grade students.",
          ar: "قدمت دورات صيفية عن الذكاء الاصطناعي والبرمجة للطلاب السادس.",
        },
        {
          en: "Achieved consistently high teaching evaluations, often reaching 100%.",
          ar: "حقق تقييماً تعليمياً عالياً باستمرار، متأثراً غالباً بالمئة بالمئة.",
        },
        {
          en: "Designed engaging lesson plans blending theory with practical projects.",
          ar: "صممت خطط دروس جذابة تمزج بين النظرية والمشاريع العملية.",
        },
      ],
    },
    {
      role: { en: "Trainer of Trainers", ar: "مدرب مدربين" },
      org: { en: "Greenish", ar: "Greenish" },
      period: { en: "7/2025 - 9/2025", ar: "٧/٢٠٢٥ - ٩/٢٠٢٥" },
      bullets: [
        {
          en: "Conducted a one-week training camp for Egyptian secondary school teachers.",
          ar: "أجريت معسكراً تدريبياً لمدة أسبوع لمعلمين في المدارس الثانوية المصرية.",
        },
        {
          en: "Transformed environmental education content into interactive games for classroom use.",
          ar: "حوّلت محتوى التعليم البيئي إلى ألعاب تفاعلية لاستخدامها في الفصول.",
        },
        {
          en: "Trained teachers on innovative teaching methods for sustainability education.",
          ar: "درّبت المعلمين على أساليب تدريس مبتكرة للاستدامة.",
        },
      ],
    },
    {
      role: { en: "Team Leader", ar: "رئيس فريق" },
      org: { en: "Smart Bike Project (SCU)", ar: "مشروع الدراجات الذكية (SCU)" },
      period: { en: "11/2024 - present", ar: "١١/٢٠٢٤ - حتى الآن" },
      bullets: [
        {
          en: "Led a university team that secured a 150,000 EGP fund to develop smart bikes.",
          ar: "قاد فريقاً جامعياً حصل على منحة مالية ١٥٠ ألف جنيه لتطوير دراجات ذكية.",
        },
        {
          en: "Designed the concept of converting regular bikes into smart, bike-connected systems.",
          ar: "صممت المفهوم الذي يحول الدراجات العادية إلى أنظمة ذكية متصلة بالدراجات.",
        },
      ],
    },
    {
      role: { en: "Machine Learning Engineer", ar: "مهندس تعلم آلي" },
      org: { en: "DEPI", ar: "DEPI" },
      period: { en: "06/2024 - Present", ar: "٠٦/٢٠٢٤ - حتى الآن" },
      bullets: [
        {
          en: "Built ML models for Alzheimer's detection and NLP-driven educational applications.",
          ar: "بنيت نماذج تعلم آلي لاكتشاف الزهايمر وتطبيقات تعليمية مبنية على معالجة اللغة الطبيعية.",
        },
        {
          en: "Preprocessed data, engineered features, and optimized model performance.",
          ar: "معالجت البيانات، وصممت الميزات، وحسّنت أداء النماذج.",
        },
        {
          en: "Developed AI-powered question generation and feedback system.",
          ar: "طورت نظام توليد أسئلة بالذكاء الاصطناعي وتغذية راجعة.",
        },
      ],
    },
    {
      role: { en: "Freelance AI Engineer", ar: "مهندس ذكاء اصطناعي مستقل" },
      org: { en: "Bootbox (Pakistan)", ar: "Bootbox (باكستان)" },
      period: { en: "2024 - Present", ar: "٢٠٢٤ - حتى الآن" },
      bullets: [
        {
          en: "Developed an ML model from scratch to detect cyberbullying in online platforms.",
          ar: "طورت نموذجاً تعلم آلياً من الصفر لاكتشاف التنمر عبر المنصات الإلكترونية.",
        },
        {
          en: "Implemented NLP techniques to classify harmful content with high accuracy.",
          ar: "نفذت تقنيات معالجة اللغة الطبيعية لتصنيف المحتوى الضار بدقة عالية.",
        },
        {
          en: "Received a LinkedIn recommendation from the CEO for outstanding contributions.",
          ar: "حصلت على توصية من مدير التنفيذ في LinkedIn عن مساهمات متميزة.",
        },
      ],
    },
  ],

  training: [
    {
      en: "DEPI Machine Learning Course (6 months)",
      ar: "دورة DEPI في التعلم الآلي (6 أشهر)",
    },
    {
      en: "Business English & Freelance Skills Training",
      ar: "تدريب إنجليزي للأعمال ومهارات العمل الحر",
    },
    {
      en: "EST Course (UCCD, SCU Egypt)",
      ar: "دورة EST (UCCD، SCU)",
    },
    {
      en: "CS50 (Harvard & ITI)",
      ar: "CS50 (هارفارد وITI)",
    },
  ],

  collegeProjects: [
    {
      en: "May 2024: Created Mediator App, a medical diagnosis assistance tool using C# and SQL.",
      ar: "مايو 2024: أنشأت تطبيق Mediator، أداة مساعدة للتشخيص الطبي باستخدام C# وSQL.",
    },
    {
      en: "Jan 2024: Developed a computer vision algorithm for detecting object and person.",
      ar: "يناير 2024: طورت خوارزمية لرؤية الحاسوب لاكتشاف الأشياء والأشخاص.",
    },
  ],

  extracurricular: [
    {
      en: "October 2024: Technical Head, Microsoft student club SCU, Ismailia - I lead more than 100 people across a full year of different tracks and designed a competition where joined more than 100 people about AI and entrepreneurship",
      ar: "أكتوبر 2024: رئيس تقني، نادي مايكروسوفت الطلابي بجامعة قناة السويس، الإسماعيلية — أدير أكثر من ١٠٠ شخص عبر عام كامل من مسارات مختلفة وصممت مسابقة انضم فيها أكثر من ١٠٠ شخص حول الذكاء الاصطناعي والريادة.",
    },
    {
      en: "May 2024: 6th Annual Student Research & Creativity Conference - 4th place (out of 100 projects, 18 universities)",
      ar: "مايو 2024: المؤتمر السنوي السادس للبحث والإبداع الطلابي - المركز الرابع (من أصل ١٠٠ مشروع، و١٨ جامعة)",
    },
    {
      en: "Nov 2024-present: Head technical at Microsoft student club SCU",
      ar: "نوفمبر 2024 - حتى الآن: رئيس تقني في نادي مايكروسوفت الطلابي بجامعة قناة السويس",
    },
    {
      en: "Apr 2024: 7th Annual Student Research & Creativity Conference - 1st place in Faculty of Science, SCU",
      ar: "أبريل 2024: المؤتمر السنوي السابع للبحث والإبداع الطلابي - المركز الأول في كلية العلوم، جامعة قناة السويس",
    },
    {
      en: "Sep 2023 - Present: Vice-President & Facilitator, Greenish Club, Ismailia - Led environmental projects",
      ar: "سبتمبر 2023 - حتى الآن: نائب رئيس ومسّي، نادي Greenish، الإسماعيلية — قمت بقيادة مشاريع بيئية",
    },
  ],

  skills: [
    {
      en: "Machine Learning & AI",
      ar: "تعلم آلي وتواصل وذكاء اصطناعي",
      items: [
        { en: "Deep Learning", ar: "التعلم العميق" },
        { en: "NLP", ar: "معالجة اللغة الطبيعية" },
        { en: "Computer Vision", ar: "رؤية الحاسوب" },
        { en: "Model Training & Optimization", ar: "تدريب النماذج وتحسينها" },
      ],
    },
    {
      en: "Programming",
      ar: "برمجة",
      items: [
        { en: "Python", ar: "Python" },
        { en: "C++", ar: "C++" },
        { en: "Java", ar: "Java" },
        { en: "SQL", ar: "SQL" },
        { en: "JavaScript", ar: "JavaScript" },
        { en: "NodeJS", ar: "NodeJS" },
      ],
    },
    {
      en: "ML Frameworks & Tools",
      ar: "إطارات وأدوات التعلم الآلي",
      items: [
        { en: "TensorFlow", ar: "TensorFlow" },
        { en: "PyTorch", ar: "PyTorch" },
        { en: "Hugging Face", ar: "Hugging Face" },
        { en: "Streamlit", ar: "Streamlit" },
      ],
    },
    {
      en: "Professional Skills",
      ar: "مهارات مهنية",
      items: [
        { en: "Leadership", ar: "القيادة" },
        { en: "Problem-Solving", ar: "حل المشكلات" },
        { en: "Teamwork", ar: "العمل الجماعي" },
        { en: "Communication", ar: "التواصل" },
        { en: "AI Consulting", ar: "استشارة الذكاء الاصطناعي" },
      ],
    },
    {
      en: "Languages",
      ar: "اللغات",
      items: [
        { en: "Arabic (Native)", ar: "العربية (أصيلة)" },
        {
          en: "English (Fluent - Business & Technical Proficiency)",
          ar: "الإنجليزية (طلاقة - احترافية في السياق التجاري والتقني)",
        },
      ],
    },
  ],
};
