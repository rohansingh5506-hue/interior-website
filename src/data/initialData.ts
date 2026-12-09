export const GENERATED_IMAGES = {
  heroVilla: '/src/assets/images/hero_dubai_villa_interior_1796820747925.jpg',
  curtainsWave: '/src/assets/images/curtains_wave_sheer_luxury_1796820750014.jpg',
  blindsRoman: '/src/assets/images/blinds_roman_architectural_1796820750147.jpg',
  wallpaperSilk: '/src/assets/images/wallpaper_silk_textured_1796820750145.jpg',
  projectAfter: '/src/assets/images/project_emirates_hills_after_1796820751547.jpg',
  projectBefore: '/src/assets/images/project_emirates_hills_before_1796820751573.jpg',
  flooringOak: '/src/assets/images/flooring_herringbone_oak_dubai_1796825379096.jpg',
  furnitureSofa: '/src/assets/images/furniture_curved_boucle_sofa_1796825381006.jpg',
  blindsSunscreen: '/src/assets/images/blinds_sunscreen_roller_office_1796825380794.jpg',
  curtainsPinchPleat: '/src/assets/images/curtains_pinch_pleat_blackout_1796825382118.jpg',
  carpetWoolSilk: '/src/assets/images/carpet_hand_tufted_wool_silk_1796825383588.jpg',
  wallPanelsMural: '/src/assets/images/wall_panels_fluted_marble_mural_1796825382737.jpg',
  masterBedroom: '/src/assets/images/master_bedroom_blackout_drapery_1796828032533.jpg',
  architecturalKitchen: '/src/assets/images/architectural_kitchen_travertine_1796828035903.jpg',
  penthouseLiving: '/src/assets/images/penthouse_dubai_marina_living_1796828039035.jpg',
  executiveOffice: '/src/assets/images/executive_office_wooden_blinds_1796828040443.jpg',
  abuDhabiMajlis: '/src/assets/images/abu_dhabi_majlis_wallpaper_silk_1796828042609.jpg',
  curtainTrackDetail: '/src/assets/images/motorized_curtain_track_detail_1796828040039.jpg',
};

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  titleAr: string;
  shortDesc: string;
  shortDescAr: string;
  fullIntro: string;
  fullIntroAr: string;
  image: string;
  benefits: string[];
  benefitsAr: string[];
  styles: string[];
  materials: string[];
  faqs: { q: string; a: string; qAr: string; aAr: string }[];
}

export interface ProductItem {
  id: string;
  name: string;
  nameAr: string;
  category: 'curtains' | 'blinds' | 'wallpaper' | 'flooring-furniture';
  subcategory: string;
  sku: string;
  description: string;
  descriptionAr: string;
  image: string;
  gallery?: string[];
  rooms?: string[];
  material: string;
  texture: string;
  style: string;
  colors: string[];
  sizes: string[];
  specifications: string;
  maintenance: string;
  availability: 'Made to Measure' | 'In Stock - Dubai Atelier' | 'Bespoke Commission';
  featured: boolean;
}

export interface PortfolioProjectItem {
  id: string;
  title: string;
  titleAr: string;
  location: string;
  locationAr: string;
  propertyType:
    | 'Residential'
    | 'Commercial'
    | 'Villas'
    | 'Apartments'
    | 'Penthouse'
    | 'Offices'
    | 'Hospitality';
  roomCategory: 'Living Rooms' | 'Bedrooms' | 'Kitchens' | 'Full Property' | 'Executive Suite';
  style: string;
  completionDate: string;
  description: string;
  descriptionAr: string;
  image: string;
  gallery?: string[];
  beforeImage: string;
  afterImage: string;
  videoUrl?: string;
  materialsUsed?: string[];
  isConceptDemo?: boolean;
  services: string[];
  featured: boolean;
}

export interface BlogArticleItem {
  id: string;
  title: string;
  titleAr: string;
  slug: string;
  category: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  author: string;
  publishedDate: string;
  readingTime: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
}

export interface CustomerReviewItem {
  id: string;
  clientName: string;
  clientRole: string;
  clientRoleAr: string;
  location: string;
  locationAr: string;
  serviceCategory: string;
  rating: number;
  quote: string;
  quoteAr: string;
  projectImage: string;
  verified: boolean;
  permissionGranted: boolean;
  sourceAttribution: string;
  approvedDate: string;
}

export interface UaeServiceAreaItem {
  slug: string;
  emirate: string;
  emirateAr: string;
  headline: string;
  headlineAr: string;
  communities: string[];
  architecturalFocus: string;
  architecturalFocusAr: string;
  climateAndShadingNotes: string;
  consultationAvailability: string;
  heroImage: string;
}

