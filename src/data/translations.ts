export type Language = "en" | "ar";

export const TRANSLATIONS = {
  en: {
    // Header & HUD Navigation
    dubaiIndexes: "DUBAI INDEXES",
    pipelineSub: "Official DLD Market Performance Pipeline",
    residential: "RESIDENTIAL",
    commercial: "COMMERCIAL",
    generalIndex: "General Index",
    flats: "Flats",
    villas: "Villas",
    offices: "Offices",
    retail: "Retail",
    reset: "RESET",
    exportCSV: "EXPORT CSV",
    heroNav: "01 HERO",
    strategyNav: "02 STRATEGY",
    indexesNav: "03 INDEXES",

    // Section 01 Hero (Exact requested text & branding)
    deptName: "DUBAI LAND DEPARTMENT",
    cycle2026: "DGEP ASSESSMENT CYCLE 2026",
    proceedCta: "START",

    // Section 02 Strategy (DGEP Assessment Cycle 2026 Framework)
    strategyOffice: "DUBAI LAND DEPARTMENT • STRATEGY OFFICE",
    strategicFramework: "DGEP ASSESSMENT CYCLE 2026",
    strategyTitle: "GOVERNMENT EXCELLENCE CRITERIA",
    strategyDesc: "Interactive breakdown of the Dubai Government Excellence Program (DGEP) 2026 assessment framework criteria, percentages, and strategic capabilities.",
    proceedAnalytics: "PROCEED TO DUBAI INDEXES",
    dgepCycleFooter: "GOVERNMENT EXCELLENCE CYCLE 2026",

    // DGEP 3 Pillars
    pillar1Title: "Distinctive Value",
    pillar1SubTitle: "Main Functions, Societal Value & Resources",
    pillar1Desc: "Evaluating core government operations, economic and societal impact, Emiratization goals, and sustainable resource management.",
    pillar2Title: "The Vision",
    pillar2SubTitle: "Development Management & Strategic Intent",
    pillar2Desc: "Setting forward-looking development objectives, institutional strategic leadership, and real estate market resilience.",
    pillar3Title: "Development Enablers",
    pillar3SubTitle: "Innovation, Data & Digital Enablement",
    pillar3Desc: "Pioneering digital real estate ecosystem, instant AI valuations, open data pipelines, and continuous innovation.",

    // Section 03 Global Dynamic Control Panel
    startPeriod: "START PERIOD",
    endPeriod: "END PERIOD",
    displayModes: "DISPLAY MODES",
    comparisonMode: "COMPARISON MODE",
    presetFull: "FULL HISTORICAL (2020-2026)",
    presetSurge: "POST-2022 EXPANSION",
    presetRecent: "RECENT 4 QUARTERS",
    showActual: "SHOW ACTUAL INDEX LEVEL",
    showQoQ: "SHOW QOQ %",
    showYoY: "SHOW YOY %",
    allMetrics: "ALL METRICS",
    qoqOnly: "QOQ ONLY",
    yoyOnly: "YOY ONLY",

    // KPI Summary
    latestIndex: "LATEST INDEX VALUE",
    qoqGrowth: "QUARTERLY CHANGE (QOQ)",
    yoyGrowth: "ANNUAL CHANGE (YOY)",
    totalHorizonGrowth: "TOTAL PERIOD GROWTH",
    peakIndex: "PEAK INDEX RECORD",
    totalSalesVolume: "TOTAL SALES VOLUME",
    totalSalesValue: "TOTAL SALES VALUE (AED B)",

    // Chart & Table Titles
    quarterlyChartTitle: "QUARTERLY INDEX TREND & GROWTH RATES",
    annualChartTitle: "ANNUAL INDEX COMPARISON & YOY %",
    tableTitle: "AUDITED HISTORICAL INDEX DATASET",

    // Footer & Controls
    dldFramework: "DGEP Assessment Cycle 2026 Framework",
    officialPipeline: "DLD OFFICIAL DATA PIPELINE",
    searchPlaceholder: "Search period, year...",
    showingRows: "Showing",
    ofRows: "of",
    entries: "entries",
  },
  ar: {
    // Header & HUD Navigation
    dubaiIndexes: "مؤشرات دبي",
    pipelineSub: "خط البيانات الرسمي لأداء سوق دبي العقاري",
    residential: "سكني",
    commercial: "تجاري",
    generalIndex: "المؤشر العام",
    flats: "شقق",
    villas: "فلل",
    offices: "مكاتب",
    retail: "محلات تجارية",
    reset: "إعادة ضبط",
    exportCSV: "تصدير CSV",
    heroNav: "01 الرئيسية",
    strategyNav: "02 الاستراتيجية",
    indexesNav: "03 المؤشرات",

    // Section 01 Hero
    deptName: "دائرة الأراضي والأملاك",
    cycle2026: "دورة تقييم برنامج دبي للتميز الحكومي 2026",
    proceedCta: "START",

    // Section 02 Strategy
    strategyOffice: "دائرة الأراضي والأملاك • مكتب الاستراتيجية",
    strategicFramework: "دورة تقييم برنامج دبي للتميز الحكومي 2026",
    strategyTitle: "معايير منظومة التميز الحكومي",
    strategyDesc: "تفكيك تفاعلي لمعايير منظومة دبي للتميز الحكومي 2026 والنسب المئوية والممكنات الاستراتيجية.",
    proceedAnalytics: "الانتقال إلى مؤشرات دبي",
    dgepCycleFooter: "دورة التميز الحكومي 2026",

    // DGEP 3 Pillars
    pillar1Title: "القيمة المميزة",
    pillar1SubTitle: "المهام الرئيسية والقيمة المجتمعية والموارد",
    pillar1Desc: "تقييم العمليات الحكومية الرئيسية، الأثر الاقتصادي والمجتمعي، أهداف التوطين، وإدارة الموارد المستدامة.",
    pillar2Title: "الرؤية",
    pillar2SubTitle: "إدارة التطوير والتوجه الاستراتيجي",
    pillar2Desc: "تحديد أهداف التطوير المستقبلية، والريادة الاستراتيجية المؤسسية، ومرونة السوق العقاري.",
    pillar3Title: "ممكنات التطوير",
    pillar3SubTitle: "الابتكار والبيانات والتمكين الرقمي",
    pillar3Desc: "الريادة في المنظومة العقارية الرقمية، التقييم الآلي بالذكاء الاصطناعي، حوكمة البيانات المفتوحة، والابتكار المستمر.",

    // Section 03 Control Panel
    startPeriod: "بداية الفترة",
    endPeriod: "نهاية الفترة",
    displayModes: "أوضاع العرض",
    comparisonMode: "وضع المقارنة",
    presetFull: "التاريخ الكامل (2020-2026)",
    presetSurge: "التوسع بعد 2022",
    presetRecent: "آخر 4 أرباع",
    showActual: "عرض قيمة المؤشر الفعلي",
    showQoQ: "عرض التغير الربع سنوي %",
    showYoY: "عرض التغير السنوي %",
    allMetrics: "جميع المقاييس",
    qoqOnly: "الربع سنوي فقط",
    yoyOnly: "السنوي فقط",

    // KPI Summary
    latestIndex: "أحدث قيمة للمؤشر",
    qoqGrowth: "التغير الربع سنوي (QOQ)",
    yoyGrowth: "التغير السنوي (YOY)",
    totalHorizonGrowth: "إجمالي النمو للفترة",
    peakIndex: "أعلى قيمة قياسية",
    totalSalesVolume: "إجمالي حجم المبيعات",
    totalSalesValue: "إجمالي قيمة المبيعات (مليار درهم)",

    // Chart & Table Titles
    quarterlyChartTitle: "اتجاه المؤشر الربع سنوي ومعدلات النمو",
    annualChartTitle: "مقارنة المؤشر السنوي والنسبة السنوية %",
    tableTitle: "مجموعة البيانات التاريخية المدققة للمؤشر",

    // Footer & Controls
    dldFramework: "إطار دورة تقييم برنامج دبي للتميز الحكومي 2026",
    officialPipeline: "خط البيانات الرسمي لدائرة الأراضي والأملاك",
    searchPlaceholder: "البحث بالفترة أو السنة...",
    showingRows: "عرض",
    ofRows: "من",
    entries: "سجلات",
  },
};