export interface SiteSettingsData {
  brandName: string;
  heroHeadline: string;
  heroHeadlineAr: string;
  whatsappNumber: string;
  phoneDisplay: string;
  contactEmail: string;
  addressEn: string;
  addressAr: string;
  statYearsLabel: string;
  statProjectsLabel: string;
  statClientsLabel: string;
  statCategoriesLabel: string;
  warrantyTermsLabel?: string;
  googleMapsUrl?: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
  brandName: 'XYZ',
  heroHeadline: 'Transforming Spaces Into Timeless Experiences.',
  heroHeadlineAr: 'نحوّل المساحات إلى تجارب معمارية خالدة',
  whatsappNumber: '971500000000',
  phoneDisplay: '+971 4 000 0000 [Editable]',
  contactEmail: 'concierge@xyz-interiors.ae',
  addressEn: 'Dubai Design District (d3) — Private Mobile Consultation Studio UAE-Wide [Configurable]',
  addressAr: 'حي دبي للتصميم (d3) — استوديو استشارات متنقل في كافة أنحاء الإمارات',
  statYearsLabel: 'Bespoke UAE Craftsmanship',
  statProjectsLabel: 'Laser-Measured Precision',
  statClientsLabel: 'Dedicated Project Architect',
  statCategoriesLabel: '25+ Curated Collections',
  warrantyTermsLabel: 'Written Motorization & Installation Warranty per Commission Contract',
  googleMapsUrl: '',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'srv-1',
    slug: 'residential-interior-design',
    number: '01',
    title: 'Residential Interior Design',
    titleAr: 'التصميم الداخلي السكني',
    shortDesc: 'Holistic spatial planning, bespoke millwork, and curated soft furnishings tailored for private residences across Dubai and Abu Dhabi.',
    shortDescAr: 'تخطيط مكاني شامل وأعمال خشبية مخصصة ومفروشات فاخرة للمساكن الخاصة في دبي وأبوظبي.',
    fullIntro: 'Our residential interior architecture studio approaches each home as a personal sanctuary. From structural spatial flow and lighting choreography to custom drapery, wall coverings, and collectible furniture, every detail is engineered around how you live.',
    fullIntroAr: 'يتعامل استوديو العمارة الداخلية السكنية لدينا مع كل منزل باعتباره ملاذاً شخصياً متكاملاً يجمع بين الإضاءة المدروسة والأقمشة الفاخرة.',
    image: GENERATED_IMAGES.heroVilla,
    benefits: [
      'Turnkey concept-to-installation management under a single dedicated project director',
      'Bespoke window styling with recessed motorized curtain tracks integrated into ceiling gypsum',
      'Curated European linens, natural travertine stone, and sustainable timber finishes',
      'Detailed 3D architectural visualizations and physical material sample boards prior to execution',
    ],
    benefitsAr: [
      'إدارة متكاملة للمشروع من التصميم المبدئي وحتى التركيب النهائي',
      'مسارات ستائر كهربائية مخفية مدمجة في الأسقف الجبسية',
      'خامات أوروبية فاخرة من الكتان الطبيعي والحجر والخشب المستدام',
      'تصاميم ثلاثية الأبعاد ولوحات عينات ملموسة قبل البدء بالتنفيذ',
    ],
    styles: ['Minimalist Warm Luxury', 'Contemporary Mediterranean', 'Modern Arabian Majlis', 'Quiet Architectural Monolith'],
    materials: ['Belgian Raw Linen', 'Honed Roman Travertine', 'American Black Walnut', 'Brushed Champagne Brass'],
    faqs: [
      {
        q: 'Do you handle both design concept and on-site execution?',
        a: 'Yes. We provide complete design development, material specification, custom soft furnishings, and full on-site installation across the UAE.',
        qAr: 'هل تتولون التصميم والتنفيذ الميداني معاً؟',
        aAr: 'نعم، نقدم خدمات التصميم الكاملة وتوريد المواد والتنفيذ الميداني في كافة أنحاء الإمارات.',
      },
    ],
  },
  {
    id: 'srv-2',
    slug: 'villa-interior-design',
    number: '02',
    title: 'Villa Interior Design',
    titleAr: 'تصميم الفلل الفاخرة',
    shortDesc: 'Grand-scale interior architecture for Palm Jumeirah, Emirates Hills, Dubai Hills, and Saadiyat Island estates.',
    shortDescAr: 'عمارة داخلية فخمة لفلل نخلة جميرا وتلال الإمارات ودبي هيلز وجزيرة السعديات.',
    fullIntro: 'Double-height reception halls, private majlis wings, and indoor-outdoor pool pavilions require architectural proportion and acoustic mastery. We design and outfit signature UAE villas with double-height motorized drapery, custom wall panelling, and bespoke furniture.',
    fullIntroAr: 'تتطلب صالات الاستقبال مزدوجة الارتفاع والمجالس الخاصة تناغماً معمارياً دقيقاً مع ستائر كهربائية بارتفاعات شاهقة وتكسيات جدارية مخصصة.',
    image: GENERATED_IMAGES.projectAfter,
    benefits: [
      'Double-height motorized curtain engineering up to 9 meters with whisper-quiet Somfy motors',
      'Solar-control sheer fabrics engineered specifically for intense UAE desert sunlight',
      'Custom walk-in wardrobe joinery, acoustic cinema wall panels, and private majlis upholstery',
      'Full coordination with villa MEP contractors and smart-home automation (KNX / Control4)',
    ],
    benefitsAr: [
      'هندسة ستائر كهربائية للأسقف العالية حتى 9 أمتار بمحركات صامتة',
      'أقمشة شيفون عازلة للحرارة وأشعة الشمس القوية في مناخ الإمارات',
      'خزائن ملابس مخصصة وألواح جدارية صوتية وتنجيد مجالس فاخرة',
      'ربط كامل مع أنظمة المنزل الذكي KNX و Control4',
    ],
    styles: ['Palm Resort Sanctuary', 'Neo-Classical Villa', 'Contemporary Desert Modernism'],
    materials: ['Double-Width Acoustic Sheers', 'Book-Matched Calacatta Viola', 'Hand-Tufted Wool & Silk Rugs'],
    faqs: [
      {
        q: 'Can your motorized curtains integrate with our villa smart home system?',
        a: 'Yes. Our motorized tracks support dry-contact, RTS, Zigbee, and KNX integration for seamless wall-keypad and app control.',
        qAr: 'هل يمكن ربط الستائر الكهربائية بنظام المنزل الذكي في الفيلا؟',
        aAr: 'نعم، تدعم أنظمتنا الربط المباشر مع KNX و Control4 وتطبيقات الهاتف الذكي.',
      },
    ],
  },
  {
    id: 'srv-3',
    slug: 'commercial-interior-design',
    number: '03',
    title: 'Commercial Interior Design',
    titleAr: 'التصميم الداخلي التجاري',
    shortDesc: 'Brand-defining retail flagship boutiques, private banking lounges, and galleries designed for lasting commercial impact.',
    shortDescAr: 'تصميم البوتيكات التجارية وصالات كبار الشخصيات والمعارض بأسلوب يعكس هوية العلامة.',
    fullIntro: 'We partner with luxury retail houses, clinics, and corporate flagships in DIFC and Downtown Dubai to craft spaces that command authority and elevate client dwell time.',
    fullIntroAr: 'نتعاون مع العلامات التجارية الفاخرة والعيادات والمقرات الرئيسية في مركز دبي المالي العالمي لابتكار مساحات تعزز تجربة العملاء.',
    image: GENERATED_IMAGES.blindsSunscreen,
    benefits: [
      'Fire-retardant (FR) certified commercial drapery, blinds, and acoustic wall coverings',
      'Compliance with Dubai Municipality, Civil Defense, and DIFC/DDA fit-out guidelines',
      'High-durability contract-grade upholstery and heavy-traffic architectural flooring',
    ],
    benefitsAr: [
      'أقمشة وستائر وورق جدران معتمد ومقاوم للحريق للاستخدام التجاري',
      'التزام تام بمعايير بلدية دبي والدفاع المدني والجهات التنظيمية',
      'أرضيات ومفروشات عالية التحمل للمساحات التجارية الراقية',
    ],
    styles: ['Editorial Gallery Minimal', 'Warm Hospitality Lounge', 'Executive Monolith'],
    materials: ['FR Certified Trevira CS Fabrics', 'Acoustic Timber Slats', 'Micro-Cement & Terrazzo'],
    faqs: [
      {
        q: 'Do you provide Civil Defense fire-retardant certificates for commercial drapery and wallcoverings?',
        a: 'Yes. Every commercial textile, blind, and acoustic wall panel comes with international fire-retardancy documentation (NFPA 701 / BS 5867 / Euroclass B-s1, d0) required for UAE commercial inspections.',
        qAr: 'هل توفرون شهادات مقاومة الحريق المعتمدة من الدفاع المدني للستائر وورق الجدران التجاري؟',
        aAr: 'نعم، كافة الأقمشة والتكسيات التجارية لدينا مرفقة بشهادات مقاومة الحريق الدولية المعتمدة في الإمارات.',
      },
    ],
  },
  {
    id: 'srv-4',
    slug: 'apartment-interior-design',
    number: '04',
    title: 'Apartment Interior Design',
    titleAr: 'تصميم الشقق والبنتهاوس',
    shortDesc: 'Intelligent luxury transformations for Downtown Dubai penthouses, Marina residences, and waterfront apartments.',
    shortDescAr: 'تحولات فاخرة وذكية لشقق البنتهاوس في وسط مدينة دبي ومرسى دبي والواجهات البحرية.',
    fullIntro: 'Maximizing skyline views while preserving thermal comfort and acoustic privacy is essential in high-rise Dubai living. We tailor curved window treatments, custom joinery, and cohesive furniture packages.',
    fullIntroAr: 'نحقق أقصى استفادة من الإطلالات البانورامية مع الحفاظ على الخصوصية والعزل الحراري عبر حلول نوافذ منحنية وأثاث مفصل حسب المساحة.',
    image: GENERATED_IMAGES.penthouseLiving,
    benefits: [
      'Custom-curved curtain tracks engineered for panoramic corner glass facades',
      'Space-optimizing built-in storage and multi-functional architectural joinery',
      'Rapid, clean installation protocols compliant with tower management regulations (Emaar, Nakheel, Select Group)',
    ],
    benefitsAr: [
      'مسارات ستائر منحنية مصممة خصيصاً للواجهات الزجاجية البانورامية',
      'حلول تخزين مدمجة وأثاث مفصل يستثمر كل سنتيمتر بذكاء',
      'تركيب سريع ونظيف يتوافق مع تصاريح إدارات الأبراج السكنية',
    ],
    styles: ['Skyline Contemporary', 'Warm Minimalist Penthouse', 'Parisian Modern'],
    materials: ['Wave-Fold Sheer Voiles', 'Blackout Thermal Linings', 'Fluted Glass & Brass'],
    faqs: [
      {
        q: 'Can you bend motorized curtain tracks around curved penthouse glass corners?',
        a: 'Yes. We custom-roll extruded aluminum Somfy tracks to the exact radius of your apartment or penthouse corner windows during our laser survey.',
        qAr: 'هل يمكن ثني مسارات الستائر الكهربائية لتتناسب مع النوافذ الزاوية المنحنية؟',
        aAr: 'نعم، نقوم بتشكيل وثني مسارات الألمنيوم بدقة لتطابق زوايا النوافذ البانورامية في الشقق والبنتهاوس.',
      },
    ],
  },
  {
    id: 'srv-5',
    slug: 'office-interior-design',
    number: '05',
    title: 'Office Interior Design',
    titleAr: 'تصميم المكاتب التنفيذية',
    shortDesc: 'Executive boardrooms, family office headquarters, and ergonomic workspaces engineered for focus and prestige.',
    shortDescAr: 'قاعات اجتماعات تنفيذية ومقرات شركات عائلية ومساحات عمل تجمع بين الفخامة والإنتاجية.',
    fullIntro: 'Modern executive environments demand glare-free natural light, acoustic privacy for confidential briefings, and tactile material refinement.',
    fullIntroAr: 'تتطلب بيئات العمل التنفيذية التحكم الدقيق بالضوء الطبيعي لمنع الوهج على الشاشات مع عزل صوتي متفوق.',
    image: GENERATED_IMAGES.executiveOffice,
    benefits: [
      'Anti-glare solar screen roller blinds with 1%, 3%, and 5% openness factors',
      'Acoustic felt and timber wall panelling for boardrooms and private suites',
      'Bespoke conference tables, executive desks, and ergonomic seating curation',
    ],
    benefitsAr: [
      'ستائر رول واقية من وهج الشمس بنسب نفاذية مدروسة (1% و3% و5%)',
      'ألواح جدارية عازلة للصوت لقاعات الاجتماعات والمكاتب الخاصة',
      'طاولات اجتماعات ومكاتب تنفيذية مصممة حسب الطلب',
    ],
    styles: ['DIFC Executive Suite', 'Architectural Studio', 'Biophilic Modern Workspace'],
    materials: ['Solar Screen Technical Mesh', 'Smoked Eucalyptus Veneer', 'Saddle Leather'],
    faqs: [
      {
        q: 'Which blind openness factor is best for high-floor DIFC and Downtown offices?',
        a: 'For west- and south-facing elevations, we recommend a 1% or 3% charcoal-bronze solar screen mesh or motorized timber Venetian blinds to eliminate monitor glare while preserving skyline views.',
        qAr: 'ما هي نسبة نفاذية ستائر الرول الأنسب للمكاتب في الأبراج العالية؟',
        aAr: 'نوصي بنسبة نفاذية 1% أو 3% للواجهات المعرضة للشمس المباشرة لمنع انعكاس الضوء على الشاشات مع الحفاظ على الرؤية الخارجية.',
      },
    ],
  },
  {
    id: 'srv-6',
    slug: 'restaurant-hospitality-design',
    number: '06',
    title: 'Restaurant & Hospitality Design',
    titleAr: 'تصميم المطاعم والضيافة',
    shortDesc: 'Atmospheric dining rooms, boutique hotel suites, and private lounges with acoustic softness and tactile drama.',
    shortDescAr: 'تصميم المطاعم الراقية وأجنحة الفنادق والصالات الخاصة بأجواء ساحرة.',
    fullIntro: 'Hospitality interiors succeed through lighting intimacy, acoustic absorption, and unforgettable tactile surfaces.',
    fullIntroAr: 'تعتمد مشاريع الضيافة الناجحة على الإضاءة الدافئة والراحة الصوتية والخامات الفريدة التي تترك انطباعاً دائماً لدى الضيوف.',
    image: GENERATED_IMAGES.architecturalKitchen,
    benefits: [
      'Heavy-duty stain-resistant velvet and bouclé banquettes and booth upholstery',
      'Hand-crafted metallic and textured wallcoverings with washable commercial protective coatings',
      'Motorized day-to-night shading scenes synchronized with architectural dimming systems',
    ],
    benefitsAr: [
      'تنجيد جلسات ومقاعد بأقمشة فاخرة مقاومة للبقع والاستخدام المكثف',
      'ورق جدران بارز ومعدني قابل للتنظيف ومعتمد للفنادق والمطاعم',
      'أنظمة تظليل ذكية تتغير تلقائياً بين فترات النهار والمساء',
    ],
    styles: ['Desert Speakeasy', 'Coastal Mediterranean Dining', 'Boutique Hotel Sanctuary'],
    materials: ['Mohair Velvet', 'Hand-Troweled Silk Relief Wallpaper', 'Aged Bronze'],
    faqs: [
      {
        q: 'Can you schedule installation overnight so restaurant or hotel operations are not disrupted?',
        a: 'Yes. Our commercial installation crews operate dedicated night-shift fit-out windows for active hospitality venues across Dubai and Abu Dhabi.',
        qAr: 'هل يمكن تنفيذ التركيب خارج أوقات العمل لعدم تعطيل تشغيل المطعم أو الفندق؟',
        aAr: 'نعم، يوفر فريق المشاريع التجارية لدينا جدول تركيب ليلي مخصص للفنادق والمطاعم العاملة.',
      },
    ],
  },
  {
    id: 'srv-7',
    slug: 'home-renovation',
    number: '07',
    title: 'Home Renovation',
    titleAr: 'تجديد وترميم المنازل',
    shortDesc: 'Structural modernization, flooring replacement, gypsum lighting redesign, and complete interior transformation.',
    shortDescAr: 'تحديث شامل للمنازل يشمل استبدال الأرضيات وتجديد الأسقف والإضاءة والمفروشات.',
    fullIntro: 'We transform dated UAE villas and apartments into contemporary architectural residences with documented before-and-after precision.',
    fullIntroAr: 'نعيد صياغة الفلل والشقق القائمة لتحويلها إلى مساكن عصرية حديثة بدقة هندسية عالية.',
    image: GENERATED_IMAGES.masterBedroom,
    benefits: [
      'Clear phased renovation schedule with dedicated site supervision',
      'Seamless integration of concealed AC linear diffusers and recessed curtain pockets',
      'Upgraded herringbone parquet, large-format porcelain slabs, and custom joinery',
    ],
    benefitsAr: [
      'جدول زمني واضح لمراحل التجديد مع إشراف هندسي مباشر',
      'دمج فتحات التكييف الخطية مع تجاويف الستائر المخفية في الأسقف',
      'تركيب باركيه هيرينغ بون وبورسلان بأحجام كبيرة وخزائن مخصصة',
    ],
    styles: ['Turnkey Villa Modernization', 'Open-Plan Living Conversion'],
    materials: ['Engineered European Oak', 'Architectural Gypsum', 'Natural Stone'],
    faqs: [
      {
        q: 'Do you assist with developer NOCs (Emaar, Nakheel, Dubai Properties) for villa renovations?',
        a: 'Yes. Our architectural engineering team prepares the required layout drawings and material submittals to secure community NOCs prior to starting site works.',
        qAr: 'هل تساعدون في استخراج تصاريح عدم الممانعة (NOC) من المطورين مثل إعمار ونخيل؟',
        aAr: 'نعم، يقوم فريقنا الهندسي بإعداد المخططات اللازمة لاستخراج التصاريح من شركات التطوير العقاري قبل البدء.',
      },
    ],
  },
  {
    id: 'srv-8',
    slug: 'interior-fit-out',
    number: '08',
    title: 'Interior Fit-Out',
    titleAr: 'أعمال التشطيبات الداخلية (Fit-Out)',
    shortDesc: 'Precision shell-and-core fit-out, custom partitions, acoustic ceilings, and architectural wall treatments.',
    shortDescAr: 'تنفيذ أعمال التشطيبات الدقيقة من العظم وحتى التسليم النهائي، شاملاً القواطع والأسقف والتكسيات.',
    fullIntro: 'From bare concrete shell to refined architectural completion, our fit-out division executes complex joinery, wall panelling, and surface finishes.',
    fullIntroAr: 'من الهيكل الخرساني إلى التشطيب الفاخر، ينفذ فريقنا كافة أعمال الديكور والنجارة المعمارية والتكسيات الجدارية.',
    image: GENERATED_IMAGES.wallPanelsMural,
    benefits: [
      'Authority approvals assistance and detailed shop drawings prior to fabrication',
      'Precision wall panelling in timber, fluted MDF, fabric acoustic panels, and stone veneer',
      'Rigorous quality inspection checklist before final handover',
    ],
    benefitsAr: [
      'مخططات تنفيذية دقيقة ومساعدة في استخراج التصاريح اللازمة',
      'تكسيات جدارية خشبية وصوتية وحجرية منفذة بأعلى معايير الدقة',
      'فحص جودة شامل لكافة التفاصيل قبل التسليم النهائي',
    ],
    styles: ['Architectural Shell-to-Turnkey', 'Bespoke Joinery Fit-Out'],
    materials: ['Veneered Wall Systems', 'Acoustic Fabric Panels', 'Architectural Lighting'],
    faqs: [
      {
        q: 'Can you coordinate recessed curtain pockets and electrical points during the gypsum fit-out stage?',
        a: 'Absolutely. Integrating curtain track pockets (22–25cm width) and 230V power spurs during ceiling framing guarantees invisible hardware and zero surface wiring.',
        qAr: 'هل تقومون بتنسيق تجاويف الستائر والنقاط الكهربائية أثناء مرحلة أعمال الجبس؟',
        aAr: 'بكل تأكيد، ننسق أبعاد التجاويف الجبسية والتوصيلات الكهربائية المخفية لضمان مظهر معماري أنيق.',
      },
    ],
  },
  {
    id: 'srv-9',
    slug: 'custom-furniture',
    number: '09',
    title: 'Custom Furniture & Upholstery',
    titleAr: 'تفصيل الأثاث والتنجيد المخصص',
    shortDesc: 'Made-to-measure curved sofas, upholstered headboards, majlis seating, and sculptural dining tables.',
    shortDescAr: 'تفصيل الكنب المنحني، والأسرة المنجدة، وجلسات المجالس، وطاولات الطعام بمقاسات خاصة.',
    fullIntro: 'Standard retail furniture rarely honors the scale of UAE villa architecture. We craft bespoke seating, floor-to-ceiling headboards, and reupholster heirloom pieces in performance luxury fabrics.',
    fullIntroAr: 'نصمم وننفذ قطع أثاث بمقاسات خاصة تتناسب مع أبعاد الفلل في الإمارات باستخدام أجود الأقمشة والإسفنج عالي الكثافة.',
    image: GENERATED_IMAGES.furnitureSofa,
    benefits: [
      'Custom dimensions, seat depths, and foam densities tailored to client ergonomics',
      'Extensive library of Italian bouclé, Belgian linen, performance velvet, and full-grain leather',
      'Precision reupholstery and restoration of residential and hospitality seating',
    ],
    benefitsAr: [
      'مقاسات وأعماق جلوس وكثافات إسفنج مخصصة حسب رغبة العميل',
      'مكتبة واسعة من أقمشة البوكليه الإيطالي والكتان البلجيكي والمخمل الفاخر',
      'خدمات إعادة التنجيد الاحترافية للأثاث السكني والفندقي',
    ],
    styles: ['Organic Curved Bouclé', 'Tailored Architectural Modular', 'Bespoke Majlis'],
    materials: ['Heavyweight Bouclé', 'Kiln-Dried Beech Frames', 'Solid Travertine Plinths'],
    faqs: [
      {
        q: 'Can we test foam firmness and fabric swatches before our custom sofa or majlis is built?',
        a: 'Yes. We bring multi-density foam samples and full-width bouclé, linen, and velvet swatch books to your home so you can approve comfort and color under your room’s lighting.',
        qAr: 'هل يمكننا تجربة كثافة الإسفنج ومعاينة الأقمشة قبل تصنيع الكنب أو المجلس؟',
        aAr: 'نعم، نوفر عينات من درجات ليونة الإسفنج وكتالوجات الأقمشة لمعاينتها في منزلكم قبل البدء بالتصنيع.',
      },
    ],
  },
  {
    id: 'srv-10',
    slug: 'flooring-solutions',
    number: '10',
    title: 'Flooring & Carpet Solutions',
    titleAr: 'حلول الأرضيات والسجاد الفاخر',
    shortDesc: 'Engineered oak parquet, herringbone timber, SPC luxury vinyl, wall-to-wall carpets, and custom-bound area rugs.',
    shortDescAr: 'باركيه خشب البلوط، أرضيات SPC المقاومة للرطوبة، السجاد الفندقي، وقطع السجاد المفصلة حسب المقاس.',
    fullIntro: 'The foundation of every room begins underfoot. We supply and install acoustic-backed engineered wood, waterproof SPC flooring, and bespoke hand-tufted carpets.',
    fullIntroAr: 'تبدأ فخامة كل غرفة من أرضيتها؛ نوفر ونركب الباركيه الخشبي الهندسي وأرضيات SPC المقاومة للماء والسجاد المفصل.',
    image: GENERATED_IMAGES.flooringOak,
    benefits: [
      'Subfloor moisture testing, self-leveling screed preparation, and acoustic underlayment',
      'Herringbone, Chevron, and wide-plank European oak installations',
      'Bespoke sisal, wool, and silk-blend carpets bound to exact room perimeters',
    ],
    benefitsAr: [
      'فحص رطوبة الأرضيات وتسويتها مع طبقات عزل صوتي احترافية',
      'تركيب باركيه بتصميم هيرينغ بون وشيفرون وألواح عريضة',
      'سجاد صوف وحرير وسيزال مفصل بدقة حسب أبعاد الغرفة',
    ],
    styles: ['Herringbone European Oak', 'Monolithic Stone-Look SPC', 'Plush Hotel Carpet'],
    materials: ['European White Oak', 'New Zealand Wool', 'High-Density Acoustic SPC'],
    faqs: [
      {
        q: 'Can engineered oak parquet or SPC flooring be installed directly over existing villa marble or tiles?',
        a: 'Yes. Provided the existing tile subfloor is level and dry, we install an acoustic moisture-barrier underlayment and lay engineered parquet or SPC without noisy tile demolition.',
        qAr: 'هل يمكن تركيب الباركيه الخشبي أو أرضيات SPC فوق البلاط أو الرخام الحالي بدون تكسير؟',
        aAr: 'نعم، في حال استواء الأرضية الحالية، نضع طبقة عازلة للصوت والرطوبة ونركب الباركيه مباشرة بدون تكسير.',
      },
    ],
  },
];

export const PRODUCT_COLLECTIONS_OVERVIEW = [
  {
    id: 'col-curtains',
    category: 'curtains' as const,
    title: 'Bespoke Curtains & Drapery',
    titleAr: 'الستائر المفصلة الفاخرة',
    description: 'Floor-to-ceiling ripple fold wave sheers, tailored pinch-pleat thermal blackout drapery, and whisper-quiet motorized track systems.',
    descriptionAr: 'ستائر شيفون ويف بارتفاع كامل، وستائر بلاك أوت عازلة للحرارة، وأنظمة ستائر كهربائية صامتة.',
    image: GENERATED_IMAGES.curtainsWave,
    subcategories: [
      'Ripple Fold',
      'Pinch Pleat',
      'Pencil Pleat',
      'Eyelet',
      'Blackout',
      'Sheer',
      'Decorative',
      'Motorized Curtains',
    ],
  },
  {
    id: 'col-blinds',
    category: 'blinds' as const,
    title: 'Architectural Window Blinds',
    titleAr: 'الستائر المعمارية (بلايندز)',
    description: 'Precision-tailored Roman blinds, sunscreen solar-control rollers, blackout roller blinds, zebra day-night shading, and motorized blinds.',
    descriptionAr: 'ستائر رومانية مفصلة، وستائر رول عازلة لأشعة الشمس، وستائر زيبرا، وأنظمة تظليل ذكية.',
    image: GENERATED_IMAGES.blindsRoman,
    subcategories: [
      'Roller Blinds',
      'Blackout Roller Blinds',
      'Sunscreen Blinds',
      'Roman Blinds',
      'Zebra Blinds',
      'Venetian Blinds',
      'Vertical Blinds',
      'Motorized Blinds',
    ],
  },
  {
    id: 'col-wallpaper',
    category: 'wallpaper' as const,
    title: 'Artisanal Wallpaper & Murals',
    titleAr: 'ورق الجدران الفاخر والجداريات',
    description: 'Hand-textured raw silk wallcoverings, book-matched marble murals, botanical reliefs, geometric architectural prints, and 3D acoustic wallcoverings.',
    descriptionAr: 'ورق جدران من الحرير الطبيعي، ونقوش بارزة بلمسات ذهبية، وجداريات رخامية وثلاثية الأبعاد مخصصة.',
    image: GENERATED_IMAGES.wallpaperSilk,
    subcategories: [
      'Textured Wallpaper',
      'Silk Wallpaper',
      'Marble Wallpaper',
      'Floral Wallpaper',
      'Geometric Wallpaper',
      'Mural Wallpaper',
      '3D Wallpaper',
    ],
  },
  {
    id: 'col-flooring-furniture',
    category: 'flooring-furniture' as const,
    title: 'Flooring, Carpets, Furniture & Wall Panels',
    titleAr: 'الأرضيات، السجاد، الأثاث والألواح الجدارية',
    description: 'Herringbone European oak parquet, hand-tufted wool & silk carpets, bespoke curved bouclé sofas, and fluted walnut acoustic wall panels.',
    descriptionAr: 'باركيه خشب البلوط، وسجاد صوف وحرير مفصل، وأثاث بوكليه مخصص، وألواح جدارية خشبية.',
    image: GENERATED_IMAGES.flooringOak,
    subcategories: [
      'Flooring',
      'Carpets',
      'Custom Furniture',
      'Wall Panels',
    ],
  },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-curtain-wave-01',
    name: 'Lumina Belgian Linen Ripple Fold (Wave) Sheer',
    nameAr: 'ستائر شيفون ويف (Ripple Fold) من الكتان البلجيكي لومينا',
    category: 'curtains',
    subcategory: 'Ripple Fold',
    sku: 'XYZ-CRT-RF01',
    description: 'Extra-wide 320cm Belgian linen-blend sheer engineered for seamless floor-to-ceiling Ripple Fold S-wave tracks. Filters intense UAE daylight into a soft architectural glow while maintaining daytime privacy.',
    descriptionAr: 'شيفون كتان بلجيكي بعرض مضاعف 320 سم مصمم لمسارات الويف (Ripple Fold)، يوزع ضوء الشمس الطبيعي بنعومة فائقة.',
    image: GENERATED_IMAGES.curtainsWave,
    gallery: [GENERATED_IMAGES.curtainsWave, GENERATED_IMAGES.heroVilla],
    rooms: ['Living Room', 'Villa Double-Height', 'Penthouse', 'Dining Room'],
    material: '70% Belgian Linen, 30% Solar-Stable Polyester',
    texture: 'Organic Open Slub Weave',
    style: 'Minimalist Architectural',
    colors: ['Warm Ivory', 'Champagne Sand', 'Alabaster White', 'Desert Taupe'],
    sizes: ['Custom Quotation Required — Made to Measure up to 900cm Drop'],
    specifications: 'Fabric Width: 320cm seamless | Weight: 165 gsm | Wave Glider Spacing: 60mm or 80mm | Lead Hem: Concealed weighted tape | Fire Retardancy: BS 5867 Part 2 Type B option.',
    maintenance: 'Professional dry clean or gentle cold steam in-situ. Vacuum softly with brush attachment every 3 months.',
    availability: 'Made to Measure',
    featured: true,
  },
  {
    id: 'prod-curtain-pinch-pleat-02',
    name: 'Sovereign Pinch Pleat Velvet Thermal Blackout Drapery',
    nameAr: 'ستائر بلاك أوت بطيات (Pinch Pleat) من المخمل العازل للحرارة',
    category: 'curtains',
    subcategory: 'Pinch Pleat',
    sku: 'XYZ-CRT-PP02',
    description: 'Hand-tailored double and triple pinch-pleat drapery crafted in acoustic matte velvet with a 3-pass thermal blackout lining. Blocks 100% of external light and reduces solar heat gain in UAE master bedrooms.',
    descriptionAr: 'ستائر بلاك أوت مفصلة بطيات ثنائية أو ثلاثية لعزل الضوء بنسبة 100% وتقليل الحرارة والضوضاء في غرف النوم الفاخرة.',
    image: GENERATED_IMAGES.curtainsPinchPleat,
    gallery: [GENERATED_IMAGES.curtainsPinchPleat, GENERATED_IMAGES.curtainsWave],
    rooms: ['Bedroom', 'Majlis', 'Hotel Suite'],
    material: 'Heavyweight Matte Velvet + 3-Pass Thermal Blackout Lining',
    texture: 'Plush Architectural Drape',
    style: 'Luxury Hotel Suite',
    colors: ['Champagne Gold', 'Oatmeal Beige', 'Warm Charcoal', 'Cashmere Grey'],
    sizes: ['Custom Quotation Required — Tailored per Window Width & Drop'],
    specifications: 'Light Blockage: 100% | Thermal Reduction: Up to 4.5°C window zone delta | Acoustic Absorption: NRC 0.55 | Pleat Fullness: 220% to 250%.',
    maintenance: 'Dry clean only. Do not machine wash or tumble dry.',
    availability: 'Made to Measure',
    featured: true,
  },
  {
    id: 'prod-curtain-motorized-03',
    name: 'Somfy Glydea Ultra Motorized Curtain Track & Drapery',
    nameAr: 'نظام ستائر كهربائية ذكي سومفي غليديا ألترا',
    category: 'curtains',
    subcategory: 'Motorized Curtains',
    sku: 'XYZ-CRT-MT03',
    description: 'Whisper-quiet 38dBA motorized drapery system with Touch-Motion start, recessed ceiling profiles, and full smart-home compatibility (Apple HomeKit, Google Home, KNX, Control4).',
    descriptionAr: 'نظام مسارات ستائر كهربائية فائق الهدوء مع ميزة السحب اليدوي الذكي والربط الكامل مع أنظمة المنزل الذكي.',
    image: GENERATED_IMAGES.curtainTrackDetail,
    gallery: [
      GENERATED_IMAGES.curtainTrackDetail,
      GENERATED_IMAGES.heroVilla,
      GENERATED_IMAGES.curtainsWave,
    ],
    rooms: ['Villa Double-Height', 'Living Room', 'Bedroom', 'Penthouse'],
    material: 'Powder-Coated Extruded Aluminum Track + Somfy Motor + Custom Fabric',
    texture: 'Recessed Architectural Track',
    style: 'Smart Home Luxury',
    colors: ['Matte White Track', 'Anodized Champagne Track', 'Matte Black Track'],
    sizes: ['Custom Straight or Curved Track up to 12 Meters (Requires Site Measurement)'],
    specifications: 'Motor Torque: Up to 60kg fabric capacity per track | Noise Rating: <38 dBA | Power: Hardwired 230V or Rechargeable Lithium-Ion WireFree.',
    maintenance: 'Zero lubrication required. Self-calibrating limit switches.',
    availability: 'Made to Measure',
    featured: true,
  },
  {
    id: 'prod-curtain-blackout-04',
    name: 'Eclipse Acoustic 100% Blackout Linen-Weave Curtain',
    nameAr: 'ستائر إكليبس بلاك أوت 100% بنسيج الكتان العازل للصوت',
    category: 'curtains',
    subcategory: 'Blackout',
    sku: 'XYZ-CRT-BK04',
    description: 'Architectural blackout drapery combining a raw organic linen face with a zero-light-leakage silicone thermal backing, ideal for media rooms and west-facing bedrooms.',
    descriptionAr: 'ستائر بلاك أوت تجمع بين المظهر الطبيعي للكتان وطبقة خلفية تمنع نفاذ الضوء والحرارة بنسبة 100%.',
    image: GENERATED_IMAGES.masterBedroom,
    gallery: [GENERATED_IMAGES.masterBedroom, GENERATED_IMAGES.curtainsPinchPleat],
    rooms: ['Bedroom', 'Media Room', 'Living Room'],
    material: 'Textured Linen-Look Weave + 100% Blackout Membrane',
    texture: 'Matte Woven Linen',
    style: 'Contemporary Residential',
    colors: ['Sandstone Ivory', 'Taupe Mocha', 'Slate Ash'],
    sizes: ['Custom Quotation Required — Made to Measure'],
    specifications: 'Light Opacity: 100% | Heading Options: Ripple Fold, Pinch Pleat, Pencil Pleat, or Eyelet.',
    maintenance: 'Professional dry clean or ultrasonic in-situ steam care.',
    availability: 'Made to Measure',
    featured: false,
  },
  {
    id: 'prod-curtain-sheer-05',
    name: 'Voile d’Or Silk-Linen Daytime Privacy Sheer',
    nameAr: 'ستائر شيفون فوال دور من الحرير والكتان للخصوصية النهارية',
    category: 'curtains',
    subcategory: 'Sheer',
    sku: 'XYZ-CRT-SH05',
    description: 'Translucent silk-infused voile sheer with subtle champagne lustre that softens harsh glare while preserving outward garden and sea views.',
    descriptionAr: 'شيفون فوال ممزوج بالحرير يمنح خصوصية نهارية تامة مع إضاءة ناعمة وإطلالة واضحة.',
    image: GENERATED_IMAGES.penthouseLiving,
    gallery: [GENERATED_IMAGES.penthouseLiving, GENERATED_IMAGES.curtainsWave],
    rooms: ['Living Room', 'Dining Room', 'Majlis'],
    material: '80% Fine Trevira Voile, 20% Natural Linen & Silk Yarn',
    texture: 'Whisper-Fine Translucent Voile',
    style: 'Editorial Coastal Villa',
    colors: ['Pearl White', 'Warm Ecru', 'Champagne Mist'],
    sizes: ['Custom Quotation Required — Seamless 320cm Drop'],
    specifications: 'UV Resistance: Class 7 Solar Stability | Weighted Lead-Free Bottom Seam.',
    maintenance: 'Gentle cold wash or professional steam care.',
    availability: 'Made to Measure',
    featured: false,
  },
  {
    id: 'prod-curtain-pencil-eyelet-06',
    name: 'Atelier Tailored Pencil Pleat & Brushed Brass Eyelet Drapery',
    nameAr: 'ستائر بطيات كلاسيكية (Pencil Pleat) أو حلقات نحاسية (Eyelet)',
    category: 'curtains',
    subcategory: 'Pencil Pleat',
    sku: 'XYZ-CRT-PE06',
    description: 'Versatile custom drapery available in classic gathered Pencil Pleat, brushed champagne brass Eyelet rings, or Decorative contrast-trimmed borders.',
    descriptionAr: 'ستائر مفصلة تتوفر بطيات كلاسيكية متناسقة أو حلقات معدنية بلون النحاس المعتق.',
    image: GENERATED_IMAGES.projectAfter,
    rooms: ['Bedroom', 'Guest Suite', 'Living Room'],
    material: 'Belgian Cotton-Linen Blend with Optional Thermal Lining',
    texture: 'Crisp Tailored Weave',
    style: 'Transitional & Classic Contemporary',
    colors: ['Alabaster', 'Warm Greige', 'Antique Bronze'],
    sizes: ['Custom Quotation Required — Made to Measure'],
    specifications: 'Hardware Compatibility: Recessed Ceiling Track or Decorative Brushed Brass Rod.',
    maintenance: 'Dry clean recommended.',
    availability: 'Made to Measure',
    featured: false,
  },
  {
    id: 'prod-blind-roman-07',
    name: 'XYZ Raw Silk & Woven Timber Architectural Roman Blind',
    nameAr: 'ستائر رومانية معمارية من الحرير الطبيعي والخشب المنسوج',
    category: 'blinds',
    subcategory: 'Roman Blinds',
    sku: 'XYZ-BLD-RM07',
    description: 'Hand-finished architectural Roman blinds with contrast linen border banding and concealed fiberglass support rods for crisp horizontal folds.',
    descriptionAr: 'ستائر رومانية منفذة يدوياً بحواف من الكتان المتباين وطيات هندسية متناسقة تضفي دفئاً معمارياً.',
    image: GENERATED_IMAGES.blindsRoman,
    gallery: [GENERATED_IMAGES.blindsRoman, GENERATED_IMAGES.blindsSunscreen],
    rooms: ['Office', 'Dining Room', 'Bedroom', 'Study'],
    material: 'Woven Bamboo Reed & Raw Dupioni Silk Blend',
    texture: 'Tactile Ribbed Weave',
    style: 'Architectural Editorial',
    colors: ['Sandstone & Charcoal Border', 'Natural Birch & Ivory', 'Warm Walnut'],
    sizes: ['Custom Quotation Required — Width 60cm to 300cm, Drop up to 350cm'],
    specifications: 'Headrail: Heavy-duty geared rotary chain or concealed Somfy tubular motor | Lining: Optional dim-out or 100% blackout lining.',
    maintenance: 'Dust lightly with microfiber cloth or soft brush attachment.',
    availability: 'Made to Measure',
    featured: true,
  },
  {
    id: 'prod-blind-sunscreen-08',
    name: 'Helios 3% Solar Sunscreen & Zebra Day-Night Architectural Blind',
    nameAr: 'ستائر رول عازلة للشمس (Sunscreen 3%) وستائر زيبرا',
    category: 'blinds',
    subcategory: 'Sunscreen Blinds',
    sku: 'XYZ-BLD-SS08',
    description: 'Technical architectural mesh sunscreen roller blind that eliminates 97% of UV rays and screen glare while preserving crisp views of the Dubai skyline.',
    descriptionAr: 'ستائر رول تقنية تحجب 97% من الأشعة فوق البنفسجية ووهج الشمس مع الحفاظ على رؤية واضحة للإطلالة الخارجية.',
    image: GENERATED_IMAGES.blindsSunscreen,
    gallery: [GENERATED_IMAGES.blindsSunscreen, GENERATED_IMAGES.blindsRoman],
    rooms: ['Office', 'Living Room', 'Penthouse', 'Kitchen'],
    material: 'PVC-Free Fiberglass Solar Mesh (GREENGUARD Gold Certified)',
    texture: 'Precision Technical Basketweave',
    style: 'Modern Executive & Penthouse',
    colors: ['Chalk Ivory', 'Warm Stone', 'Bronze Charcoal', 'Obsidian Slate'],
    sizes: ['Custom Quotation Required — Width up to 340cm, Drop up to 420cm'],
    specifications: 'Openness Factor: 1%, 3%, or 5% | Fire Rating: NFPA 701 & BS 5867 | Hardware: Brushed aluminum fascia cassette or recessed ceiling pocket.',
    maintenance: 'Wipe clean with damp cloth and mild neutral soap.',
    availability: 'Made to Measure',
    featured: true,
  },
  {
    id: 'prod-blind-blackout-roller-09',
    name: 'Nocturne Motorized Blackout Roller & Zebra Blind System',
    nameAr: 'ستائر رول بلاك أوت وزيبرا كهربائية بنظام سونيسي الصامت',
    category: 'blinds',
    subcategory: 'Blackout Roller Blinds',
    sku: 'XYZ-BLD-BR09',
    description: 'Zero-glare blackout roller and dual-layer Zebra blinds with side light-guide channels and Somfy Sonesse ultra-quiet tubular motorization.',
    descriptionAr: 'ستائر رول بلاك أوت وستائر زيبرا مزدوجة مع مسارات جانبية لمنع تسرب الضوء ومحركات سومفي الصامتة.',
    image: GENERATED_IMAGES.executiveOffice,
    gallery: [GENERATED_IMAGES.executiveOffice, GENERATED_IMAGES.blindsSunscreen],
    rooms: ['Bedroom', 'Office', 'Media Room'],
    material: '3-Ply Acrylic-Backed Blackout Textile + Anodized Cassette',
    texture: 'Smooth Architectural Matte',
    style: 'Minimalist Modern',
    colors: ['Alabaster White', 'Warm Limestone', 'Anthracite'],
    sizes: ['Custom Quotation Required — Made to Measure'],
    specifications: 'Control: Somfy WireFree Lithium-Ion or 230V Hardwired | Available in Roller, Blackout Roller, Zebra, Venetian Timber, and Vertical formats.',
    maintenance: 'Antistatic surface; wipe gently with dry microfiber cloth.',
    availability: 'Made to Measure',
    featured: false,
  },
  {
    id: 'prod-wallpaper-silk-10',
    name: 'Aurelia Hand-Embossed Raw Silk & Gold Relief Wallcovering',
    nameAr: 'ورق جدران أوريليا من الحرير الطبيعي والنقوش الذهبية البارزة',
    category: 'wallpaper',
    subcategory: 'Silk Wallpaper',
    sku: 'XYZ-WLP-SL10',
    description: 'Artisanal wallcovering crafted on a natural slub silk ground with hand-troweled botanical gesso relief and muted champagne gold leaf patina.',
    descriptionAr: 'ورق جدران فني مصنوع على قاعدة من الحرير الطبيعي مع نقوش نباتية بارزة ولمسات من ورق الذهب المعتق.',
    image: GENERATED_IMAGES.wallpaperSilk,
    gallery: [GENERATED_IMAGES.wallpaperSilk, GENERATED_IMAGES.wallPanelsMural],
    rooms: ['Majlis', 'Living Room', 'Bedroom', 'Dining Room'],
    material: 'Natural Raw Silk on Non-Woven Architectural Backing',
    texture: '3D Bas-Relief & Slub Silk',
    style: 'Bespoke Botanical Couture',
    colors: ['Champagne Gold on Raw Ivory', 'Warm Bronze on Travertine', 'Pewter on Pearl'],
    sizes: ['Bespoke Mural Panels (Custom Wall Width x Height — Quotation Required)'],
    specifications: 'Substrate: Heavyweight breathable non-woven | Fire Classification: Euroclass B-s1, d0 | Acoustic benefit: Reduces high-frequency room echo | Installation: Professional paste-the-wall by XYZ master installers.',
    maintenance: 'Dust gently with dry feather duster or dry microfiber cloth.',
    availability: 'Bespoke Commission',
    featured: true,
  },
  {
    id: 'prod-wallpaper-marble-mural-11',
    name: 'Calacatta & Navona Travertine Book-Matched Marble Mural Wallpaper',
    nameAr: 'جدارية ورق جدران بتصميم الرخام والترافرتين المتطابق (Mural)',
    category: 'wallpaper',
    subcategory: 'Marble Wallpaper',
    sku: 'XYZ-WLP-MB11',
    description: 'Custom-scaled architectural mural wallcovering reproducing book-matched Navona travertine and Calacatta veining on a mineral-textured non-woven canvas.',
    descriptionAr: 'جدارية مخصصة بمقاس الجدار تحاكي عروق حجر الترافرتين والرخام الطبيعي بملمس حجري غير لامع.',
    image: GENERATED_IMAGES.wallPanelsMural,
    gallery: [GENERATED_IMAGES.wallPanelsMural, GENERATED_IMAGES.wallpaperSilk],
    rooms: ['Living Room', 'Majlis', 'Lobby & Reception', 'Dining Room'],
    material: 'Mineral Quartz & Non-Woven Architectural Canvas',
    texture: 'Honed Stone & Mineral Relief',
    style: 'Architectural Monolith',
    colors: ['Roman Travertine Sand', 'Calacatta Warm Vein', 'Onyx Champagne'],
    sizes: ['Printed to Exact Wall Dimensions (Custom Quotation Required)'],
    specifications: 'Zero-repeat bespoke mural scaling | Washable matte mineral topcoat | Anti-fungal adhesive system for UAE climate control.',
    maintenance: 'Wipe with soft damp sponge.',
    availability: 'Bespoke Commission',
    featured: true,
  },
  {
    id: 'prod-wallpaper-textured-3d-12',
    name: 'Travertino 3D Geometric & Acoustic Textured Wallcovering',
    nameAr: 'ورق جدران ثلاثي الأبعاد وهندسي بملمس الجص الحجري والعزل الصوتي',
    category: 'wallpaper',
    subcategory: '3D Wallpaper',
    sku: 'XYZ-WLP-3D12',
    description: 'Dimensional 3D embossed geometric and lime-plaster wallcovering with micro-acoustic foam backing that dampens room reverberation.',
    descriptionAr: 'تكسية جدارية ثلاثية الأبعاد بنقوش هندسية وملمس الجير الطبيعي مع طبقة خلفية لتحسين الصوتيات.',
    image: GENERATED_IMAGES.wallpaperSilk,
    rooms: ['Bedroom', 'Office', 'Media Room', 'Living Room'],
    material: 'Suede-Touch Mineral Composite on Acoustic Non-Woven Backing',
    texture: 'Sculpted 3D Architectural Relief',
    style: 'Wabi-Sabi & Minimalist Villa',
    colors: ['Navona Ivory', 'Desert Limestone', 'Smoked Basalt'],
    sizes: ['Wide-Format Architectural Rolls (Custom Quotation Required)'],
    specifications: 'Also available in Textured, Floral, Geometric, and Custom Mural specifications | Euroclass B-s1, d0 Fire Rated.',
    maintenance: 'Vacuum gently with soft brush or wipe with dry cloth.',
    availability: 'Made to Measure',
    featured: false,
  },
  {
    id: 'prod-flooring-oak-13',
    name: 'Versailles Prime European Oak Herringbone Parquet Flooring',
    nameAr: 'باركيه خشب البلوط الأوروبي فرساي بتصميم هيرينغ بون',
    category: 'flooring-furniture',
    subcategory: 'Flooring',
    sku: 'XYZ-FLR-OK13',
    description: 'Engineered 15mm European white oak parquet with a 4mm solid hardwood wear layer, finished in ultra-matte natural oil and acclimated for UAE air-conditioned interiors.',
    descriptionAr: 'باركيه خشب بلوط أوروبي هندسي بسماكة 15 ملم وطبقة خشب صلب 4 ملم، معالج ليتحمل أجواء التكييف في الإمارات.',
    image: GENERATED_IMAGES.flooringOak,
    gallery: [GENERATED_IMAGES.flooringOak, GENERATED_IMAGES.projectAfter],
    rooms: ['Living Room', 'Bedroom', 'Villa Double-Height', 'Office'],
    material: 'European White Oak + Multi-Layer Birch Core',
    texture: 'Lightly Brushed Matte Grain',
    style: 'Classic Contemporary Villa',
    colors: ['Warm Honey Oak', 'Raw Nordic Blonde', 'Smoked Walnut'],
    sizes: ['Herringbone 120x600x15mm | Wide Plank 190x1900x15mm (Site Survey Required)'],
    specifications: 'Installation: Full-spread flexible acoustic adhesive or floating acoustic underlay | Moisture-tested subfloor preparation included.',
    maintenance: 'Sweep regularly and clean with pH-neutral wood floor soap.',
    availability: 'In Stock - Dubai Atelier',
    featured: true,
  },
  {
    id: 'prod-carpet-wool-silk-14',
    name: 'Sahara Hand-Tufted New Zealand Wool & Silk Relief Carpet',
    nameAr: 'سجاد صحارى المفصل يدوياً من صوف نيوزيلندا والحرير الطبيعي',
    category: 'flooring-furniture',
    subcategory: 'Carpets',
    sku: 'XYZ-CRP-WS14',
    description: 'Bespoke hand-tufted area rugs and wall-to-wall villa carpets combining loop-pile New Zealand wool with high-lustre botanical silk carving.',
    descriptionAr: 'سجاد فاخر مفصل حسب أبعاد الغرفة يجمع بين الصوف النيوزيلندي الكثيف وعروق الحرير الطبيعي البارزة.',
    image: GENERATED_IMAGES.carpetWoolSilk,
    gallery: [GENERATED_IMAGES.carpetWoolSilk, GENERATED_IMAGES.flooringOak],
    rooms: ['Majlis', 'Living Room', 'Bedroom', 'Dining Room'],
    material: '75% New Zealand Virgin Wool, 25% Spun Bamboo & Mulberry Silk',
    texture: 'High-Low Carved Loop & Cut Pile',
    style: 'Quiet Luxury & Modern Majlis',
    colors: ['Dune Ivory & Champagne', 'Warm Travertine & Taupe', 'Pearl & Pewter'],
    sizes: ['Custom Room Perimeter Binding or Bespoke Area Rug Sizes (Quotation Required)'],
    specifications: 'Pile Weight: 4,200 g/sqm | Backing: Organic Cotton Canvas + Heavy Acoustic Felt Underlay.',
    maintenance: 'Vacuum without beater bar; professional specialist rug care annually.',
    availability: 'Bespoke Commission',
    featured: true,
  },
  {
    id: 'prod-furniture-boucle-sofa-15',
    name: 'Serpentine Bespoke Curved Italian Bouclé Modular Sofa',
    nameAr: 'كنب سيربنتين المنحني المفصل حسب الطلب بقماش البوكليه الإيطالي',
    category: 'flooring-furniture',
    subcategory: 'Custom Furniture',
    sku: 'XYZ-FRN-BC15',
    description: 'Made-to-measure architectural curved sofa crafted on a kiln-dried beechwood frame with multi-density feather-wrapped cushions and Italian alpaca-blend bouclé upholstery.',
    descriptionAr: 'كنب معماري منحني ينفذ حسب مقاسات صالة الفيلا بهيكل من خشب الزان المجفف وتنجيد بوكليه إيطالي فاخر.',
    image: GENERATED_IMAGES.furnitureSofa,
    gallery: [GENERATED_IMAGES.furnitureSofa, GENERATED_IMAGES.heroVilla],
    rooms: ['Living Room', 'Majlis', 'Penthouse', 'Villa Double-Height'],
    material: 'Kiln-Dried Solid Beech Frame + Italian Cotton-Wool Bouclé',
    texture: 'Tactile Nubby Bouclé Weave',
    style: 'Organic Architectural Modernism',
    colors: ['Chalk Alabaster', 'Oatmeal Sand', 'Warm Truffle'],
    sizes: ['Custom Radius & Modular Length from 280cm to 650cm (Quotation Required)'],
    specifications: 'Seat Ergonomics: Custom depth (95cm–115cm) and firmness calibration | Stain Protection: Nano-hydrophobic fabric treatment.',
    maintenance: 'Brush lightly with soft upholstery brush; spot clean with specialist foam.',
    availability: 'Bespoke Commission',
    featured: true,
  },
  {
    id: 'prod-wall-panels-fluted-16',
    name: 'Acoustica Fluted American Walnut & Travertine Wall Panel System',
    nameAr: 'ألواح جدارية مضلعة من خشب الجوز الأمريكي وحجر الترافرتين العازل للصوت',
    category: 'flooring-furniture',
    subcategory: 'Wall Panels',
    sku: 'XYZ-WPN-AW16',
    description: 'Bespoke floor-to-ceiling fluted timber slats and book-matched stone veneer wall panels with integrated warm 2700K LED grazing channels and acoustic felt backing.',
    descriptionAr: 'تكسيات وألواح جدارية مضلعة بارتفاع السقف من خشب الجوز الطبيعي مع إضاءة مخفية دافئة وعزل صوتي.',
    image: GENERATED_IMAGES.wallPanelsMural,
    gallery: [GENERATED_IMAGES.wallPanelsMural, GENERATED_IMAGES.furnitureSofa],
    rooms: ['Living Room', 'Bedroom', 'Office', 'Media Room', 'Majlis'],
    material: 'Natural Crown-Cut American Walnut Veneer + High-Density Acoustic Felt Core',
    texture: 'Precision Fluted Ribbing & Honed Stone',
    style: 'Contemporary Architectural Fit-Out',
    colors: ['Natural American Walnut', 'Smoked Oak', 'Warm Ash & Travertine'],
    sizes: ['Custom Floor-to-Ceiling Panels up to 480cm Seamless Height (Quotation Required)'],
    specifications: 'Acoustic Rating: NRC 0.75 | Integrated Joinery: Concealed jib doors, media recesses, and linear LED channels.',
    maintenance: 'Dust with dry microfiber cloth; treat wood veneer with natural beeswax polish bi-annually.',
    availability: 'Bespoke Commission',
    featured: true,
  },
];

export const INITIAL_PROJECTS: PortfolioProjectItem[] = [
  {
    id: 'proj-emirates-hills-01',
    title: 'Sector E Signature Villa Sanctuary (Conceptual Study)',
    titleAr: 'دراسة تصميمية لفيلا في تلال الإمارات - القطاع E (نموذج توضيحي)',
    location: 'Emirates Hills, Dubai',
    locationAr: 'تلال الإمارات، دبي',
    propertyType: 'Villas',
    roomCategory: 'Living Rooms',
    style: 'Warm Architectural Modernism',
    completionDate: 'Concept Portfolio Study',
    description: 'Conceptual interior architecture showcase illustrating an 11,500 sq.ft villa transformation in Emirates Hills. Scope demonstrates bespoke American walnut library joinery, herringbone European oak parquet, recessed coffered lighting, and 4.8-meter motorized silk-linen drapery.',
    descriptionAr: 'دراسة تصميمية توضيحية لتحول داخلي شامل لفيلا في تلال الإمارات تشمل أعمال الخشب المعماري وأرضيات الباركيه والستائر الكهربائية.',
    image: GENERATED_IMAGES.projectAfter,
    gallery: [
      GENERATED_IMAGES.projectAfter,
      GENERATED_IMAGES.flooringOak,
      GENERATED_IMAGES.furnitureSofa,
      GENERATED_IMAGES.curtainsPinchPleat,
    ],
    beforeImage: GENERATED_IMAGES.projectBefore,
    afterImage: GENERATED_IMAGES.projectAfter,
    videoUrl: 'demo-video://villa-transformation',
    materialsUsed: [
      'Versailles Prime European Oak Herringbone Parquet',
      'Lumina 320cm Belgian Linen Ripple Fold Sheers',
      'Crown-Cut American Walnut Fluted Acoustic Wall Panels',
      'Somfy Glydea Ultra Recessed Motorized Tracks',
    ],
    isConceptDemo: true,
    services: ['villa-interior-design', 'home-renovation', 'custom-furniture', 'flooring-solutions'],
    featured: true,
  },
  {
    id: 'proj-palm-frond-02',
    title: 'Frond G Waterfront Villa Pavilion (Conceptual Study)',
    titleAr: 'دراسة تصميمية لفيلا واجهة بحرية في نخلة جميرا (نموذج توضيحي)',
    location: 'Palm Jumeirah, Dubai',
    locationAr: 'نخلة جميرا، دبي',
    propertyType: 'Villas',
    roomCategory: 'Full Property',
    style: 'Coastal Minimalist Luxury',
    completionDate: 'Concept Portfolio Study',
    description: 'Conceptual double-height waterfront living space overlooking the Dubai Marina skyline. Outfitted with 6.5-meter motorized Belgian linen wave sheers, honed Roman travertine cladding, and a custom 5.2-meter curved bouclé sofa.',
    descriptionAr: 'دراسة تصميمية لصالة معيشة مزدوجة الارتفاع في نخلة جميرا مجهزة بستائر ويف كهربائية بارتفاع 6.5 متر وكنب بوكليه منحني.',
    image: GENERATED_IMAGES.heroVilla,
    gallery: [
      GENERATED_IMAGES.heroVilla,
      GENERATED_IMAGES.furnitureSofa,
      GENERATED_IMAGES.curtainsWave,
      GENERATED_IMAGES.carpetWoolSilk,
    ],
    beforeImage: GENERATED_IMAGES.projectBefore,
    afterImage: GENERATED_IMAGES.heroVilla,
    videoUrl: 'demo-video://contemporary-living',
    materialsUsed: [
      'Serpentine Bespoke Curved Italian Bouclé Sofa',
      'Honed Navona Roman Travertine Plinths',
      'Double-Height Solar-Stable Belgian Linen Sheers',
      'Sahara Hand-Tufted Wool & Silk Area Rug',
    ],
    isConceptDemo: true,
    services: ['residential-interior-design', 'villa-interior-design', 'custom-furniture'],
    featured: true,
  },
  {
    id: 'proj-downtown-penthouse-03',
    title: 'Boulevard Sky Triplex Penthouse (Conceptual Study)',
    titleAr: 'دراسة تصميمية لبنتهاوس بوليفارد في وسط مدينة دبي (نموذج توضيحي)',
    location: 'Downtown Dubai',
    locationAr: 'وسط مدينة دبي',
    propertyType: 'Penthouse',
    roomCategory: 'Bedrooms',
    style: 'Quiet Penthouse Elegance',
    completionDate: 'Concept Portfolio Study',
    description: 'Conceptual window styling and acoustic wall treatment study for a triplex penthouse in Downtown Dubai. Showcases layered motorized wave sheers and 100% thermal blackout velvet drapery recessed into custom gypsum pockets.',
    descriptionAr: 'دراسة تصميمية لتجهيز نوافذ وتكسيات جدارية لبنتهاوس في وسط مدينة دبي مع نظام ستائر مزدوج مخفي داخل الأسقف.',
    image: GENERATED_IMAGES.penthouseLiving,
    gallery: [
      GENERATED_IMAGES.penthouseLiving,
      GENERATED_IMAGES.masterBedroom,
      GENERATED_IMAGES.curtainsPinchPleat,
      GENERATED_IMAGES.curtainTrackDetail,
    ],
    beforeImage: GENERATED_IMAGES.projectBefore,
    afterImage: GENERATED_IMAGES.penthouseLiving,
    videoUrl: 'demo-video://penthouse-interior',
    materialsUsed: [
      'Sovereign Pinch Pleat Velvet Thermal Blackout Drapery',
      'Voile d’Or Silk-Linen Daytime Privacy Sheer',
      'Upholstered Acoustic Suede Headboard & Wall Panels',
    ],
    isConceptDemo: true,
    services: ['apartment-interior-design', 'residential-interior-design'],
    featured: true,
  },
  {
    id: 'proj-difc-office-04',
    title: 'DIFC Executive Family Office Suite (Conceptual Study)',
    titleAr: 'دراسة تصميمية لمقر مكتب عائلي في مركز دبي المالي العالمي (نموذج توضيحي)',
    location: 'DIFC, Dubai',
    locationAr: 'مركز دبي المالي العالمي، دبي',
    propertyType: 'Offices',
    roomCategory: 'Executive Suite',
    style: 'Executive Architectural',
    completionDate: 'Concept Portfolio Study',
    description: 'Conceptual commercial fit-out and shading study for a private investment suite in DIFC. Features motorized walnut timber Venetian blinds, 3% charcoal-bronze solar sunscreen roller blinds, and fluted acoustic wall panelling.',
    descriptionAr: 'دراسة تصميمية لتشطيب وتظليل مكتب تنفيذي في مركز دبي المالي العالمي مع ستائر خشبية كهربائية وستائر رول عازلة للوهج وتكسيات خشبية عازلة للصوت.',
    image: GENERATED_IMAGES.executiveOffice,
    gallery: [
      GENERATED_IMAGES.executiveOffice,
      GENERATED_IMAGES.blindsSunscreen,
      GENERATED_IMAGES.blindsRoman,
      GENERATED_IMAGES.wallPanelsMural,
    ],
    beforeImage: GENERATED_IMAGES.projectBefore,
    afterImage: GENERATED_IMAGES.executiveOffice,
    videoUrl: 'demo-video://modern-office',
    materialsUsed: [
      'Helios 3% Solar Sunscreen Architectural Roller Blinds',
      'XYZ Raw Silk & Woven Timber Roman Blinds',
      'Acoustica Fluted American Walnut Wall Panels',
    ],
    isConceptDemo: true,
    services: ['office-interior-design', 'commercial-interior-design', 'interior-fit-out'],
    featured: true,
  },
  {
    id: 'proj-saadiyat-gallery-05',
    title: 'Saadiyat Residence & Majlis Salon (Conceptual Study)',
    titleAr: 'دراسة تصميمية لمجلس ومنزل خاص في جزيرة السعديات (نموذج توضيحي)',
    location: 'Saadiyat Island, Abu Dhabi',
    locationAr: 'جزيرة السعديات، أبوظبي',
    propertyType: 'Residential',
    roomCategory: 'Living Rooms',
    style: 'Artisanal Heritage Couture',
    completionDate: 'Concept Portfolio Study',
    description: 'Conceptual interior study featuring hand-embossed raw silk and champagne gold-leaf wallcoverings paired with book-matched travertine feature walls and hand-tufted wool-silk carpets.',
    descriptionAr: 'دراسة تصميمية لتكسية الجدران بورق جدران من الحرير الطبيعي الموشى بالذهب مع سجاد الصوف والحرير المفصل.',
    image: GENERATED_IMAGES.abuDhabiMajlis,
    gallery: [
      GENERATED_IMAGES.abuDhabiMajlis,
      GENERATED_IMAGES.wallPanelsMural,
      GENERATED_IMAGES.wallpaperSilk,
      GENERATED_IMAGES.carpetWoolSilk,
    ],
    beforeImage: GENERATED_IMAGES.projectBefore,
    afterImage: GENERATED_IMAGES.abuDhabiMajlis,
    videoUrl: 'demo-video://designer-wallpaper',
    materialsUsed: [
      'Aurelia Hand-Embossed Raw Silk & Gold Relief Wallcovering',
      'Book-Matched Navona Travertine Mural Wall System',
      'Sahara Hand-Tufted New Zealand Wool & Silk Carpet',
    ],
    isConceptDemo: true,
    services: ['residential-interior-design', 'custom-furniture', 'flooring-solutions'],
    featured: true,
  },
  {
    id: 'proj-jumeirah-hospitality-06',
    title: 'Jumeirah Coastal Culinary & Dining Pavilion (Conceptual Study)',
    titleAr: 'دراسة تصميمية لصالة ومطبخ ضيافة في جميرا (نموذج توضيحي)',
    location: 'Jumeirah, Dubai',
    locationAr: 'جميرا، دبي',
    propertyType: 'Hospitality',
    roomCategory: 'Kitchens',
    style: 'Warm Mediterranean Hospitality',
    completionDate: 'Concept Portfolio Study',
    description: 'Conceptual hospitality and private dining pavilion showcasing monolithic raw travertine stone islands, fluted walnut joinery, tailored Roman window blinds, and acoustic wall treatments.',
    descriptionAr: 'دراسة تصميمية لمشروع ضيافة ومطبخ مفتوح فاخر مع جزيرة من حجر الترافرتين وستائر رومانية وتكسيات خشبية عازلة للصوت.',
    image: GENERATED_IMAGES.architecturalKitchen,
    gallery: [
      GENERATED_IMAGES.architecturalKitchen,
      GENERATED_IMAGES.blindsRoman,
      GENERATED_IMAGES.wallpaperSilk,
      GENERATED_IMAGES.flooringOak,
    ],
    beforeImage: GENERATED_IMAGES.projectBefore,
    afterImage: GENERATED_IMAGES.architecturalKitchen,
    videoUrl: 'demo-video://premium-kitchen',
    materialsUsed: [
      'Monolithic Raw Roman Travertine Joinery & Island',
      'XYZ Woven Timber & Linen Tailored Roman Blinds',
      'Fluted American Walnut Acoustic Wall System',
    ],
    isConceptDemo: true,
    services: ['restaurant-hospitality-design', 'commercial-interior-design', 'custom-furniture'],
    featured: false,
  },
];

export const INITIAL_APPROVED_REVIEWS: CustomerReviewItem[] = [];

export const UAE_SERVICE_AREAS: UaeServiceAreaItem[] = [
  {
    slug: 'dubai',
    emirate: 'Dubai',
    emirateAr: 'دبي',
    headline: 'Villa Interior Architecture, Motorized Curtains & Bespoke Furnishings in Dubai',
    headlineAr: 'التصميم الداخلي للفلل والستائر الكهربائية والمفروشات المخصصة في دبي',
    communities: [
      'Palm Jumeirah',
      'Emirates Hills',
      'Dubai Hills Estate',
      'Downtown Dubai & DIFC',
      'Jumeirah Bay & District One',
      'Arabian Ranches & Jumeirah Golf Estates',
    ],
    architecturalFocus:
      'Double-height villa reception halls up to 9 meters, curved panoramic penthouse glazing, and compliance with Emaar, Nakheel, Meraas, and DIFC fit-out regulations.',
    architecturalFocusAr:
      'تجهيز صالات الفلل مزدوجة الارتفاع حتى 9 أمتار، والواجهات الزجاجية المنحنية للبنتهاوس، مع الالتزام التام باشتراطات إعمار ونخيل ومركز دبي المالي العالمي.',
    climateAndShadingNotes:
      'West-facing coastal and desert villas in Dubai experience peak afternoon solar gain; we specify 3% openness solar meshes and 3-pass thermal blackout linings integrated with Somfy KNX automation.',
    consultationAvailability:
      'Daily complimentary mobile sample studio & laser measurement visits across all Dubai communities.',
    heroImage: GENERATED_IMAGES.heroVilla,
  },
  {
    slug: 'abu-dhabi',
    emirate: 'Abu Dhabi',
    emirateAr: 'أبوظبي',
    headline: 'Cultural Sanctuary Interiors, Majlis Couture & Window Styling in Abu Dhabi',
    headlineAr: 'تصميم المجالس والفلل الفاخرة وتفصيل الستائر وورق الجدران في أبوظبي',
    communities: [
      'Saadiyat Island',
      'Al Reem Island & Al Maryah Island',
      'Yas Island & West Yas',
      'Al Bateen & Al Raha Beach',
    ],
    architecturalFocus:
      'Grand formal majlis salons, museum-grade art lighting, acoustic raw silk wallcoverings, and coastal humidity-stabilized engineered oak parquet.',
    architecturalFocusAr:
      'تصميم المجالس الرسمية الفخمة، وتكسيات الجدران من الحرير الطبيعي، وأرضيات الباركيه المعالجة لمقاومة الرطوبة الساحلية في جزيرة السعديات والريم وياس.',
    climateAndShadingNotes:
      'Coastal island residences on Saadiyat and Yas benefit from corrosion-resistant anodized aluminum tracks and breathable non-woven silk wallcovering substrates.',
    consultationAvailability:
      'Scheduled complimentary on-site consultations and sample presentations across Abu Dhabi.',
    heroImage: GENERATED_IMAGES.abuDhabiMajlis,
  },
  {
    slug: 'sharjah',
    emirate: 'Sharjah',
    emirateAr: 'الشارقة',
    headline: 'Family Villa Interiors, Custom Majlis Upholstery & Drapery in Sharjah',
    headlineAr: 'تصميم الفلل العائلية وتفصيل المجالس والستائر في الشارقة',
    communities: [
      'Aljada & Masaar Forest Community',
      'Tilal City & Al Tai',
      'Al Khan Waterfront & Al Majaz',
      'Al Rahmaniya & Al Noaf Villas',
    ],
    architecturalFocus:
      'Spacious family villas, bespoke majlis seating, acoustic privacy drapery, and durable herringbone flooring tailored for multi-generational residences.',
    architecturalFocusAr:
      'تأثيث الفلل العائلية الواسعة، وتفصيل جلسات المجالس والستائر العازلة للصوت والحرارة في مجمعات مسار والجادة والرحمانية.',
    climateAndShadingNotes:
      'High-insulation thermal blackout drapery and acoustic wall panelling reduce HVAC load and enhance privacy across expansive villa plots.',
    consultationAvailability:
      'Complimentary site measurement and sample presentation appointments available throughout Sharjah.',
    heroImage: GENERATED_IMAGES.furnitureSofa,
  },
  {
    slug: 'ajman',
    emirate: 'Ajman',
    emirateAr: 'عجمان',
    headline: 'Waterfront & Residential Curtains, Blinds & Interior Fit-Out in Ajman',
    headlineAr: 'تفصيل الستائر والبلايندز والتشطيبات الداخلية في عجمان',
    communities: [
      'Al Zorah Golf & Beachfront Villas',
      'Ajman Corniche Residences',
      'Al Yasmeen & Al Zahya Villa Communities',
    ],
    architecturalFocus:
      'Coastal resort villas in Al Zorah and contemporary family townhouses requiring made-to-measure wave drapery, blackout roller blinds, and moisture-resistant SPC and oak flooring.',
    architecturalFocusAr:
      'تجهيز فلل الزوراء الساحلية والمجمعات السكنية الحديثة بستائر الويف المفصلة والبلايندز وأرضيات الباركيه المقاومة للرطوبة.',
    climateAndShadingNotes:
      'Marine-grade powder-coated curtain tracks and UV-stabilized Belgian linen sheers prevent salt-air wear along beachfront properties.',
    consultationAvailability:
      'By-appointment on-site laser measurement and mobile sample visits across Ajman.',
    heroImage: GENERATED_IMAGES.flooringOak,
  },
];

export const INITIAL_ARTICLES: BlogArticleItem[] = [
  {
    id: 'art-dubai-curtains-guide',
    title: 'Architect’s Guide to Motorized Wave Curtains & Thermal Linings for Dubai Villas',
    titleAr: 'دليل المعماريين لاختيار ستائر الويف الكهربائية والعزل الحراري لفلل دبي',
    slug: 'motorized-wave-curtains-dubai-villas-guide',
    category: 'Curtains & Shading',
    excerpt: 'How to specify ceiling pocket depths, Somfy motor torque, and UV-resistant Belgian linen sheers for double-height UAE glass facades.',
    excerptAr: 'تعرف على المقاسات الهندسية لتجاويف الأسقف الجبسية واختيار محركات سومفي وأقمشة الكتان المقاومة لشمس الإمارات.',
    content: `Double-height glazing defines contemporary villa architecture across Palm Jumeirah, Dubai Hills, and Emirates Hills. Yet without thoughtful solar and acoustic control, expansive glass facades introduce glare, radiant heat transfer, and echo.\n\n1. Ceiling Pocket Dimensions for Recessed Tracks\nWhen designing a double-track motorized system (sheer + blackout) with an 80mm wave glider profile, instruct your gypsum contractor to leave a minimum recessed pocket width of 22cm to 25cm and a depth of 15cm, reinforced with 18mm marine plywood backing.\n\n2. Selecting Solar-Stable Sheers for the UAE Climate\nPure untreated natural fibers can degrade under intense South-West desert exposure. We specify double-width 320cm linen-blend voiles woven with UV-stabilized yarns that preserve the organic slub texture of Belgian linen while resisting sun-rot.\n\n3. Smart Automation Protocols\nWhether your residence operates on wired KNX automation or wireless RTS/Zigbee, scheduling your west-facing blackout or solar blinds to close automatically at 2:00 PM can reduce indoor cooling load significantly.`,
    contentAr: `تتميز الفلل الحديثة في نخلة جميرا ودبي هيلز بالواجهات الزجاجية الشاهقة، مما يتطلب تخطيطاً هندسياً دقيقاً للستائر الكهربائية والعزل الحراري.\n\n1. أبعاد تجويف السقف الجبسي (Curtain Pocket)\nلتركيب مسار مزدوج (شيفون + بلاك أوت) بنظام الويف، يوصى بترك عرض 22 إلى 25 سم وعمق 15 سم مع تدعيم السقف بخشب البلايوود.\n\n2. أقمشة مقاومة لأشعة الشمس\nنعتمد أقمشة كتان بلجيكي ممزوجة بألياف مقاومة للأشعة فوق البنفسجية لضمان ثبات اللون والمتانة لسنوات طويلة.`,
    author: 'Tariq Al-Mansoor, Principal Interior Architect',
    publishedDate: 'November 2026',
    readingTime: '5 min read',
    image: GENERATED_IMAGES.curtainsWave,
    seoTitle: 'Motorized Wave Curtains Dubai | Villa Curtain Pocket & Fabric Guide',
    seoDescription: 'Expert architectural guide to custom motorized wave curtains, ceiling pocket dimensions, and thermal blackout drapery in Dubai and across the UAE.',
    featured: true,
  },
  {
    id: 'art-villa-renovation-dubai',
    title: 'Materials of Quiet Luxury: Honed Travertine, Raw Silk Walls & European Oak in UAE Interiors',
    titleAr: 'خامات الفخامة الهادئة: حجر الترافرتين وورق الجدران الحريري وباركيه البلوط في الإمارات',
    slug: 'quiet-luxury-villa-interior-design-dubai',
    category: 'Villa Interior Design',
    excerpt: 'Moving beyond high-gloss marble toward tactile, warm architectural materials that age with grace in Dubai residences.',
    excerptAr: 'التحول من الرخام اللامع التقليدي نحو الخامات الطبيعية الدافئة ذات الملمس الغني في منازل دبي.',
    content: `Across Dubai’s most discerning private commissions, interior architecture has shifted from mirror-polished surfaces toward tactile warmth and acoustic serenity.\n\nHoned Roman Travertine & Lime Plaster\nRather than cold white porcelain, open-pore or matte-filled travertine absorbs harsh glare and pairs effortlessly with champagne brass hardware.\n\nHand-Embossed Silk Wallcoverings\nReplacing flat painted drywall with raw silk and mineral relief wallcoverings introduces subtle shadow play throughout the day as desert light shifts across the room.\n\nAcclimated Engineered European Oak\nWhen installing herringbone parquet in continuously air-conditioned UAE villas, multi-layer birch-core engineered oak prevents seasonal expansion while delivering authentic timber warmth underfoot.`,
    contentAr: `تشهد مشاريع التصميم الداخلي الفاخرة في دبي تحولاً واضحاً نحو الفخامة الهادئة والخامات الطبيعية ذات الملمس الدافئ مثل حجر الترافرتين غير اللامع، وورق الجدران الحريري، وباركيه خشب البلوط الأوروبي المعالج.`,
    author: 'Elena Rostova, Head of Material Curation',
    publishedDate: 'October 2026',
    readingTime: '6 min read',
    image: GENERATED_IMAGES.wallpaperSilk,
    seoTitle: 'Villa Interior Design Dubai | Luxury Materials & Wallpaper Trends UAE',
    seoDescription: 'Discover how honed travertine, artisanal silk wallpaper, and herringbone oak parquet define contemporary villa interior design in Dubai.',
    featured: true,
  },
  {
    id: 'art-office-blinds-difc',
    title: 'Glare Control & Acoustic Comfort in Executive Dubai Workspaces',
    titleAr: 'التحكم في وهج الشمس والراحة الصوتية في المكاتب التنفيذية بدبي',
    slug: 'roller-roman-blinds-office-interior-design-dubai',
    category: 'Commercial & Office',
    excerpt: 'Comparing 3% solar screen roller blinds and tailored woven Roman blinds for DIFC and Business Bay executive suites.',
    excerptAr: 'مقارنة بين ستائر الرول العازلة للوهج والستائر الرومانية المنسوجة للمكاتب التنفيذية في دبي.',
    content: `High-altitude office towers in DIFC and Downtown Dubai enjoy extraordinary views, yet unmitigated solar glare disrupts video conferencing and causes eye strain.\n\nChoosing the Right Openness Factor\nFor north-facing facades, a 5% openness mesh preserves maximum transparency. For south and west elevations facing direct afternoon sun, a 1% to 3% charcoal-bronze solar screen absorbs glare while maintaining outward visibility.\n\nSoftening Boardroom Acoustics\nCombining tailored Roman blinds in woven timber and raw silk with fluted walnut acoustic panels eliminates hollow glass reverberation during critical executive briefings.`,
    contentAr: `تحتاج المكاتب التنفيذية في الأبراج الشاهقة بدبي إلى توازن دقيق بين الحفاظ على الإطلالة البانورامية ومنع انعكاس الشمس على الشاشات عبر ستائر الرول التقنية والستائر الرومانية الفاخرة.`,
    author: 'Tariq Al-Mansoor, Principal Interior Architect',
    publishedDate: 'September 2026',
    readingTime: '4 min read',
    image: GENERATED_IMAGES.blindsRoman,
    seoTitle: 'Roller Blinds & Office Interior Design Dubai | DIFC Workspace Guide',
    seoDescription: 'Architectural guide to solar screen roller blinds, Roman blinds, and acoustic office interior design in Dubai.',
    featured: false,
  },
];

export const FAQ_ITEMS = [
  {
    category: 'Interior Design',
    q: 'Do you provide turnkey villa and apartment interior design across all UAE Emirates?',
    a: 'Yes. Our XYZ studio in Dubai Design District handles concept design, 3D rendering, authority approvals, custom joinery, soft furnishings, and complete installation across Dubai, Abu Dhabi, Sharjah, and the Northern Emirates.',
    qAr: 'هل تقدمون خدمات التصميم الداخلي المتكامل للفلل والشقق في جميع إمارات الدولة؟',
    aAr: 'نعم، يتولى استوديو XYZ في حي دبي للتصميم كافة مراحل التصميم الثلاثي الأبعاد والتصاريح والتنفيذ المتكامل في دبي وأبوظبي وكافة الإمارات.',
  },
  {
    category: 'Curtains',
    q: 'How long does it take to measure, sew, and install custom curtains in Dubai?',
    a: 'Following your complimentary on-site measurement and fabric selection, standard bespoke curtains and wave sheers are crafted and installed within 5 to 10 working days.',
    qAr: 'كم يستغرق تفصيل وتركيب الستائر المخصصة في دبي؟',
    aAr: 'بعد الزيارة الميدانية المجانية واختيار الأقمشة، يتم تفصيل وتركيب الستائر خلال 5 إلى 10 أيام عمل.',
  },
  {
    category: 'Blinds',
    q: 'Can your motorized blinds and curtains work without pre-installed electrical wiring?',
    a: 'Yes. In addition to hardwired 230V Somfy motors, we offer rechargeable lithium-ion battery motors that install cleanly without chasing walls and run for 6 to 9 months on a single charge.',
    qAr: 'هل يمكن تركيب ستائر كهربائية بدون تمديدات كهربائية مسبقة؟',
    aAr: 'نعم، نوفر محركات تعمل ببطاريات الليثيوم القابلة لإعادة الشحن بدون الحاجة لتكسير الجدران وتدوم من 6 إلى 9 أشهر لكل شحنة.',
  },
  {
    category: 'Wallpaper',
    q: 'Are your luxury wallpapers suitable for UAE air-conditioned environments and humidity?',
    a: 'Every wallcovering in our collection uses breathable, dimensionally stable non-woven or silk-backed substrates applied with anti-fungal architectural adhesives engineered for UAE climate control.',
    qAr: 'هل ورق الجدران لديكم مناسب لأجواء التكييف والرطوبة في الإمارات؟',
    aAr: 'نعم، نستخدم ورق جدران ذا قواعد غير منسوجة تسمح بتنفس الجدار مع مواد لاصقة مقاومة للرطوبة ومصممة لمناخ الإمارات.',
  },
  {
    category: 'Installation',
    q: 'Is on-site laser measurement and fabric sample presentation really free?',
    a: 'Yes. Our design consultants bring curated fabric books, wallpaper swatches, and timber samples directly to your property anywhere in Dubai or Abu Dhabi for a complimentary site survey.',
    qAr: 'هل زيارة الموقع وأخذ المقاسات بالليزر وعرض العينات مجاني بالكامل؟',
    aAr: 'نعم، يقوم مستشارو التصميم لدينا بزيارة موقعكم مجاناً مع كتالوجات الأقمشة وورق الجدران والباركيه لأخذ المقاسات الدقيقة.',
  },
  {
    category: 'Pricing',
    q: 'Why do you provide custom quotations rather than fixed cart checkout prices?',
    a: 'Every window height, ceiling pocket geometry, track curvature, and fabric fullness ratio is bespoke. Issuing a tailored quotation after reviewing your dimensions guarantees transparent, accurate pricing with zero hidden installation fees.',
    qAr: 'لماذا تقدمون عروض أسعار مخصصة بدلاً من أسعار ثابتة؟',
    aAr: 'نظراً لأن كل نافذة ومساحة يتم تفصيلها حسب الأبعاد الدقيقة ونوع المسارات ونسبة الكشكشة، فإن عرض السعر المخصص يضمن شفافية ودقة تامة بدون أي رسوم مخفية.',
  },
  {
    category: 'Warranty',
    q: 'What warranty coverage is included with your products and installation?',
    a: 'All Somfy motorized systems carry an official 5-year warranty, and our custom drapery hardware, blinds mechanisms, and parquet installations include comprehensive after-sales warranty support [Editable per project contract].',
    qAr: 'ما هو الضمان المقدم على المنتجات والتركيب؟',
    aAr: 'تتمتع محركات سومفي بضمان رسمي لمدة 5 سنوات، كما تشمل كافة أعمال التفصيل والتركيب ضماناً شاملاً وخدمة ما بعد البيع.',
  },
  {
    category: 'Maintenance',
    q: 'Do you offer annual curtain steam-cleaning and re-draping services?',
    a: 'Yes. Our after-sales care team provides in-situ ultrasonic steam care and track inspection for double-height villa drapery.',
    qAr: 'هل توفرون خدمات تنظيف وصيانة الستائر بعد التركيب؟',
    aAr: 'نعم، يوفر فريق خدمة ما بعد البيع خدمات التنظيف بالبخار في الموقع وصيانة مسارات الستائر للفلل.',
  },
];

export const PARTNER_LOGOS = [
  { name: 'SOMFY FRANCE', role: 'Motorization Partner [Editable]' },
  { name: 'LORA PIANA INTERIORS', role: 'Textile Mill [Editable]' },
  { name: 'KVADRAT', role: 'Architectural Textiles [Editable]' },
  { name: 'ARTE WALLCOVERINGS', role: 'Artisanal Wallpaper [Editable]' },
  { name: 'DEDAR MILANO', role: 'Silk & Drapery [Editable]' },
  { name: 'EMAAR APPROVED VENDOR', role: 'Fit-Out Compliance [Editable]' },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Initial Consultation',
    titleAr: 'الاستشارة الأولية',
    desc: 'Private briefing at our Dubai Design District studio or at your residence to understand spatial goals, aesthetic direction, and timeline.',
    descAr: 'اجتماع خاص في استوديو حي دبي للتصميم أو في منزلكم لفهم تطلعاتكم وأسلوب التصميم المطلوب.',
  },
  {
    num: '02',
    title: 'Site Visit & Laser Measurements',
    titleAr: 'المعاينة الميدانية والقياس بالليزر',
    desc: 'Our technical surveyors record millimeter-accurate window drops, ceiling pocket clearances, subfloor moisture, and natural light exposure.',
    descAr: 'يقوم مهندسونا بأخذ مقاسات دقيقة بالليزر وفحص تجاويف الأسقف واتجاه إضاءة الشمس.',
  },
  {
    num: '03',
    title: 'Design & Material Selection',
    titleAr: 'التصميم واختيار الخامات',
    desc: 'Experience full-scale fabric drapes, raw silk wallcoverings, and timber samples inside your space under its actual ambient lighting.',
    descAr: 'معاينة عينات الأقمشة وورق الجدران والباركيه تحت الإضاءة الفعلية لمساحتكم.',
  },
  {
    num: '04',
    title: 'Transparent Quotation & Approval',
    titleAr: 'عرض السعر التفصيلي والاعتماد',
    desc: 'Receive an itemized specification schedule detailing exact meterage, track hardware, motorization, and installation schedule.',
    descAr: 'استلام عرض سعر مفصل وشفاف يوضح كافة المواصفات والأمتار والإكسسوارات والجدول الزمني.',
  },
  {
    num: '05',
    title: 'Bespoke Tailoring & Preparation',
    titleAr: 'التفصيل والتجهيز الحرفي',
    desc: 'Precision pattern-matching, invisible weighted hems, custom track bending, and joinery fabrication with strict quality control.',
    descAr: 'خياطة وتفصيل الستائر وثني المسارات وتصنيع الأثاث المخصص وفق أعلى معايير الجودة.',
  },
  {
    num: '06',
    title: 'White-Glove Delivery & Installation',
    titleAr: 'التوريد والتركيب الاحترافي',
    desc: 'Dust-free installation by our in-house master technicians, including high-scaffold villa rigging and smart-home motor programming.',
    descAr: 'تركيب نظيف واحترافي مع كي الستائر بالبخار وبرمجة المحركات الذكية.',
  },
  {
    num: '07',
    title: 'Final Inspection & Handover',
    titleAr: 'الفحص النهائي والتسليم',
    desc: 'Room-by-room walkthrough, fold dressing, care documentation handover, and activation of your warranty support.',
    descAr: 'جولة تفقدية شاملة لكل غرفة، وتسليم دليل العناية وتفعيل شهادة الضمان.',
  },
];

export interface VideoPortfolioItem {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  description: string;
  descriptionAr: string;
  videoUrl: string;
  posterUrl: string;
  storagePath?: string;
  posterStoragePath?: string;
  fileHash?: string;
  isUploadedVideo?: boolean;
  featured: boolean;
  enabled: boolean;
  sortOrder: number;
  altText: string;
  motionPreset?: 'pan-right' | 'pan-left' | 'zoom-in' | 'zoom-out' | 'diagonal-drift';
}

export const INITIAL_VIDEO_PORTFOLIO: VideoPortfolioItem[] = [
  {
    id: 'vid-01-villa-transformation',
    title: 'Luxury Villa Transformation',
    titleAr: 'تحويل فيلا فاخرة',
    category: 'Villas',
    description: 'Demonstration portfolio study showcasing a full architectural shell-to-sanctuary villa transformation with custom walnut joinery and recessed coffered lighting. [Editable Demo Video]',
    descriptionAr: 'عرض توضيحي لتحويل فيلا سكنية فاخرة مع أعمال الخشب المعماري والإضاءة المخفية.',
    videoUrl: 'demo-video://villa-transformation',
    posterUrl: GENERATED_IMAGES.projectAfter,
    featured: true,
    enabled: true,
    sortOrder: 1,
    altText: 'Luxury Villa Transformation interior architecture motion study',
    motionPreset: 'pan-right',
  },
  {
    id: 'vid-02-penthouse-interior',
    title: 'Modern Penthouse Interior',
    titleAr: 'تصميم بنتهاوس عصري',
    category: 'Apartments',
    description: 'Demonstration portfolio study of a double-height Downtown Dubai penthouse featuring panoramic glass facades, herringbone oak flooring, and S-fold sheer curtains. [Editable Demo Video]',
    descriptionAr: 'تصميم داخلي لبنتهاوس حديث بإطلالة بانورامية وأرضيات باركيه وستائر ويف.',
    videoUrl: 'demo-video://penthouse-interior',
    posterUrl: GENERATED_IMAGES.penthouseLiving,
    featured: true,
    enabled: true,
    sortOrder: 2,
    altText: 'Modern Penthouse Interior panoramic living room motion study',
    motionPreset: 'zoom-in',
  },
  {
    id: 'vid-03-contemporary-living',
    title: 'Contemporary Living Room',
    titleAr: 'غرفة معيشة معاصرة',
    category: 'Living Rooms',
    description: 'Demonstration portfolio sequence highlighting organic curved bouclé seating, warm brass accents, and soft desert daylight filtering through linen sheers. [Editable Demo Video]',
    descriptionAr: 'غرفة معيشة معاصرة تتميز بكنب بوكليه منحني وإضاءة طبيعية دافئة.',
    videoUrl: 'demo-video://contemporary-living',
    posterUrl: GENERATED_IMAGES.furnitureSofa,
    featured: true,
    enabled: true,
    sortOrder: 3,
    altText: 'Contemporary Living Room bespoke furniture and lighting study',
    motionPreset: 'pan-left',
  },
  {
    id: 'vid-04-luxury-bedroom',
    title: 'Luxury Bedroom Design',
    titleAr: 'تصميم غرفة نوم فاخرة',
    category: 'Bedrooms',
    description: 'Demonstration portfolio study of a serene Emirates Hills master suite with upholstered wall panelling, travertine nightstands, and 100% thermal blackout drapery. [Editable Demo Video]',
    descriptionAr: 'جناح نوم رئيسي مع تكسيات جدارية منجدة وستائر بلاك أوت عازلة للضوء والحرارة.',
    videoUrl: 'demo-video://luxury-bedroom',
    posterUrl: GENERATED_IMAGES.masterBedroom,
    featured: true,
    enabled: true,
    sortOrder: 4,
    altText: 'Luxury Bedroom Design with custom wall panelling and blackout curtains',
    motionPreset: 'zoom-out',
  },
  {
    id: 'vid-05-premium-kitchen',
    title: 'Premium Kitchen Interior',
    titleAr: 'تصميم مطبخ فاخر',
    category: 'Kitchens',
    description: 'Demonstration portfolio visualization featuring a monolithic raw travertine stone island, fluted walnut joinery, and tailored Roman window blinds. [Editable Demo Video]',
    descriptionAr: 'تصميم مطبخ مفتوح مع جزيرة من حجر الترافرتين وخزائن جوز مضلعة وستائر رومانية.',
    videoUrl: 'demo-video://premium-kitchen',
    posterUrl: GENERATED_IMAGES.architecturalKitchen,
    featured: false,
    enabled: true,
    sortOrder: 5,
    altText: 'Premium Kitchen Interior with travertine island and custom millwork',
    motionPreset: 'diagonal-drift',
  },
  {
    id: 'vid-06-bespoke-curtain',
    title: 'Bespoke Curtain Installation',
    titleAr: 'تركيب ستائر مفصلة',
    category: 'Curtains',
    description: 'Demonstration portfolio close-up of floor-to-ceiling Belgian linen wave sheers and tailored heavy drapery dressed by master installers. [Editable Demo Video]',
    descriptionAr: 'تفصيل وتركيب ستائر ويف من الكتان البلجيكي بارتفاع كامل.',
    videoUrl: 'demo-video://bespoke-curtain',
    posterUrl: GENERATED_IMAGES.curtainsWave,
    featured: true,
    enabled: true,
    sortOrder: 6,
    altText: 'Bespoke Curtain Installation wave sheer and blackout drapery',
    motionPreset: 'pan-right',
  },
  {
    id: 'vid-07-motorized-curtain',
    title: 'Motorized Curtain Project',
    titleAr: 'مشروع ستائر كهربائية ذكية',
    category: 'Curtains',
    description: 'Demonstration portfolio sequence illustrating whisper-quiet motorized track operation recessed into architectural ceiling gypsum pockets. [Editable Demo Video]',
    descriptionAr: 'نظام ستائر كهربائية صامتة مدمجة في تجاويف الأسقف الجبسية.',
    videoUrl: 'demo-video://motorized-curtain',
    posterUrl: GENERATED_IMAGES.curtainTrackDetail,
    featured: true,
    enabled: true,
    sortOrder: 7,
    altText: 'Motorized Curtain Project smart home track system',
    motionPreset: 'zoom-in',
  },
  {
    id: 'vid-08-designer-wallpaper',
    title: 'Designer Wallpaper Installation',
    titleAr: 'تركيب ورق جدران فاخر',
    category: 'Wallpaper',
    description: 'Demonstration portfolio study showcasing hand-embossed raw silk wallcovering with champagne gold botanical relief under directional window light. [Editable Demo Video]',
    descriptionAr: 'تركيب ورق جدران من الحرير الطبيعي بنقوش ذهبية بارزة.',
    videoUrl: 'demo-video://designer-wallpaper',
    posterUrl: GENERATED_IMAGES.wallpaperSilk,
    featured: true,
    enabled: true,
    sortOrder: 8,
    altText: 'Designer Wallpaper Installation raw silk and gold relief wallcovering',
    motionPreset: 'pan-left',
  },
  {
    id: 'vid-09-modern-office',
    title: 'Modern Office Interior',
    titleAr: 'تصميم مكتب تنفيذي حديث',
    category: 'Offices',
    description: 'Demonstration portfolio study of a DIFC executive workspace outfitted with motorized walnut timber Venetian blinds, acoustic panels, and bespoke dark oak desk. [Editable Demo Video]',
    descriptionAr: 'تصميم مكتب تنفيذي في مركز دبي المالي مع ستائر خشبية كهربائية وتكسيات عازلة للصوت.',
    videoUrl: 'demo-video://modern-office',
    posterUrl: GENERATED_IMAGES.executiveOffice,
    featured: true,
    enabled: true,
    sortOrder: 9,
    altText: 'Modern Office Interior with architectural Venetian blinds',
    motionPreset: 'zoom-out',
  },
  {
    id: 'vid-10-luxury-dining',
    title: 'Abu Dhabi Majlis & Formal Salon',
    titleAr: 'تصميم مجلس وصالة استقبال فاخرة',
    category: 'Living Rooms',
    description: 'Demonstration portfolio view of a formal Saadiyat Island Majlis salon framed by hand-embossed raw silk wallcoverings, brass inlays, and hand-tufted wool-silk carpets. [Editable Demo Video]',
    descriptionAr: 'مجلس رسمي فاخر في جزيرة السعديات محاط بورق جدران حريري وسجاد مفصل يدوياً.',
    videoUrl: 'demo-video://luxury-dining',
    posterUrl: GENERATED_IMAGES.abuDhabiMajlis,
    featured: false,
    enabled: true,
    sortOrder: 10,
    altText: 'Abu Dhabi Majlis and Formal Salon architectural interior showcase',
    motionPreset: 'diagonal-drift',
  },
];

