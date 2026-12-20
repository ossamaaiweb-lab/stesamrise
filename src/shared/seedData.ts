import {
  Category,
  CompanySettingsRecord,
  HomepageSectionConfig,
  MediaAssetRecord,
  PartnerBrand,
  Product,
  SeoSettingsRecord,
  WebsiteContentRecord,
} from './catalogTypes';

export const HERO_IMAGE = '/src/assets/images/hero_industrial_supplies_1796311422317.jpg';
export const ABOUT_WAREHOUSE_IMAGE = '/src/assets/images/about_industrial_warehouse_1796311423394.jpg';
export const DEFAULT_LOGO_URL = '/assets/ste-sam-rise-logo.jpg';

const IMG_PENDANT_LAMP = '/src/assets/images/product_modern_pendant_lamp_1796317949110.jpg';
const IMG_WALL_LAMP = '/src/assets/images/product_modern_wall_lamp_1796317949237.jpg';
const IMG_TABLE_LAMP = '/src/assets/images/product_modern_table_lamp_1796317949932.jpg';
const IMG_CABLES_BREAKERS = '/src/assets/images/cat_electrical_cables_breakers_1796311422801.jpg';
const IMG_SWITCHES_LED = '/src/assets/images/cat_switches_led_lighting_1796311422917.jpg';
const IMG_BOLTS_SCREWS = '/src/assets/images/cat_bolts_screws_nuts_1796311422521.jpg';
const IMG_ANCHORS_HW = '/src/assets/images/cat_anchors_hardware_1796311422656.jpg';

export const SEED_CATEGORIES: Category[] = [
  {
    id: 'suspensions-modernes',
    slug: 'suspensions-modernes',
    name: { fr: 'Suspensions Modernes', ar: 'مصابيح معلقة عصرية' },
    description: {
      fr: 'Suspensions LED architecturales en aluminium noir mat et laiton brossé pour salons, îlots et bureaux.',
      ar: 'ثريات ومصابيح LED معلقة بتصميم معماري حديث من الألمنيوم الأسود والنحاس المصقول.',
    },
    image: IMG_PENDANT_LAMP,
    imageFocus: 'object-center',
    icon: 'lamp-ceiling',
    schematic: 'pendant',
    displayOrder: 1,
    published: true,
    subcategories: [
      { fr: 'Suspensions cylindriques', ar: 'مصابيح أسطوانية معلقة' },
      { fr: 'Luminaires îlot & comptoir', ar: 'إنارة الطاولات والفضاءات' },
    ],
  },
  {
    id: 'appliques-murales',
    slug: 'appliques-murales',
    name: { fr: 'Appliques Murales LED', ar: 'مصابيح جدارية حديثة' },
    description: {
      fr: 'Appliques murales design à éclairage indirect et profilés linéaires pour couloirs, façades et séjours.',
      ar: 'مصابيح جدارية أنيقة بإضاءة مزدوجة وخطوط عصرية للممرات والغرف والواجهات.',
    },
    image: IMG_WALL_LAMP,
    imageFocus: 'object-center',
    icon: 'sun',
    schematic: 'wallLamp',
    displayOrder: 2,
    published: true,
    subcategories: [
      { fr: 'Appliques double faisceau', ar: 'مصابيح جدارية ثنائية الإضاءة' },
      { fr: 'Appliques linéaires', ar: 'إنارة جدارية خطية' },
    ],
  },
  {
    id: 'lampes-bureau-table',
    slug: 'lampes-bureau-table',
    name: { fr: 'Lampes de Bureau & Table', ar: 'مصابيح المكتب والطاولة' },
    description: {
      fr: 'Lampes LED articulées et lampes de table minimalistes alliant confort visuel et finitions métalliques.',
      ar: 'مصابيح مكتب قابلة للتعديل ومصابيح طاولة عصرية بإضاءة مريحة وتشطيب معدني راقٍ.',
    },
    image: IMG_TABLE_LAMP,
    imageFocus: 'object-center',
    icon: 'lamp-desk',
    schematic: 'deskLamp',
    displayOrder: 3,
    published: true,
    subcategories: [
      { fr: 'Lampes de bureau articulées', ar: 'مصابيح مكتب مفصلية' },
      { fr: 'Lampes de chevet & salon', ar: 'مصابيح طاولات وصالونات' },
    ],
  },
  {
    id: 'materiel-electrique',
    slug: 'materiel-electrique',
    name: { fr: 'Matériel Électrique', ar: 'المعدات الكهربائية' },
    description: {
      fr: 'Coffrets de distribution, boîtes de dérivation, conduits et accessoires pour installations domestiques.',
      ar: 'لوحات التوزيع، علب التوصيل، الأنابيب الواقية وملحقات التركيبات الكهربائية المنزلية.',
    },
    image: IMG_CABLES_BREAKERS,
    imageFocus: 'object-center',
    icon: 'cpu',
    schematic: 'enclosure',
    displayOrder: 4,
    published: true,
    subcategories: [
      { fr: 'Matériel électrique domestique', ar: 'معدات كهربائية منزلية' },
      { fr: 'Accessoires de tableau', ar: 'ملحقات اللوحات' },
    ],
  },
  {
    id: 'cables-fils',
    slug: 'cables-fils',
    name: { fr: 'Câbles & Fils Électriques', ar: 'الكابلات والأسلاك الكهربائية' },
    description: {
      fr: 'Fils rigides, câbles souples multibrins et câbles armés en cuivre pour distribution basse tension.',
      ar: 'أسلاك نحاسية صلبة، كابلات مرنة متعددة النواة وكابلات مدرعة لتوزيع الطاقة.',
    },
    image: IMG_CABLES_BREAKERS,
    imageFocus: 'object-left',
    icon: 'cable',
    schematic: 'cable',
    displayOrder: 5,
    published: true,
    subcategories: [
      { fr: 'Fils domestiques', ar: 'أسلاك التمديد المنزلي' },
      { fr: 'Câbles industriels', ar: 'كابلات التغذية الصناعية' },
    ],
  },
  {
    id: 'interrupteurs-prises',
    slug: 'interrupteurs-prises',
    name: { fr: 'Interrupteurs & Prises', ar: 'المفاتيح والمقابس الكهربائية' },
    description: {
      fr: 'Appareillage mural encastré ou saillie, interrupteurs va-et-vient et prises de courant avec terre.',
      ar: 'مفاتيح إضاءة جدارية غاطسة أو بارزة، ومقابس كهربائية مؤرضة بتصميم عصري.',
    },
    image: IMG_SWITCHES_LED,
    imageFocus: 'object-top',
    icon: 'toggle-right',
    schematic: 'switch',
    displayOrder: 6,
    published: true,
    subcategories: [
      { fr: 'Interrupteurs muraux', ar: 'مفاتيح الإضاءة' },
      { fr: 'Prises électriques', ar: 'المقابس الكهربائية' },
    ],
  },
  {
    id: 'disjoncteurs-protection',
    slug: 'disjoncteurs-protection',
    name: { fr: 'Disjoncteurs & Protection', ar: 'القواطع وأجهزة الحماية' },
    description: {
      fr: 'Disjoncteurs modulaires, interrupteurs différentiels et parafoudres pour sécuriser vos circuits.',
      ar: 'قواطع دارة معيارية، قواطع تفاضلية وأجهزة حماية من زيادة التيار والالتماس.',
    },
    image: IMG_CABLES_BREAKERS,
    imageFocus: 'object-right',
    icon: 'shield-alert',
    schematic: 'breaker',
    displayOrder: 7,
    published: true,
    subcategories: [
      { fr: 'Disjoncteurs modulaires', ar: 'القواطع المعيارية' },
      { fr: 'Protections différentielles', ar: 'الحماية التفاضلية' },
    ],
  },
  {
    id: 'eclairage-led',
    slug: 'eclairage-led',
    name: { fr: 'Éclairage LED', ar: 'إضاءة LED' },
    description: {
      fr: 'Dalles LED encastrables, spots architecturaux et projecteurs étanches pour bureaux, commerces et habitats.',
      ar: 'ألواح إضاءة LED غاطسة، مصابيح موجهة وكشافات مقاومة للماء للمنازل والمحلات.',
    },
    image: IMG_SWITCHES_LED,
    imageFocus: 'object-bottom',
    icon: 'lightbulb',
    schematic: 'led',
    displayOrder: 8,
    published: true,
    subcategories: [
      { fr: 'Éclairage intérieur', ar: 'الإضاءة الداخلية' },
      { fr: 'Projecteurs extérieurs', ar: 'الكشافات الخارجية' },
    ],
  },
  {
    id: 'boulonnerie',
    slug: 'boulonnerie',
    name: { fr: 'Boulonnerie', ar: 'البراغي الصناعية (Boulonnerie)' },
    description: {
      fr: 'Boulons hexagonaux, tiges filetées et assemblages haute résistance DIN / ISO pour charpente et chantiers.',
      ar: 'براغي سداسية الرأس وقضبان مسننة عالية المقاومة للإنشاءات المعدنية والورش.',
    },
    image: IMG_BOLTS_SCREWS,
    imageFocus: 'object-center',
    icon: 'wrench',
    schematic: 'bolt',
    displayOrder: 9,
    published: true,
    subcategories: [
      { fr: 'Boulons tête hexagonale', ar: 'براغي برأس سداسي' },
      { fr: 'Tiges filetées', ar: 'قضبان مسننة' },
    ],
  },
  {
    id: 'visserie',
    slug: 'visserie',
    name: { fr: 'Visserie', ar: 'مسامير التثبيت (Visserie)' },
    description: {
      fr: 'Vis à bois, vis à tôle, vis autoforeuses et vis métaux en acier zingué ou inox.',
      ar: 'مسامير الخشب والحديد والمسامير ذاتية الحفر من الفولاذ المجلفن أو الإينوكس.',
    },
    image: IMG_BOLTS_SCREWS,
    imageFocus: 'object-left',
    icon: 'hammer',
    schematic: 'screw',
    displayOrder: 10,
    published: true,
    subcategories: [
      { fr: 'Vis autoforeuses', ar: 'مسامير ذاتية التثقيب' },
      { fr: 'Vis métaux & bois', ar: 'مسامير المعادن والخشب' },
    ],
  },
  {
    id: 'ecrous',
    slug: 'ecrous',
    name: { fr: 'Écrous', ar: 'الصواميل (Écrous)' },
    description: {
      fr: 'Écrous hexagonaux standards, écrous freins Nylstop et écrous à collerette pour assemblages mécaniques.',
      ar: 'صواميل سداسية قياسية وصواميل مانعة للارتخاء لمختلف التركيبات الميكانيكية.',
    },
    image: IMG_BOLTS_SCREWS,
    imageFocus: 'object-right',
    icon: 'hexagon',
    schematic: 'nut',
    displayOrder: 11,
    published: true,
    subcategories: [
      { fr: 'Écrous hexagonaux', ar: 'صواميل سداسية' },
      { fr: 'Écrous auto-freinés', ar: 'صواميل مانعة للانفكاك' },
    ],
  },
  {
    id: 'rondelles',
    slug: 'rondelles',
    name: { fr: 'Rondelles', ar: 'الحلقات المعدنية (Rondelles)' },
    description: {
      fr: 'Rondelles plates, rondelles Grower et rondelles larges de répartition de charge.',
      ar: 'حلقات مسطحة وحلقات زنبركية لتوزيع الضغط وحماية نقاط التثبيت.',
    },
    image: IMG_BOLTS_SCREWS,
    imageFocus: 'object-bottom',
    icon: 'circle-dot',
    schematic: 'washer',
    displayOrder: 12,
    published: true,
    subcategories: [
      { fr: 'Rondelles plates', ar: 'حلقات مسطحة' },
      { fr: 'Rondelles Grower', ar: 'حلقات قفل زنبركية' },
    ],
  },
  {
    id: 'fixations-industrielles',
    slug: 'fixations-industrielles',
    name: { fr: 'Fixations industrielles', ar: 'أنظمة التثبيت الصناعي' },
    description: {
      fr: 'Goujons d’ancrage béton, chevilles lourdes métalliques et systèmes de scellement chimique.',
      ar: 'خوابير تثبيت ثقيلة للخرسانة ومثبتات معدنية للمشاريع الصناعية.',
    },
    image: IMG_ANCHORS_HW,
    imageFocus: 'object-center',
    icon: 'anchor',
    schematic: 'anchor',
    displayOrder: 13,
    published: true,
    subcategories: [
      { fr: 'Goujons d’ancrage', ar: 'مسامير تثبيت للخرسانة' },
      { fr: 'Chevilles métalliques', ar: 'خوابير معدنية ثقيلة' },
    ],
  },
  {
    id: 'quincaillerie',
    slug: 'quincaillerie',
    name: { fr: 'Quincaillerie', ar: 'الخردوات والمستلزمات (Quincaillerie)' },
    description: {
      fr: 'Équerres d’assemblage, colliers de serrage, rails de montage et accessoires de quincaillerie technique.',
      ar: 'زوايا تجميع، مشابك تثبيت، قضبان تركيب وملحقات الخردوات المهنية.',
    },
    image: IMG_ANCHORS_HW,
    imageFocus: 'object-left',
    icon: 'settings',
    schematic: 'bracket',
    displayOrder: 14,
    published: true,
    subcategories: [
      { fr: 'Équerres & platines', ar: 'زوايا وصفائح التثبيت' },
      { fr: 'Colliers & supports', ar: 'مشابك وحوامل' },
    ],
  },
  {
    "id": "plafonniers-led",
    "slug": "plafonniers-led",
    "name": {
      "fr": "Plafonniers LED & Cristal",
      "ar": "مصابيح سقفية LED وكريستال"
    },
    "description": {
      "fr": "Plafonniers LED encastrés ou apparents en cristal et acrylique avec télécommande et variation d’éclairage.",
      "ar": "مصابيح سقفية عصرية من الكريستال والأكريليك بتقنية LED مع جهاز تحكم عن بعد وتغيير ألوان الإضاءة."
    },
    "image": "/assets/products/img_109.jpg",
    "imageFocus": "object-center",
    "icon": "sun",
    "schematic": "led",
    "displayOrder": 15,
    "published": true,
    "subcategories": [
      {
        "fr": "Plafonniers cristal LED",
        "ar": "مصابيح سقفية كريستال LED"
      },
      {
        "fr": "Plafonniers avec télécommande",
        "ar": "مصابيح سقفية بجهاز تحكم عن بعد"
      }
    ]
  },
];

export const SEED_BRANDS: PartnerBrand[] = [
  {
    id: 'brand-1',
    code: 'PARTNER-01',
    name: {
      fr: 'Marque Partenaire Fixations A (À confirmer)',
      ar: 'شريك مستلزمات التثبيت أ (قيد التأكيد)',
    },
    sector: 'fasteners',
    description: {
      fr: 'Emplacement réservé pour votre fabricant partenaire de boulonnerie et visserie industrielle.',
      ar: 'مساحة مخصصة لإدراج شعار ووصف المورد الشريك للبراغي ومستلزمات التثبيت.',
    },
    logoUrl: '',
    statusLabel: { fr: 'Emplacement logo modifiable', ar: 'شعار قابل للتعديل' },
    displayOrder: 1,
    published: true,
  },
  {
    id: 'brand-2',
    code: 'PARTNER-02',
    name: {
      fr: 'Marque Partenaire Ancrages B (À confirmer)',
      ar: 'شريك أنظمة التثبيت ب (قيد التأكيد)',
    },
    sector: 'fasteners',
    description: {
      fr: 'Emplacement réservé pour votre fournisseur de chevilles lourdes, ancrages béton et quincaillerie.',
      ar: 'مساحة مخصصة لمورد خوابير الخرسانة وأنظمة التثبيت الثقيل والخردوات.',
    },
    logoUrl: '',
    statusLabel: { fr: 'Emplacement logo modifiable', ar: 'شعار قابل للتعديل' },
    displayOrder: 2,
    published: true,
  },
  {
    id: 'brand-3',
    code: 'PARTNER-03',
    name: {
      fr: 'Marque Partenaire Électricité C (À confirmer)',
      ar: 'شريك المعدات الكهربائية ج (قيد التأكيد)',
    },
    sector: 'electrical',
    description: {
      fr: 'Emplacement réservé pour votre partenaire en disjoncteurs, coffrets et appareillage électrique.',
      ar: 'مساحة مخصصة للشريك المعتمد في القواطع الكهربائية ولوحات التوزيع والمفاتيح.',
    },
    logoUrl: '',
    statusLabel: { fr: 'Emplacement logo modifiable', ar: 'شعار قابل للتعديل' },
    displayOrder: 3,
    published: true,
  },
  {
    id: 'brand-4',
    code: 'PARTNER-04',
    name: {
      fr: 'Marque Partenaire Câblage D (À confirmer)',
      ar: 'شريك الكابلات والأسلاك د (قيد التأكيد)',
    },
    sector: 'electrical',
    description: {
      fr: 'Emplacement réservé pour votre fournisseur de fils et câbles électriques basse tension.',
      ar: 'مساحة مخصصة لمورد الأسلاك والكابلات الكهربائية المنزلية والصناعية.',
    },
    logoUrl: '',
    statusLabel: { fr: 'Emplacement logo modifiable', ar: 'شعار قابل للتعديل' },
    displayOrder: 4,
    published: true,
  },
  {
    id: 'brand-5',
    code: 'PARTNER-05',
    name: {
      fr: 'Marque Partenaire Éclairage E (À confirmer)',
      ar: 'شريك إضاءة LED هـ (قيد التأكيد)',
    },
    sector: 'lighting',
    description: {
      fr: 'Emplacement réservé pour votre fabricant partenaire en éclairage LED résidentiel et tertiaire.',
      ar: 'مساحة مخصصة للشريك المعتمد في حلول الإضاءة LED المنزلية والتجارية.',
    },
    logoUrl: '',
    statusLabel: { fr: 'Emplacement logo modifiable', ar: 'شعار قابل للتعديل' },
    displayOrder: 5,
    published: true,
  },
  {
    id: 'brand-6',
    code: 'PARTNER-06',
    name: {
      fr: 'Marque Partenaire Outillage F (À confirmer)',
      ar: 'شريك العدد والملحقات و (قيد التأكيد)',
    },
    sector: 'fasteners',
    description: {
      fr: 'Emplacement réservé pour un partenaire complémentaire en outillage et accessoires de pose.',
      ar: 'مساحة مخصصة لشريك إضافي في عدد التركيب وملحقات الورش.',
    },
    logoUrl: '',
    statusLabel: { fr: 'Emplacement logo modifiable', ar: 'شعار قابل للتعديل' },
    displayOrder: 6,
    published: true,
  },
  {
    "id": "brand-best-mark",
    "code": "BEST-MARK",
    "name": {
      "fr": "Best Mark",
      "ar": "بيست مارك (Best Mark)"
    },
    "sector": "lighting",
    "description": {
      "fr": "Fabricant de solutions d'éclairage LED architectural, appliques modernes, transformateurs et quincaillerie technique.",
      "ar": "علامة متخصصة في حلول الإضاءة المعمارية LED، المصابيح العصرية، المحولات والسلالم المهنية."
    },
    "logoUrl": "",
    "statusLabel": {
      "fr": "Partenaire Officiel",
      "ar": "شريك رسمي"
    },
    "displayOrder": 7,
    "published": true
  },
  {
    "id": "brand-sanilum",
    "code": "SANILUM",
    "name": {
      "fr": "SANILUM",
      "ar": "سانيلوم (SANILUM)"
    },
    "sector": "lighting",
    "description": {
      "fr": "Éclairage extérieur et bornes de jardin robustes en finition moderne.",
      "ar": "إنارة خارجية وأعمدة إضاءة للحدائق بتصميم عصري ومتانة عالية."
    },
    "logoUrl": "",
    "statusLabel": {
      "fr": "Partenaire Officiel",
      "ar": "شريك رسمي"
    },
    "displayOrder": 8,
    "published": true
  },
  {
    "id": "brand-best-mark",
    "code": "BEST-MARK",
    "name": {
      "fr": "Best Mark",
      "ar": "بيست مارك (Best Mark)"
    },
    "sector": "lighting",
    "description": {
      "fr": "Fabricant de solutions d'éclairage LED architectural, appliques modernes, transformateurs et quincaillerie technique.",
      "ar": "علامة متخصصة في حلول الإضاءة المعمارية LED، المصابيح العصرية، المحولات والسلالم المهنية."
    },
    "logoUrl": "",
    "statusLabel": {
      "fr": "Partenaire Officiel",
      "ar": "شريك رسمي"
    },
    "displayOrder": 7,
    "published": true
  },
  {
    "id": "brand-sanilum",
    "code": "SANILUM",
    "name": {
      "fr": "SANILUM",
      "ar": "سانيلوم (SANILUM)"
    },
    "sector": "lighting",
    "description": {
      "fr": "Éclairage extérieur et bornes de jardin robustes en finition moderne.",
      "ar": "إنارة خارجية وأعمدة إضاءة للحدائق بتصميم عصري ومتانة عالية."
    },
    "logoUrl": "",
    "statusLabel": {
      "fr": "Partenaire Officiel",
      "ar": "شريك رسمي"
    },
    "displayOrder": 8,
    "published": true
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'suspension-led-noire-laiton-moderne',
    reference: 'DEMO-LM-101',
    categoryId: 'suspensions-modernes',
    brandId: 'brand-5',
    featured: true,
    published: true,
    isDemo: true,
    application: 'residential',
    name: {
      fr: 'Suspension LED Cylindrique Noir Mat & Laiton',
      ar: 'مصباح معلق LED أسطواني أسود ونحاس عصري',
    },
    shortDescription: {
      fr: 'Luminaire suspendu contemporain à diffuseur opale doux pour cuisine, salle à manger ou comptoir.',
      ar: 'مصباح سقف معلق بتصميم معماري حديث وإضاءة دافئة للصالونات والمطابخ العصرية.',
    },
    detailedDescription: {
      fr: 'Suspension LED moderne réalisée en aluminium anodisé noir mat avec bague décorative en laiton brossé. Idéale pour créer un éclairage ciblé et chaleureux au-dessus d’un îlot, d’une table ou d’un espace d’accueil.',
      ar: 'مصباح معلق حديث من الألمنيوم الأسود المطفي مع لمسة نحاسية مصقولة، يوفر إضاءة متجانسة ومريحة فوق طاولات الطعام ومكاتب الاستقبال.',
    },
    image: IMG_PENDANT_LAMP,
    galleryImages: [IMG_PENDANT_LAMP],
    imageFocus: 'object-center',
    schematic: 'pendant',
    priceMad: 340,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 45,
    availabilityStatus: 'in_stock',
    variants: ['12W — 3000K Blanc chaud', '12W — 4000K Blanc neutre', '18W — Dimmable'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Matériau', ar: 'المادة' }, value: { fr: 'Aluminium noir mat & laiton brossé', ar: 'ألمنيوم أسود ونحاس مصقول' } },
      { label: { fr: 'Température couleur', ar: 'درجة الإضاءة' }, value: { fr: '3000K / 4000K', ar: '3000K أبيض دافئ / 4000K محايد' } },
      { label: { fr: 'Câble réglable', ar: 'طول السلك' }, value: { fr: 'Jusqu’à 1,5 m', ar: 'قابل للتعديل حتى 1.5 متر' } },
    ],
    relatedIds: ['prod-2', 'prod-3', 'prod-5'],
  },
  {
    id: 'prod-2',
    slug: 'applique-murale-led-cylindrique-moderne',
    reference: 'DEMO-LM-102',
    categoryId: 'appliques-murales',
    brandId: 'brand-5',
    featured: true,
    published: true,
    isDemo: true,
    application: 'both',
    name: {
      fr: 'Applique Murale LED Double Faisceau Titane',
      ar: 'مصباح جداري LED ثنائي الإضاءة من التيتانيوم المصقول',
    },
    shortDescription: {
      fr: 'Applique architecturale haut et bas en aluminium brossé pour couloirs, séjours et entrées.',
      ar: 'مصباح جداري معماري يوزع الضوء للأعلى والأسفل بشكل متناغم للممرات والغرف.',
    },
    detailedDescription: {
      fr: 'Applique murale moderne à double diffusion verticale créant un halo lumineux élégant sur le mur. Convient aux intérieurs résidentiels, hôtels et espaces professionnels.',
      ar: 'مصباح جداري حديث بإضاءة غير مباشرة نحو الأعلى والأسفل يضفي لمسة جمالية هادئة على الجدران الداخلية.',
    },
    image: IMG_WALL_LAMP,
    galleryImages: [IMG_WALL_LAMP],
    imageFocus: 'object-left',
    schematic: 'wallLamp',
    priceMad: 220,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 32,
    availabilityStatus: 'in_stock',
    variants: ['10W — 3000K Titane brossé', '10W — 3000K Noir mat', '10W — 4000K Blanc mat'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Diffusion', ar: 'توزيع الإضاءة' }, value: { fr: 'Bi-directionnelle haut & bas', ar: 'ثنائي الاتجاه أعلى وأسفل' } },
      { label: { fr: 'Finition', ar: 'التشطيب' }, value: { fr: 'Aluminium brossé', ar: 'ألمنيوم مصقول' } },
    ],
    relatedIds: ['prod-4', 'prod-1', 'prod-15'],
  },
  {
    id: 'prod-3',
    slug: 'lampe-bureau-led-articulee-moderne',
    reference: 'DEMO-LM-103',
    categoryId: 'lampes-bureau-table',
    brandId: 'brand-5',
    featured: true,
    published: true,
    isDemo: true,
    application: 'residential',
    name: {
      fr: 'Lampe de Bureau LED Articulée Bleu Nuit & Or',
      ar: 'مصباح مكتب LED مفصلي أزرق داكن وذهبي',
    },
    shortDescription: {
      fr: 'Lampe de bureau minimaliste à bras orientable et éclairage LED anti-éblouissement.',
      ar: 'مصباح مكتب عصري بذراع قابل للتوجيه وإضاءة LED مريحة للعين دون توهج.',
    },
    detailedDescription: {
      fr: 'Lampe de travail architecturale dotée d’une tête fine orientable et d’articulations en laiton brossé sur base lestée bleu nuit. Parfaite pour bureaux de direction, études et tables de lecture.',
      ar: 'مصباح مكتب هندسي بتصميم أنيق ومفاصل نحاسية ذهبية مع قاعدة ثابتة، مثالي لمكاتب العمل والدراسة والقراءة.',
    },
    image: IMG_TABLE_LAMP,
    galleryImages: [IMG_TABLE_LAMP],
    imageFocus: 'object-center',
    schematic: 'deskLamp',
    priceMad: 280,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 28,
    availabilityStatus: 'in_stock',
    variants: ['Bleu nuit & Or brossé', 'Noir mat & Laiton', 'Gris anthracite'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Puissance LED', ar: 'القدرة' }, value: { fr: '9W LED intégrée', ar: '9 واط LED مدمج' } },
      { label: { fr: 'Réglage', ar: 'التحكم' }, value: { fr: 'Bras et tête orientables', ar: 'ذراع ورأس قابلان للتوجيه' } },
    ],
    relatedIds: ['prod-6', 'prod-1', 'prod-2'],
  },
  {
    id: 'prod-4',
    slug: 'applique-lineaire-led-blanche-moderne',
    reference: 'DEMO-LM-104',
    categoryId: 'appliques-murales',
    brandId: 'brand-5',
    featured: false,
    published: true,
    isDemo: true,
    application: 'residential',
    name: {
      fr: 'Applique Linéaire LED Minimaliste Blanche',
      ar: 'مصباح جداري خطي LED أبيض عصري',
    },
    shortDescription: {
      fr: 'Réglette murale LED épurée pour salles de bain, miroirs, têtes de lit et galeries.',
      ar: 'مصباح جداري خطي أنيق للحمامات والمرايا وغرف النوم والممرات الحديثة.',
    },
    detailedDescription: {
      fr: 'Luminaire mural linéaire à diffuseur satiné offrant une lumière continue et homogène sans points visibles. Pose verticale ou horizontale.',
      ar: 'وحدة إضاءة جدارية خطية بعاكس أبيض ناعم يمنح إنارة متصلة ومتجانسة مع إمكانية التركيب العمودي أو الأفقي.',
    },
    image: IMG_WALL_LAMP,
    galleryImages: [IMG_WALL_LAMP],
    imageFocus: 'object-right',
    schematic: 'wallLamp',
    priceMad: 195,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 20,
    availabilityStatus: 'in_stock',
    variants: ['60 cm — 12W', '90 cm — 18W', '120 cm — 24W'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Installation', ar: 'التركيب' }, value: { fr: 'Verticale ou horizontale', ar: 'عمودي أو أفقي' } },
      { label: { fr: 'Diffuseur', ar: 'الغطاء' }, value: { fr: 'Polycarbonate opale satiné', ar: 'مشتت ضوئي غير لامع' } },
    ],
    relatedIds: ['prod-2', 'prod-15', 'prod-11'],
  },
  {
    id: 'prod-5',
    slug: 'suspension-cylindrique-design-ilot-moderne',
    reference: 'DEMO-LM-105',
    categoryId: 'suspensions-modernes',
    brandId: 'brand-5',
    featured: false,
    published: true,
    isDemo: true,
    application: 'both',
    name: {
      fr: 'Suspension Design Tubulaire pour Îlot & Comptoir',
      ar: 'مصباح معلق أنبوبي حديث للكونتوار وطاولات العمل',
    },
    shortDescription: {
      fr: 'Suspension architecturale compacte en série pour cuisines ouvertes, cafés et bureaux.',
      ar: 'مصباح معلق أسطواني مدمج مثالي للتركيب المتسلسل في المطابخ والمقاهي والمكاتب.',
    },
    detailedDescription: {
      fr: 'Conçue pour être installée seule ou en alignement de 2 à 4 points lumineux, cette suspension moderne diffuse une lumière chaude précise tout en soulignant la décoration intérieure.',
      ar: 'مصمم للتركيب الفردي أو على شكل مجموعة متناسقة فوق طاولات الضيافة والمطابخ المفتوحة.',
    },
    image: IMG_PENDANT_LAMP,
    galleryImages: [IMG_PENDANT_LAMP],
    imageFocus: 'object-center',
    schematic: 'pendant',
    priceMad: 310,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 18,
    availabilityStatus: 'in_stock',
    variants: ['Noir & Laiton — 3000K', 'Noir intégral — 4000K', 'Lot de 3 suspensions'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Usage', ar: 'الاستخدام' }, value: { fr: 'Résidentiel, cafés et showrooms', ar: 'سكني، مقاهي وصالات عرض' } },
      { label: { fr: 'Alimentation', ar: 'التغذية' }, value: { fr: '220–240V AC', ar: '220–240 فولت' } },
    ],
    relatedIds: ['prod-1', 'prod-3', 'prod-15'],
  },
  {
    id: 'prod-6',
    slug: 'lampe-table-architecturale-acier-moderne',
    reference: 'DEMO-LM-106',
    categoryId: 'lampes-bureau-table',
    brandId: 'brand-5',
    featured: false,
    published: true,
    isDemo: true,
    application: 'residential',
    name: {
      fr: 'Lampe de Table Architecturale Finition Acier & Laiton',
      ar: 'مصباح طاولة معماري حديث بفولاذ مطفي ولمسة نحاسية',
    },
    shortDescription: {
      fr: 'Lampe d’appoint moderne à intensité réglable pour salon, chambre ou bureau.',
      ar: 'مصباح طاولة عصري بإضاءة دافئة قابلة للتعتيم لغرف المعيشة والنوم.',
    },
    detailedDescription: {
      fr: 'Lampe de table au design géométrique épuré offrant une lumière douce d’ambiance et une finition durable en métal laqué.',
      ar: 'مصباح طاولة بتصميم هندسي بسيط يمنح إضاءة هادئة ومريحة مع هيكل معدني متين.',
    },
    image: IMG_TABLE_LAMP,
    galleryImages: [IMG_TABLE_LAMP],
    imageFocus: 'object-center',
    schematic: 'deskLamp',
    priceMad: 245,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 24,
    availabilityStatus: 'in_stock',
    variants: ['Bleu nuit mat', 'Blanc cassé mat', 'Noir graphite'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Interrupteur', ar: 'التشغيل' }, value: { fr: 'Tactile sur socle', ar: 'زر لمس على القاعدة' } },
      { label: { fr: 'Flux lumineux', ar: 'التدفق الضوئي' }, value: { fr: '650 lm (3000K)', ar: '650 لومن (3000K)' } },
    ],
    relatedIds: ['prod-3', 'prod-4', 'prod-11'],
  },
  {
    id: 'prod-7',
    slug: 'coffret-distribution-domestique-demo',
    reference: 'DEMO-ME-401',
    categoryId: 'materiel-electrique',
    brandId: 'brand-3',
    featured: false,
    published: true,
    isDemo: true,
    application: 'residential',
    name: {
      fr: 'Coffret de Distribution Modulaire (Exemple)',
      ar: 'لوحة توزيع كهربائية معيارية (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — tableau électrique encastré ou apparent pour habitat.',
      ar: 'منتج تجريبي — لوحة توزيع منزلية لحماية وتنظيم القواطع.',
    },
    detailedDescription: {
      fr: 'Exemple de produit pour votre offre de matériel électrique domestique : tableaux électriques, rails DIN et borniers de raccordement.',
      ar: 'نموذج عرض لفئة المعدات الكهربائية المنزلية: لوحات التوزيع وقضبان التثبيت وملحقات التوصيل.',
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: 'object-center',
    schematic: 'enclosure',
    priceMad: 185,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 30,
    availabilityStatus: 'in_stock',
    variants: ['12 Modules (Exemple)', '24 Modules (Exemple)', '36 Modules (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Montage', ar: 'طريقة التركيب' }, value: { fr: 'Saillie ou encastré', ar: 'بارز أو غاطس في الجدار' } },
      { label: { fr: 'Application', ar: 'الاستخدام' }, value: { fr: 'Habitat et locaux tertiaires', ar: 'المنازل والمكاتب' } },
    ],
    relatedIds: ['prod-13', 'prod-14', 'prod-8'],
  },
  {
    id: 'prod-8',
    slug: 'boite-derivation-etanche-demo',
    reference: 'DEMO-ME-402',
    categoryId: 'materiel-electrique',
    brandId: 'brand-3',
    featured: false,
    published: true,
    isDemo: true,
    application: 'both',
    name: {
      fr: 'Boîte de Dérivation & Accessoires de Câblage (Exemple)',
      ar: 'علبة تفريع كهربائية وملحقات التمديد (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — jonction sécurisée de circuits électriques.',
      ar: 'منتج تجريبي — علب توصيل محكمة الإغلاق للدارات الكهربائية.',
    },
    detailedDescription: {
      fr: 'Article témoin illustrant les boîtes de dérivation, presse-étoupes et accessoires d’installation électrique résidentielle et industrielle.',
      ar: 'بطاقة نموذجية لعلب التفريع ومثبتات الكابلات ومستلزمات التمديد الكهربائي.',
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: 'object-center',
    schematic: 'enclosure',
    priceMad: 22,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 180,
    availabilityStatus: 'in_stock',
    variants: ['80 × 80 mm (Exemple)', '100 × 100 mm (Exemple)', '150 × 110 mm (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Usage', ar: 'الاستخدام' }, value: { fr: 'Dérivation et protection de jonctions', ar: 'توصيل وحماية الأسلاك' } },
    ],
    relatedIds: ['prod-7', 'prod-9', 'prod-11'],
  },
  {
    id: 'prod-9',
    slug: 'cable-cuivre-souple-multiconducteur-demo',
    reference: 'DEMO-CB-501',
    categoryId: 'cables-fils',
    brandId: 'brand-4',
    featured: true,
    published: true,
    isDemo: true,
    application: 'both',
    name: {
      fr: 'Câble Électrique Cuivre Multiconducteur (Exemple)',
      ar: 'كابل كهربائي نحاسي متعدد النواة (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — alimentation électrique intérieure et industrielle.',
      ar: 'منتج تجريبي — لتغذية الدارات الكهربائية المنزلية والصناعية.',
    },
    detailedDescription: {
      fr: 'Fiche de démonstration pour vos câbles d’alimentation isolés en cuivre. Remplacez les sections et longueurs de couronnes par vos références réelles.',
      ar: 'نموذج عرض لكابلات الطاقة النحاسية المعزولة. يمكن تعديل المقاطع والأطوال حسب مخزونكم الفعلي.',
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: 'object-left',
    schematic: 'cable',
    priceMad: 420,
    discountPriceMad: null,
    priceUnit: { fr: 'couronne 50m', ar: 'لفة 50 متر' },
    stockQuantity: 60,
    availabilityStatus: 'in_stock',
    variants: ['3G 1.5 mm² (Exemple)', '3G 2.5 mm² (Exemple)', '5G 6 mm² (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Conducteur', ar: 'الموصل' }, value: { fr: 'Cuivre isolé', ar: 'نحاس معزول' } },
      { label: { fr: 'Format', ar: 'التعبئة' }, value: { fr: 'Couronne / Touret sur devis', ar: 'لفائف / بكرات حسب الطلب' } },
    ],
    relatedIds: ['prod-10', 'prod-13', 'prod-7'],
  },
  {
    id: 'prod-10',
    slug: 'fil-electrique-rigide-batiment-demo',
    reference: 'DEMO-CB-502',
    categoryId: 'cables-fils',
    brandId: 'brand-4',
    featured: false,
    published: true,
    isDemo: true,
    application: 'residential',
    name: {
      fr: 'Fil Électrique Isolé pour Gainage (Exemple)',
      ar: 'سلك كهربائي معزول للتمديد الداخلي (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — câblage sous gaine pour éclairage et prises.',
      ar: 'منتج تجريبي — لتمديدات الإنارة والمقابس داخل الجدران.',
    },
    detailedDescription: {
      fr: 'Produit exemple représentant les fils électriques unifilaires colorés (phase, neutre, terre) pour le câblage bâtiment.',
      ar: 'بطاقة توضيحية لأسلاك التمديد أحادية النواة بألوان الترميز القياسية للمباني.',
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: 'object-left',
    schematic: 'cable',
    priceMad: 260,
    discountPriceMad: null,
    priceUnit: { fr: 'couronne 100m', ar: 'لفة 100 متر' },
    stockQuantity: 85,
    availabilityStatus: 'in_stock',
    variants: ['1.5 mm² (Exemple)', '2.5 mm² (Exemple)', '4 mm² (Exemple)', '6 mm² (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Coloris', ar: 'الألوان' }, value: { fr: 'Bleu, Rouge, Vert/Jaune, Noir', ar: 'أزرق، أحمر، أخضر/أصفر، أسود' } },
    ],
    relatedIds: ['prod-9', 'prod-11', 'prod-12'],
  },
  {
    id: 'prod-11',
    slug: 'interrupteur-mural-encastre-demo',
    reference: 'DEMO-IP-601',
    categoryId: 'interrupteurs-prises',
    brandId: 'brand-3',
    featured: true,
    published: true,
    isDemo: true,
    application: 'residential',
    name: {
      fr: 'Interrupteur Mural Encastré Minimaliste (Exemple)',
      ar: 'مفتاح إضاءة جداري غاطس (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — commande d’éclairage simple ou va-et-vient.',
      ar: 'منتج تجريبي — مفتاح تحكم بالإضاءة بتصميم عصري أنيق.',
    },
    detailedDescription: {
      fr: 'Article démonstratif illustrant votre catalogue d’appareillage mural résidentiel et tertiaire : simple allumage, double allumage et va-et-vient.',
      ar: 'نموذج عرض لفئة مفاتيح الإضاءة الجدارية الأحادية والمزدوجة للمنازل والمكاتب.',
    },
    image: IMG_SWITCHES_LED,
    galleryImages: [IMG_SWITCHES_LED],
    imageFocus: 'object-top',
    schematic: 'switch',
    priceMad: 28,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 240,
    availabilityStatus: 'in_stock',
    variants: ['Simple allumage (Exemple)', 'Va-et-vient (Exemple)', 'Double allumage (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Finition', ar: 'اللون والتشطيب' }, value: { fr: 'Blanc mat / Anthracite (exemple)', ar: 'أبيض مطفي / رمادي داكن (نموذج)' } },
      { label: { fr: 'Pose', ar: 'التركيب' }, value: { fr: 'Boîte encastrée standard', ar: 'علبة غاطسة قياسية' } },
    ],
    relatedIds: ['prod-12', 'prod-15', 'prod-10'],
  },
  {
    id: 'prod-12',
    slug: 'prise-courant-terre-securisee-demo',
    reference: 'DEMO-IP-602',
    categoryId: 'interrupteurs-prises',
    brandId: 'brand-3',
    featured: false,
    published: true,
    isDemo: true,
    application: 'residential',
    name: {
      fr: 'Prise Électrique Double avec Terre (Exemple)',
      ar: 'مقبس كهربائي مزدوج مؤرض (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — alimentation sécurisée pour équipements domestiques.',
      ar: 'منتج تجريبي — توصيل آمن للأجهزة الكهربائية المنزلية والمكتبية.',
    },
    detailedDescription: {
      fr: 'Fiche exemple pour prises électriques 2P+T simples, doubles ou étanches. Personnalisable selon vos gammes partenaires.',
      ar: 'بطاقة نموذجية للمقابس الكهربائية المؤرضة المفردة والمزدوجة والمقاومة للرطوبة.',
    },
    image: IMG_SWITCHES_LED,
    galleryImages: [IMG_SWITCHES_LED],
    imageFocus: 'object-top',
    schematic: 'socket',
    priceMad: 42,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 150,
    availabilityStatus: 'in_stock',
    variants: ['Simple 2P+T (Exemple)', 'Double 2P+T (Exemple)', 'Étanche saillie (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Configuration', ar: 'التكوين' }, value: { fr: 'Avec borne de terre et éclipses', ar: 'مزود بتأريض وحماية للأطفال' } },
    ],
    relatedIds: ['prod-11', 'prod-7', 'prod-13'],
  },
  {
    id: 'prod-13',
    slug: 'disjoncteur-modulaire-tableau-demo',
    reference: 'DEMO-DJ-701',
    categoryId: 'disjoncteurs-protection',
    brandId: 'brand-3',
    featured: true,
    published: true,
    isDemo: true,
    application: 'both',
    name: {
      fr: 'Disjoncteur Modulaire Rail DIN (Exemple)',
      ar: 'قاطع دارة كهربائي معياري (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — protection contre les surcharges et courts-circuits.',
      ar: 'منتج تجريبي — حماية الدارات من الحمل الزائد والدائرة القصيرة.',
    },
    detailedDescription: {
      fr: 'Article de démonstration pour vos disjoncteurs magnétothermiques modulaires destinés aux tableaux résidentiels, commerciaux et industriels.',
      ar: 'نموذج توضيحي للقواطع الكهربائية المعيارية المخصصة للوحات التوزيع المنزلية والصناعية.',
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: 'object-right',
    schematic: 'breaker',
    priceMad: 68,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 110,
    availabilityStatus: 'in_stock',
    variants: ['10A — 1P+N (Exemple)', '16A — 1P+N (Exemple)', '20A — 1P+N (Exemple)', '32A — 2P (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Montage', ar: 'التثبيت' }, value: { fr: 'Rail DIN symétrique', ar: 'سكة DIN القياسية' } },
      { label: { fr: 'Fonction', ar: 'الوظيفة' }, value: { fr: 'Protection surcharge et court-circuit', ar: 'حماية من التيار الزائد والقصر' } },
    ],
    relatedIds: ['prod-14', 'prod-7', 'prod-9'],
  },
  {
    id: 'prod-14',
    slug: 'interrupteur-differentiel-protection-demo',
    reference: 'DEMO-DJ-702',
    categoryId: 'disjoncteurs-protection',
    brandId: 'brand-3',
    featured: false,
    published: true,
    isDemo: true,
    application: 'both',
    name: {
      fr: 'Interrupteur Différentiel Haute Sensibilité (Exemple)',
      ar: 'قاطع تفاضلي عالي الحساسية (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — sécurité des personnes et protection des installations.',
      ar: 'منتج تجريبي — حماية الأشخاص والمعدات من تسرب التيار الكهربائي.',
    },
    detailedDescription: {
      fr: 'Produit exemple pour la protection différentielle des circuits électriques. Calibres et sensibilités à préciser selon les marques distribuées.',
      ar: 'بطاقة نموذجية لأجهزة الحماية التفاضلية للوقاية من مخاطر تسرب التيار الكهربائي.',
    },
    image: IMG_CABLES_BREAKERS,
    galleryImages: [IMG_CABLES_BREAKERS],
    imageFocus: 'object-right',
    schematic: 'breaker',
    priceMad: 290,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 0,
    availabilityStatus: 'out_of_stock',
    variants: ['25A (Exemple)', '40A (Exemple)', '63A (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Rôle', ar: 'الدور' }, value: { fr: 'Détection de fuite à la terre', ar: 'رصد تسرب التيار الأرضي' } },
    ],
    relatedIds: ['prod-13', 'prod-7', 'prod-12'],
  },
  {
    id: 'prod-15',
    slug: 'dalle-spot-led-architectural-demo',
    reference: 'DEMO-LD-801',
    categoryId: 'eclairage-led',
    brandId: 'brand-5',
    featured: false,
    published: true,
    isDemo: true,
    application: 'both',
    name: {
      fr: 'Dalle & Spot LED Encastrable Aluminium (Exemple)',
      ar: 'لوح ومصباح LED غاطس بإطار ألمنيوم (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — éclairage basse consommation pour faux plafonds.',
      ar: 'منتج تجريبي — إضاءة اقتصادية للأسقف المعلقة والمحلات التجارية.',
    },
    detailedDescription: {
      fr: 'Fiche exemple pour votre offre d’éclairage LED architectural : dalles carrées, spots ronds orientables et températures de couleur variées.',
      ar: 'نموذج عرض لإضاءة LED المعمارية: ألواح مربعة ومصابيح دائرية غاطسة بدرجات إضاءة متنوعة.',
    },
    image: IMG_SWITCHES_LED,
    galleryImages: [IMG_SWITCHES_LED],
    imageFocus: 'object-bottom',
    schematic: 'led',
    priceMad: 110,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 75,
    availabilityStatus: 'in_stock',
    variants: ['Spot 12W (Exemple)', 'Panneau 18W (Exemple)', 'Dalle 40W 60×60 (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Teintes disponibles', ar: 'درجات الإضاءة' }, value: { fr: 'Blanc chaud / Neutre / Froid (exemple)', ar: 'أبيض دافئ / محايد / بارد (نموذج)' } },
      { label: { fr: 'Corps', ar: 'الهيكل' }, value: { fr: 'Aluminium brossé', ar: 'ألمنيوم مصقول' } },
    ],
    relatedIds: ['prod-16', 'prod-11', 'prod-10'],
  },
  {
    id: 'prod-16',
    slug: 'projecteur-led-etanche-chantier-demo',
    reference: 'DEMO-LD-802',
    categoryId: 'eclairage-led',
    brandId: 'brand-5',
    featured: false,
    published: true,
    isDemo: true,
    application: 'industrial',
    name: {
      fr: 'Projecteur LED Extérieur & Entrepôt (Exemple)',
      ar: 'كشاف LED خارجي وللمستودعات (نموذج تجريبي)',
    },
    shortDescription: {
      fr: 'Produit de démonstration — éclairage haute visibilité pour façades et zones logistiques.',
      ar: 'منتج تجريبي — إضاءة قوية للواجهات والمستودعات ومواقع العمل.',
    },
    detailedDescription: {
      fr: 'Produit démonstratif pour l’éclairage professionnel extérieur, les entrepôts industriels et les zones de chantier.',
      ar: 'منتج توضيحي لكشافات الإضاءة القوية المخصصة للمساحات الخارجية والمستودعات.',
    },
    image: IMG_SWITCHES_LED,
    galleryImages: [IMG_SWITCHES_LED],
    imageFocus: 'object-bottom',
    schematic: 'led',
    priceMad: 195,
    discountPriceMad: null,
    priceUnit: { fr: 'pièce', ar: 'قطعة' },
    stockQuantity: 14,
    availabilityStatus: 'low_stock',
    variants: ['50W (Exemple)', '100W (Exemple)', '150W (Exemple)'],
    specs: [
      { label: { fr: 'Statut fiche', ar: 'حالة البطاقة' }, value: { fr: 'Contenu de démonstration', ar: 'محتوى تجريبي توضيحي' } },
      { label: { fr: 'Usage', ar: 'الاستخدام' }, value: { fr: 'Extérieur, dépôts et parkings', ar: 'خارجي، مستودعات ومواقف' } },
    ],
    relatedIds: ['prod-15', 'prod-9', 'prod-5'],
  },

  // === IMPORTED CATALOG PRODUCTS ===
  {
    "id": "prod-20352-sn",
    "slug": "applique-murale-exterieure-inox-sn-20352-sn",
    "reference": "20352-SN",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Extérieure Inox (SN)",
      "ar": "مصباح جداري خارجي ستانلس ستيل (SN)"
    },
    "shortDescription": {
      "fr": "Applique murale extérieure cylindrique en acier inoxydable avec lamelles.",
      "ar": "مصباح جداري خارجي أسطواني من الستانلس ستيل مع حلقات."
    },
    "detailedDescription": {
      "fr": "Applique murale extérieure robuste en inox brossé (SN) avec diffuseur à lamelles anti-éblouissement idéale pour façades et jardins.",
      "ar": "مصباح جداري خارجي متين من الستانلس ستيل المصقول مع حلقات حجب التوهج مثالي للواجهات والحدائق."
    },
    "image": "/assets/products/img_56.jpg",
    "galleryImages": [
      "/assets/products/img_56.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 159,
    "discountPriceMad": 195,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "ستانلس ستيل"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "10 pièces",
          "ar": "10 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Extérieure Inox 20352-SN | Éclairage Façade",
      "ar": "مصباح جداري خارجي ستانلس 20352-SN | إنارة الواجهات"
    },
    "seoDescription": {
      "fr": "Applique murale extérieure 20352-SN en acier inoxydable résistante aux intempéries à 159 DH.",
      "ar": "مصباح جداري خارجي 20352-SN من الستانلس ستيل مقاوم للعوامل الجوية بـ 159 درهم."
    }
  },
  {
    "id": "prod-cg80022-3-fgd",
    "slug": "suspension-moderne-anneau-croissant-dore-cristal-cg80022-3-fgd",
    "reference": "CG80022/3-FGD",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Moderne Anneau Croissant Doré & Cristal",
      "ar": "ثريا عصرية ذهبية هلال وكرة كريستال"
    },
    "shortDescription": {
      "fr": "Suspension LED design anneau croissant doré et sphère en cristal bulles.",
      "ar": "ثريا LED عصرية بتصميم حلقة ذهبية وكرة كريستال مضيئة."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu contemporain finition or brillant associant un arc LED lumineux et une boule en cristal à bulles pour salon ou chambre.",
      "ar": "ثريا معلقة بتصميم عصري فاخر باللون الذهبي تجمع بين قوس مضيء وكرة كريستال مزخرفة مثالية للصالونات وغرف النوم."
    },
    "image": "/assets/products/img_57.jpg",
    "galleryImages": [
      "/assets/products/img_57.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 280,
    "discountPriceMad": 340,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Doré",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal & Cristal",
          "ar": "معدن وكريستال"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "1 pièce",
          "ar": "1 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Anneau Doré & Cristal CG80022/3-FGD",
      "ar": "ثريا ذهبية وكريستال CG80022/3-FGD"
    },
    "seoDescription": {
      "fr": "Suspension moderne CG80022/3-FGD dorée avec sphère cristal bulles pour une décoration raffinée.",
      "ar": "ثريا عصرية CG80022/3-FGD باللون الذهبي وكرة كريستال لديكور راقي."
    }
  },
  {
    "id": "prod-prof-1614-1-3m",
    "slug": "profile-aluminium-led-dore-1614-1-3-metres-prof-1614-1-3m",
    "reference": "PROF-1614-1-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profilé Aluminium LED Doré 1614-1 (3 Mètres)",
      "ar": "بروفيل ألومنيوم ليد LED ذهبي 1614-1 (3 أمتار)"
    },
    "shortDescription": {
      "fr": "Profilé aluminium gold 1614-1 pour ruban LED barre de 3 mètres.",
      "ar": "بروفيل ألومنيوم ذهبي 1614-1 لشريط الليد بطول 3 أمتار."
    },
    "detailedDescription": {
      "fr": "Profilé en aluminium anodisé doré modèle 1614-1 avec diffuseur opale assurant une lumière homogène et une excellente dissipation thermique.",
      "ar": "بروفيل من الألومنيوم الذهبي موديل 1614-1 مع غطاء ناشر للضوء لتوزيع مثالي للإضاءة وتبريد شريط الليد."
    },
    "image": "/assets/products/img_58.jpg",
    "galleryImages": [
      "/assets/products/img_58.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Longueur",
          "ar": "الطول"
        },
        "value": {
          "fr": "3 mètres",
          "ar": "3 أمتار"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profilé LED Aluminium Gold 1614-1 / 3M",
      "ar": "بروفيل ألومنيوم LED ذهبي 1614-1 / 3M"
    },
    "seoDescription": {
      "fr": "Profilé LED en aluminium doré 1614-1 longueur 3m avec diffuseur opale pour ruban LED.",
      "ar": "بروفيل ألومنيوم LED ذهبي 1614-1 بطول 3 أمتار مع غطاء ناشر لشريط الليد."
    }
  },
  {
    "id": "prod-20121-2-1-00-bk",
    "slug": "borne-exterieure-jardin-cylindrique-1-00m-noire-20121-2-1-00-bk",
    "reference": "20121-2-1.00-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Cylindrique 1.00m Noire",
      "ar": "عمود إضاءة خارجي للحدائق 1.00 متر أسود"
    },
    "shortDescription": {
      "fr": "Borne extérieure de jardin hauteur 1 mètre finition noire.",
      "ar": "عمود إنارة خارجي للحديقة بارتفاع 1 متر باللون الأسود."
    },
    "detailedDescription": {
      "fr": "Potelet lumineux cylindrique hauteur 1.00m en métal noir avec diffuseur blanc opalin idéal pour allées jardins et terrasses.",
      "ar": "عمود إنارة خارجي أسطواني بارتفاع 1.00 متر من المعدن الأسود ورأس أبيض مثالي للممرات والحدائق."
    },
    "image": "/assets/products/img_59.jpg",
    "galleryImages": [
      "/assets/products/img_59.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 230,
    "discountPriceMad": 280,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 متر"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "6 pièces",
          "ar": "6 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 1.00m Noire 20121-2(1,00)-BK",
      "ar": "عمود إضاءة حديقة 1.00م أسود 20121-2(1,00)-BK"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin 20121-2(1,00)-BK hauteur 1m noire robuste à 230 DH.",
      "ar": "عمود إضاءة خارجي للحديقة 20121-2(1,00)-BK بارتفاع متر واحد بـ 230 درهم."
    }
  },
  {
    "id": "prod-qd-6-bk-pvc",
    "slug": "support-spot-encastrable-carre-pvc-noir-qd-6-bk-pvc",
    "reference": "QD-6-BK-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carré PVC Noir",
      "ar": "هيكل سبوت غاطس مربع PVC أسود"
    },
    "shortDescription": {
      "fr": "Support spot carré orientable en PVC noir mat.",
      "ar": "هيكل سبوت مربع قابل للتوجيه من الـ PVC الأسود المطفي."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable carré QD-6 en PVC noir léger anti-corrosion avec anneau orientable et clips de fixation.",
      "ar": "هيكل سبوت غاطس مربع QD-6 من الـ PVC الأسود خفيف ومقاوم للرطوبة مع حلقة قابلة للتوجيه."
    },
    "image": "/assets/products/img_60.jpg",
    "galleryImages": [
      "/assets/products/img_60.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carré PVC Noir QD-6",
      "ar": "هيكل سبوت مربع PVC أسود QD-6"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carré QD-6 en PVC noir économique et pratique pour faux plafond.",
      "ar": "هيكل سبوت غاطس مربع QD-6 من الـ PVC الأسود عملي واقتصادي للأسقف المعلقة."
    }
  },
  {
    "id": "prod-b1-wh",
    "slug": "lampe-de-table-sculpturale-platre-blanche-b1-wh",
    "reference": "B1-WH",
    "categoryId": "lampes-bureau-table",
    "brandId": "brand-best-mark",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Table Sculpturale Plâtre Blanche",
      "ar": "مصباح طاولة فني من الجبس الأبيض والزجاج"
    },
    "shortDescription": {
      "fr": "Lampe sculpturale artisanale en plâtre blanc et globe verre G9.",
      "ar": "مصباح طاولة فني بقاعدة جبس أبيض وكرة زجاجية G9."
    },
    "detailedDescription": {
      "fr": "Lampe décorative Best Mark B1-WH fabriquée en plâtre texturé blanc et diffuseur sphérique G9 créant une lumière douce et apaisante.",
      "ar": "مصباح ديكور من Best Mark موديل B1-WH مصنوع من الجبس الأبيض المزخرف مع كرة زجاجية لإضاءة هادئة وناعمة."
    },
    "image": "/assets/products/img_61.jpg",
    "galleryImages": [
      "/assets/products/img_61.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 235,
    "discountPriceMad": 280,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Plâtre (Bourdonel)",
          "ar": "جبس فني"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "G9",
          "ar": "G9"
        }
      },
      {
        "label": {
          "fr": "Dimensions",
          "ar": "الأبعاد"
        },
        "value": {
          "fr": "18×12×16 cm",
          "ar": "18×12×16 سم"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe Sculpturale Plâtre Blanche B1-WH | Best Mark",
      "ar": "مصباح طاولة فني أبيض B1-WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Lampe sculpturale Best Mark B1-WH en plâtre blanc pour salon chambre ou entrée.",
      "ar": "مصباح طاولة فني B1-WH من Best Mark باللون الأبيض للصالون وغرفة النوم."
    }
  },
  {
    "id": "prod-mx-5066-6000k-bk",
    "slug": "applique-murale-up-down-led-ip65-noire-6000k-mx-5066-6000k-bk",
    "reference": "MX-5066/6000K-BK",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Noire 6000K",
      "ar": "مصباح جداري مزدوج الإضاءة LED IP65 أسود 6000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down noire lumière froide 6000K IP65.",
      "ar": "مصباح جداري عصري بإضاءة للأعلى والأسفل أسود أبيض بارد 6000K مقاوم للماء IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3×3W étanche IP65 finition noire diffusant un faisceau lumineux blanc froid 6000K haut et bas.",
      "ar": "مصباح جداري LED بقوة 3×3 واط مقاوم للماء IP65 باللون الأسود يوزع إضاءة بيضاء 6000K للأعلى والأسفل."
    },
    "image": "/assets/products/img_62.jpg",
    "galleryImages": [
      "/assets/products/img_62.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 199,
    "discountPriceMad": 240,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K Noir"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القوة"
        },
        "value": {
          "fr": "3×3W",
          "ar": "3×3 واط"
        }
      },
      {
        "label": {
          "fr": "Couleur lumière",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K أبيض"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "الحماية"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "20 pièces",
          "ar": "20 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Noire 6000K MX-5066",
      "ar": "مصباح جداري LED مزدوج أسود 6000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark MX-5066 noire IP65 6000K pour façade et jardin.",
      "ar": "مصباح جداري عصري من Best Mark موديل MX-5066 أسود IP65 6000K للواجهات والحدائق."
    }
  },
  {
    "id": "prod-dp-24v-6-25a-150w",
    "slug": "transformateur-led-slim-24v-6-25a-150w-dp-24v-6-25a-150w",
    "reference": "DP-24V-6.25A-150W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 24V 6.25A 150W",
      "ar": "محول طاقة LED سليم 24 فولت 6.25 أمبير 150 واط"
    },
    "shortDescription": {
      "fr": "Alimentation LED ventilée 24V DC 6.25A 150W format slim.",
      "ar": "محول كهربائي LED مهوى 24 فولت 6.25 أمبير 150 واط."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-150W-24V entrée 100-240V sortie 24V 6.25A 150W boîtier perforé pour refroidissement optimal.",
      "ar": "محول طاقة من Best Mark موديل DP-150W-24V دخل 100-240 فولت وخرج 24 فولت 6.25 أمبير 150 واط مع تهوية ممتازة."
    },
    "image": "/assets/products/img_63.jpg",
    "galleryImages": [
      "/assets/products/img_63.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "150W 24V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القدرة"
        },
        "value": {
          "fr": "150W",
          "ar": "150 واط"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "الخرج"
        },
        "value": {
          "fr": "24V 6.25A",
          "ar": "24 فولت 6.25 أمبير"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "المعيار"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "150 pièces",
          "ar": "150 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 24V 150W | Best Mark",
      "ar": "محول LED 24 فولت 150 واط | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 24V 6.25A 150W Best Mark haute performance pour rubans et néons 24V.",
      "ar": "محول طاقة LED 24 فولت 150 واط من Best Mark لشرائط الليد والنيون 24 فولت."
    }
  },
  {
    "id": "prod-0232-bk",
    "slug": "suspension-porcelaine-texturee-noire-e27-0232-bk",
    "reference": "0232/BK",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Texturée Noire E27",
      "ar": "ثريا معلقة بورسلين مزخرف أسود E27"
    },
    "shortDescription": {
      "fr": "Suspension moderne en porcelaine texturée noire douille E27.",
      "ar": "ثريا عصرية من البورسلين المزخرف باللون الأسود مقبس E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0232/BK en porcelaine au fini texturé organique noir offrant une ambiance chaleureuse.",
      "ar": "ثريا معلقة من Best Mark موديل 0232/BK من البورسلين الأسود بتشطيب مزخرف طبيعي يمنح إضاءة دافئة وأنيقة."
    },
    "image": "/assets/products/img_64.jpg",
    "galleryImages": [
      "/assets/products/img_64.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 299,
    "discountPriceMad": 360,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "بورسلين"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Noire 0232/BK | Best Mark",
      "ar": "ثريا بورسلين أسود 0232/BK | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension design Best Mark 0232/BK en porcelaine texturée noire idéale pour cuisine et salle à manger.",
      "ar": "ثريا عصرية من Best Mark موديل 0232/BK من البورسلين الأسود للمطبخ ومائدة الطعام."
    }
  },
  {
    "id": "prod-20353-0-45-bk",
    "slug": "borne-exterieure-jardin-lamelles-0-45m-noire-20353-0-45-bk",
    "reference": "20353-0.45-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Lamelles 0.45m Noire",
      "ar": "عمود إضاءة خارجي للحدائق بحلقات 0.45 متر أسود"
    },
    "shortDescription": {
      "fr": "Borne extérieure de jardin à lamelles 45 cm finition noire.",
      "ar": "عمود إنارة خارجي للحديقة بحلقات حجب التوهج 45 سم أسود."
    },
    "detailedDescription": {
      "fr": "Potelet d'éclairage extérieur hauteur 0.45m en métal noir avec diffuseur à lamelles idéal pour balisage de jardin.",
      "ar": "عمود إضاءة خارجي بارتفاع 0.45 متر باللون الأسود مع حلقات معدنية مثالي لإضاءة ممرات الحدائق."
    },
    "image": "/assets/products/img_65.jpg",
    "galleryImages": [
      "/assets/products/img_65.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 199,
    "discountPriceMad": 240,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.45M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "0.45 m",
          "ar": "0.45 متر"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "6 pièces",
          "ar": "6 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 0.45m Noire 20353-(0,45)-BK",
      "ar": "عمود حديقة 0.45م أسود 20353-(0,45)-BK"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin 20353-(0,45)-BK hauteur 0.45m noire à 199 DH.",
      "ar": "عمود إضاءة خارجي للحديقة 20353-(0,45)-BK بارتفاع 45 سم بـ 199 درهم."
    }
  },
  {
    "id": "prod-0229-wh",
    "slug": "suspension-porcelaine-texturee-blanche-cloche-e27-0229-wh",
    "reference": "0229/WH",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Texturée Blanche Cloche E27",
      "ar": "ثريا معلقة بورسلين مزخرف أبيض شكل جرس E27"
    },
    "shortDescription": {
      "fr": "Suspension haute en porcelaine texturée blanche douille E27.",
      "ar": "ثريا عصرية من البورسلين المزخرف الأبيض مقبس E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0229/WH en porcelaine blanche texturée forme cloche allongée idéale pour îlot ou café.",
      "ar": "ثريا معلقة من Best Mark موديل 0229/WH من البورسلين الأبيض المزخرف بتصميم أنيق مثالي للمطابخ والمقاهي."
    },
    "image": "/assets/products/img_66.jpg",
    "galleryImages": [
      "/assets/products/img_66.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 359,
    "discountPriceMad": 430,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "بورسلين"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc",
          "ar": "أبيض"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Blanche 0229/WH | Best Mark",
      "ar": "ثريا بورسلين أبيض 0229/WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension Best Mark 0229/WH en porcelaine texturée blanche élégante et durable à 359 DH.",
      "ar": "ثريا Best Mark موديل 0229/WH من البورسلين الأبيض المزخرف بـ 359 درهم."
    }
  },
  {
    "id": "prod-20111-bk",
    "slug": "piquet-jardin-exterieur-noir-mat-20111-bk",
    "reference": "20111-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Piquet Jardin Extérieur Noir Mat",
      "ar": "مصباح وتد للحدائق أسود مطفي"
    },
    "shortDescription": {
      "fr": "Borne piquet de jardin à planter finition noire et diffuseur blanc.",
      "ar": "مصباح حديقة بغرس أرضي باللون الأسود ورأس أبيض."
    },
    "detailedDescription": {
      "fr": "Piquet d'éclairage extérieur biseauté en métal noir avec diffuseur cylindrique opalin facile à planter en terre.",
      "ar": "مصباح وتد خارجي للغرس في التربة باللون الأسود وغطاء إضاءة أبيض مثالي للحدائق."
    },
    "image": "/assets/products/img_67.jpg",
    "galleryImages": [
      "/assets/products/img_67.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 120,
    "discountPriceMad": 145,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "أسود وأبيض"
        }
      },
      {
        "label": {
          "fr": "Installation",
          "ar": "التركيب"
        },
        "value": {
          "fr": "À piquer",
          "ar": "غرس أرضي"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "15 pièces",
          "ar": "15 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Piquet Jardin Noir 20111-BK | Éclairage Extérieur",
      "ar": "مصباح وتد حدائق أسود 20111-BK | إنارة خارجية"
    },
    "seoDescription": {
      "fr": "Piquet de jardin 20111-BK noir pratique et résistant pour éclairage extérieur à 120 DH.",
      "ar": "مصباح وتد للحدائق 20111-BK باللون الأسود بـ 120 درهم."
    }
  },
  {
    "id": "prod-qd-7-bk-pvc",
    "slug": "support-spot-encastrable-double-carre-pvc-noir-qd-7-bk-pvc",
    "reference": "QD-7-BK-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Double Carré PVC Noir",
      "ar": "هيكل سبوت غاطس ثنائي مربع PVC أسود"
    },
    "shortDescription": {
      "fr": "Support spot double orientable en PVC noir mat.",
      "ar": "هيكل سبوت ثنائي قابل للتوجيه من الـ PVC الأسود المطفي."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rectangulaire 2 têtes QD-7 en PVC noir léger et résistant pour faux plafond.",
      "ar": "هيكل سبوت غاطس مستطيل بفتحتين QD-7 من الـ PVC الأسود المتين والخفيف للأسقف المعلقة."
    },
    "image": "/assets/products/img_68.jpg",
    "galleryImages": [
      "/assets/products/img_68.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Têtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "50 pièces",
          "ar": "50 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Double PVC Noir QD-7",
      "ar": "هيكل سبوت ثنائي PVC أسود QD-7"
    },
    "seoDescription": {
      "fr": "Support spot encastrable double QD-7 en PVC noir design moderne et économique.",
      "ar": "هيكل سبوت غاطس ثنائي QD-7 من الـ PVC الأسود بتصميم عصري واقتصادي."
    }
  },
  {
    "id": "prod-20121-2-1-00-sn",
    "slug": "borne-exterieure-jardin-cylindrique-1-00m-inox-sn-20121-2-1-00-sn",
    "reference": "20121-2-1.00-SN",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Cylindrique 1.00m Inox (SN)",
      "ar": "عمود إضاءة خارجي للحدائق 1.00 متر ستانلس ستيل"
    },
    "shortDescription": {
      "fr": "Borne extérieure de jardin hauteur 1 mètre en acier inoxydable.",
      "ar": "عمود إنارة خارجي للحديقة بارتفاع 1 متر من الستانلس ستيل."
    },
    "detailedDescription": {
      "fr": "Potelet lumineux cylindrique hauteur 1.00m en inox brossé (SN) avec diffuseur blanc résistant à la rouille.",
      "ar": "عمود إنارة خارجي أسطواني بارتفاع 1.00 متر من الستانلس ستيل المصقول المقاوم للصدأ."
    },
    "image": "/assets/products/img_69.jpg",
    "galleryImages": [
      "/assets/products/img_69.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 متر"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "ستانلس ستيل"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "6 pièces",
          "ar": "6 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 1.00m Inox 20121-2(1,00)-SN",
      "ar": "عمود إضاءة حديقة 1.00م ستانلس 20121-2(1,00)-SN"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin 20121-2(1,00)-SN en inox hauteur 1m pour allées et espaces verts.",
      "ar": "عمود إضاءة خارجي للحديقة 20121-2(1,00)-SN من الستانلس ستيل بارتفاع متر واحد."
    }
  },
  {
    "id": "prod-q007",
    "slug": "lampe-de-table-classique-abat-jour-dore-3-couleurs-q007",
    "reference": "Q007",
    "categoryId": "lampes-bureau-table",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Table Classique Abat-Jour Doré (3 Couleurs)",
      "ar": "مصباح طاولة كلاسيكي بحافة ذهبية (3 ألوان)"
    },
    "shortDescription": {
      "fr": "Lampe de chevet élégante avec abat-jour bordure dorée disponible en 3 coloris.",
      "ar": "مصباح طاولة أنيق بغطاء قماشي وحافة ذهبية متوفر بـ 3 ألوان."
    },
    "detailedDescription": {
      "fr": "Lampe de table décorative Q007 à pied conique et abat-jour tissu liseré doré idéale pour table de nuit ou bureau.",
      "ar": "مصباح طاولة تزييني Q007 بقاعدة أنيقة وغطاء قماشي مزين بحافة ذهبية مثالي لغرف النوم والصالونات."
    },
    "image": "/assets/products/img_70.jpg",
    "galleryImages": [
      "/assets/products/img_70.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Marron",
      "Doré",
      "Noir"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleurs",
          "ar": "الألوان"
        },
        "value": {
          "fr": "Marron, Doré, Noir",
          "ar": "بني، ذهبي، أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "12 pièces",
          "ar": "12 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe de Table Q007 | Marron, Doré & Noir",
      "ar": "مصباح طاولة Q007 | بني، ذهبي وأسود"
    },
    "seoDescription": {
      "fr": "Lampe de table Q007 élégante avec finitions dorées disponible en 3 couleurs à 150 DH.",
      "ar": "مصباح طاولة أنيق Q007 بلمسات ذهبية متوفر بـ 3 ألوان بـ 150 درهم."
    }
  },
  {
    "id": "prod-0229-bk",
    "slug": "suspension-porcelaine-texturee-noire-cloche-e27-0229-bk",
    "reference": "0229/BK",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Texturée Noire Cloche E27",
      "ar": "ثريا معلقة بورسلين مزخرف أسود شكل جرس E27"
    },
    "shortDescription": {
      "fr": "Suspension haute en porcelaine texturée noire douille E27.",
      "ar": "ثريا عصرية من البورسلين المزخرف الأسود مقبس E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0229/BK en porcelaine noire texturée forme cloche allongée idéale pour décoration moderne.",
      "ar": "ثريا معلقة من Best Mark موديل 0229/BK من البورسلين الأسود المزخرف بتصميم راقي للديكور العصري."
    },
    "image": "/assets/products/img_71.jpg",
    "galleryImages": [
      "/assets/products/img_71.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 359,
    "discountPriceMad": 430,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "بورسلين"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Noire 0229/BK | Best Mark",
      "ar": "ثريا بورسلين أسود 0229/BK | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension Best Mark 0229/BK en porcelaine texturée noire design contemporain à 359 DH.",
      "ar": "ثريا Best Mark موديل 0229/BK من البورسلين الأسود المزخرف بـ 359 درهم."
    }
  },
  {
    "id": "prod-c13-bk-6000k",
    "slug": "suspension-led-hexagonale-noire-6000k-c13-bk-6000k",
    "reference": "C13-BK-6000K",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Hexagonale Noire 6000K",
      "ar": "ثريا LED سداسية الشكل سوداء 6000K"
    },
    "shortDescription": {
      "fr": "Suspension LED géométrique hexagonale noire lumière blanche 6000K.",
      "ar": "ثريا LED هندسية سداسية باللون الأسود وإضاءة بيضاء 6000K."
    },
    "detailedDescription": {
      "fr": "Lustre suspendu moderne forme hexagone finition noire avec éclairage LED intégré 6000K pour bureau salon ou magasin.",
      "ar": "ثريا معلقة عصرية بشكل سداسي باللون الأسود مع إضاءة LED مدمجة 6000K للمكاتب والمحلات والصالونات."
    },
    "image": "/assets/products/img_72.jpg",
    "galleryImages": [
      "/assets/products/img_72.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K"
    ],
    "specs": [
      {
        "label": {
          "fr": "Forme",
          "ar": "الشكل"
        },
        "value": {
          "fr": "Hexagonale",
          "ar": "سداسي"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Température",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "10 pièces",
          "ar": "10 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension LED Hexagonale Noire C13 6000K",
      "ar": "ثريا LED سداسية سوداء C13 6000K"
    },
    "seoDescription": {
      "fr": "Suspension LED hexagonale C13 noire 6000K au design géométrique contemporain.",
      "ar": "ثريا LED سداسية C13 سوداء 6000K بتصميم هندسي عصري."
    }
  },
  {
    "id": "prod-6881-2-bg",
    "slug": "suspension-double-lanterne-vintage-dore-antique-6881-2-bg",
    "reference": "6881-2/BG",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Double Lanterne Vintage Doré Antique",
      "ar": "ثريا مزدوجة فانوس كلاسيكي ذهبي عتيق"
    },
    "shortDescription": {
      "fr": "Lustre suspendu 2 lanternes vintage finition doré antique douilles E27.",
      "ar": "ثريا معلقة بفانوسين كلاسيكيين بلون ذهبي عتيق مقبس E27."
    },
    "detailedDescription": {
      "fr": "Suspension rustique et vintage à 2 lanternes en métal doré antique et verre transparent chaînes réglables 220-240V.",
      "ar": "ثريا كلاسيكية بفانوسين من المعدن الذهبي العتيق والزجاج الشفاف مع سلاسل تعليق متينة تعمل على 220-240 فولت."
    },
    "image": "/assets/products/img_73.jpg",
    "galleryImages": [
      "/assets/products/img_73.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "2×E27",
          "ar": "2×E27"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal & Verre",
          "ar": "معدن وزجاج"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Doré Antique",
          "ar": "ذهبي عتيق"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Double Lanterne 6881-2/BG | Doré Antique",
      "ar": "ثريا فانوسين كلاسيكية 6881-2/BG | ذهبي عتيق"
    },
    "seoDescription": {
      "fr": "Suspension 2 lanternes vintage 6881-2/BG en métal doré antique idéale pour salon café et restaurant.",
      "ar": "ثريا بفانوسين 6881-2/BG باللون الذهبي العتيق مثالية للصالون والمقاهي والمطاعم."
    }
  },
  {
    "id": "prod-qd-1-wh-pvc",
    "slug": "support-spot-encastrable-rond-profond-pvc-blanc-qd-1-wh-pvc",
    "reference": "QD-1-WH-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Profond PVC Blanc",
      "ar": "هيكل سبوت غاطس دائري عميق PVC أبيض"
    },
    "shortDescription": {
      "fr": "Support spot rond profond anti-éblouissement en PVC blanc.",
      "ar": "هيكل سبوت دائري عميق مانع للتوهج من الـ PVC الأبيض."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond QD-1 en PVC blanc mat à bord profond offrant une intégration discrète au plafond.",
      "ar": "هيكل سبوت غاطس دائري QD-1 من الـ PVC الأبيض المطفي بتصميم عميق ومريح للعين."
    },
    "image": "/assets/products/img_74.jpg",
    "galleryImages": [
      "/assets/products/img_74.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc",
          "ar": "أبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "200 pièces",
          "ar": "200 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Blanc QD-1",
      "ar": "هيكل سبوت دائري PVC أبيض QD-1"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond QD-1 en PVC blanc design profond anti-éblouissement.",
      "ar": "هيكل سبوت غاطس دائري QD-1 من الـ PVC الأبيض بتصميم عميق مانع للتوهج."
    }
  },
  {
    "id": "prod-20121-2-0-45-sn",
    "slug": "borne-exterieure-jardin-cylindrique-0-45m-inox-sn-20121-2-0-45-sn",
    "reference": "20121-2-0.45-SN",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Cylindrique 0.45m Inox (SN)",
      "ar": "عمود إضاءة خارجي للحدائق 0.45 متر ستانلس ستيل"
    },
    "shortDescription": {
      "fr": "Borne extérieure de jardin hauteur 45 cm en acier inoxydable.",
      "ar": "عمود إنارة خارجي للحديقة بارتفاع 45 سم من الستانلس ستيل."
    },
    "detailedDescription": {
      "fr": "Potelet lumineux cylindrique hauteur 0.45m en inox brossé (SN) avec diffuseur opalin blanc pour allées et terrasses.",
      "ar": "عمود إنارة خارجي أسطواني بارتفاع 0.45 متر من الستانلس ستيل المصقول مع رأس أبيض للممرات والحدائق."
    },
    "image": "/assets/products/img_75.jpg",
    "galleryImages": [
      "/assets/products/img_75.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.45M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "0.45 m",
          "ar": "0.45 متر"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "ستانلس ستيل"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "6 pièces",
          "ar": "6 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 0.45m Inox 20121-2(0,45)-SN",
      "ar": "عمود حديقة 0.45م ستانلس 20121-2(0,45)-SN"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin 20121-2(0,45)-SN en inox hauteur 45 cm résistante à la corrosion.",
      "ar": "عمود إضاءة خارجي للحديقة 20121-2(0,45)-SN من الستانلس ستيل بارتفاع 45 سم."
    }
  },
  {
    "id": "prod-qd-3-bk-gold",
    "slug": "support-spot-encastrable-rond-pvc-noir-or-uv-qd-3-bk-gold",
    "reference": "QD-3-BK-GOLD",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Noir & Or UV",
      "ar": "هيكل سبوت غاطس دائري PVC أسود وذهبي لامع"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC noir avec réflecteur intérieur doré UV.",
      "ar": "هيكل سبوت دائري PVC أسود مع عاكس داخلي ذهبي لامع."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond QD-3 en PVC noir mat avec anneau intérieur finition or brillant créant un reflet chaleureux.",
      "ar": "هيكل سبوت غاطس دائري QD-3 من الـ PVC الأسود المطفي مع حلقة داخلية باللون الذهبي اللامع."
    },
    "image": "/assets/products/img_76.jpg",
    "galleryImages": [
      "/assets/products/img_76.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 15,
    "discountPriceMad": 20,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Or UV",
          "ar": "أسود وذهبي"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond Noir & Or UV QD-3",
      "ar": "هيكل سبوت دائري أسود وذهبي QD-3"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond QD-3 noir et or UV en PVC élégant à 15 DH.",
      "ar": "هيكل سبوت غاطس دائري QD-3 أسود وذهبي من الـ PVC بـ 15 درهم."
    }
  },
  {
    "id": "prod-sbt-6849-ip44",
    "slug": "support-spot-etanche-ip44-rond-noir-mat-sbt-6849-ip44",
    "reference": "SBT-6849-IP44",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Étanche IP44 Rond Noir Mat",
      "ar": "هيكل سبوت غاطس مقاوم للرطوبة IP44 دائري أسود"
    },
    "shortDescription": {
      "fr": "Support spot encastrable étanche IP44 noir idéal pour salle de bain.",
      "ar": "هيكل سبوت غاطس مقاوم للماء IP44 باللون الأسود مثالي للحمامات."
    },
    "detailedDescription": {
      "fr": "Support spot profond étanche IP44 SBT-6849 noir mat conçu pour pièces humides salles de bain et extérieurs abrités.",
      "ar": "هيكل سبوت غاطس عميق مقاوم للماء والرطوبة IP44 موديل SBT-6849 باللون الأسود مثالي للحمامات والمطابخ."
    },
    "image": "/assets/products/img_77.jpg",
    "galleryImages": [
      "/assets/products/img_77.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 49,
    "discountPriceMad": 60,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Protection",
          "ar": "الحماية"
        },
        "value": {
          "fr": "IP44",
          "ar": "IP44"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Étanche IP44 Noir SBT-6849",
      "ar": "هيكل سبوت مقاوم للماء IP44 أسود SBT-6849"
    },
    "seoDescription": {
      "fr": "Support spot encastrable étanche IP44 SBT-6849 noir idéal pour salle de bain à 49 DH.",
      "ar": "هيكل سبوت غاطس مقاوم للرطوبة IP44 SBT-6849 أسود للحمامات بـ 49 درهم."
    }
  },
  {
    "id": "prod-mx-5066-3000k-wh",
    "slug": "applique-murale-up-down-led-ip65-blanche-3000k-mx-5066-3000k-wh",
    "reference": "MX-5066/3000K-WH",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Blanche 3000K",
      "ar": "مصباح جداري مزدوج الإضاءة LED IP65 أبيض 3000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down blanche lumière chaude 3000K IP65.",
      "ar": "مصباح جداري عصري بإضاءة للأعلى والأسفل أبيض دافئ 3000K مقاوم للماء IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3×3W étanche IP65 finition blanche diffusant une lumière chaude 3000K vers le haut et le bas.",
      "ar": "مصباح جداري LED بقوة 3×3 واط مقاوم للماء IP65 باللون الأبيض يوزع إضاءة دافئة 3000K للأعلى والأسفل."
    },
    "image": "/assets/products/img_78.jpg",
    "galleryImages": [
      "/assets/products/img_78.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3000K Blanc"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القوة"
        },
        "value": {
          "fr": "3×3W",
          "ar": "3×3 واط"
        }
      },
      {
        "label": {
          "fr": "Couleur lumière",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "3000K",
          "ar": "3000K دافئ"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "الحماية"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "20 pièces",
          "ar": "20 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Blanche 3000K MX-5066",
      "ar": "مصباح جداري LED مزدوج أبيض 3000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark MX-5066 blanche IP65 3000K pour façade et terrasse.",
      "ar": "مصباح جداري عصري من Best Mark موديل MX-5066 أبيض IP65 3000K للواجهات والشرفات."
    }
  },
  {
    "id": "prod-20354-sn",
    "slug": "applique-murale-exterieure-boule-inox-sn-20354-sn",
    "reference": "20354-SN",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Extérieure Boule Inox (SN)",
      "ar": "مصباح جداري خارجي كرة بيضاء ستانلس ستيل (SN)"
    },
    "shortDescription": {
      "fr": "Applique murale extérieure en inox avec globe opalin blanc.",
      "ar": "مصباح جداري خارجي من الستانلس ستيل مع كرة إضاءة بيضاء."
    },
    "detailedDescription": {
      "fr": "Applique extérieure en acier inoxydable brossé (SN) surmontée d'une sphère blanche diffusante résistante aux intempéries.",
      "ar": "مصباح جداري خارجي من الستانلس ستيل المصقول مع كرة بيضاء موزعة للضوء مقاوم للعوامل الجوية."
    },
    "image": "/assets/products/img_79.jpg",
    "galleryImages": [
      "/assets/products/img_79.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "ستانلس ستيل"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "الغطاء"
        },
        "value": {
          "fr": "Globe blanc",
          "ar": "كرة بيضاء"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "4 pièces",
          "ar": "4 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Boule Inox 20354-SN",
      "ar": "مصباح جداري كرة ستانلس 20354-SN"
    },
    "seoDescription": {
      "fr": "Applique murale extérieure 20354-SN en inox avec globe blanc pour façade et jardin.",
      "ar": "مصباح جداري خارجي 20354-SN من الستانلس ستيل بكرة بيضاء للواجهات والحدائق."
    }
  },
  {
    "id": "prod-0232-wh",
    "slug": "suspension-porcelaine-texturee-blanche-e27-0232-wh",
    "reference": "0232/WH",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Texturée Blanche E27",
      "ar": "ثريا معلقة بورسلين مزخرف أبيض E27"
    },
    "shortDescription": {
      "fr": "Suspension moderne en gypse/porcelaine texturée blanche douille E27.",
      "ar": "ثريا عصرية من البورسلين الأبيض المزخرف مقبس E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0232/WH fini texturé blanc apportant douceur et touche naturelle à votre salle à manger.",
      "ar": "ثريا معلقة من Best Mark موديل 0232/WH باللون الأبيض المزخرف تمنح لمسة طبيعية وأنيقة لمائدة الطعام."
    },
    "image": "/assets/products/img_80.jpg",
    "galleryImages": [
      "/assets/products/img_80.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Porcelaine / Gypse",
          "ar": "بورسلين / جبس"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc",
          "ar": "أبيض"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Blanche 0232/WH | Best Mark",
      "ar": "ثريا بورسلين أبيض 0232/WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension Best Mark 0232/WH blanche texturée avec douille E27 pour cuisine et salon.",
      "ar": "ثريا Best Mark موديل 0232/WH بيضاء مزخرفة بمقبس E27 للمطبخ والصالون."
    }
  },
  {
    "id": "prod-mx-804-48w-bk",
    "slug": "suspension-led-anneau-rond-noir-48w-mx-804-48w-bk",
    "reference": "MX-804/48W-BK",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Anneau Rond Noir 48W",
      "ar": "ثريا LED دائرية سوداء 48 واط"
    },
    "shortDescription": {
      "fr": "Lustre suspendu anneau rond LED noir puissance 48W.",
      "ar": "ثريا معلقة دائرية LED باللون الأسود بقوة 48 واط."
    },
    "detailedDescription": {
      "fr": "Suspension moderne circulaire en métal noir mat avec diffuseur acrylique haute luminosité LED 48W.",
      "ar": "ثريا عصرية على شكل حلقة دائرية من المعدن الأسود المطفي وإضاءة LED مدمجة بقوة 48 واط."
    },
    "image": "/assets/products/img_81.jpg",
    "galleryImages": [
      "/assets/products/img_81.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "48W"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القوة"
        },
        "value": {
          "fr": "48W",
          "ar": "48 واط"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "5 pièces",
          "ar": "5 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension LED Anneau 48W Noir MX-804",
      "ar": "ثريا LED دائرية 48 واط أسود MX-804"
    },
    "seoDescription": {
      "fr": "Suspension LED circulaire MX-804/48W-BK noire au design minimaliste pour salon ou bureau.",
      "ar": "ثريا LED دائرية MX-804/48W-BK سوداء بتصميم عصري بسيط للصالون أو المكتب."
    }
  },
  {
    "id": "prod-mx-5066-6000k-gy",
    "slug": "applique-murale-up-down-led-ip65-grise-6000k-mx-5066-6000k-gy",
    "reference": "MX-5066/6000K-GY",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Grise 6000K",
      "ar": "مصباح جداري مزدوج الإضاءة LED IP65 رمادي 6000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down grise lumière froide 6000K IP65.",
      "ar": "مصباح جداري عصري بإضاءة للأعلى والأسفل رمادي أبيض بارد 6000K مقاوم للماء IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3×3W étanche IP65 finition gris anthracite diffusant une lumière blanche 6000K haut et bas.",
      "ar": "مصباح جداري LED بقوة 3×3 واط مقاوم للماء IP65 باللون الرمادي يوزع إضاءة بيضاء 6000K للأعلى والأسفل."
    },
    "image": "/assets/products/img_82.jpg",
    "galleryImages": [
      "/assets/products/img_82.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K Gris"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القوة"
        },
        "value": {
          "fr": "3×3W",
          "ar": "3×3 واط"
        }
      },
      {
        "label": {
          "fr": "Couleur lumière",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K أبيض"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "الحماية"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "20 pièces",
          "ar": "20 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Grise 6000K MX-5066",
      "ar": "مصباح جداري LED مزدوج رمادي 6000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale Best Mark MX-5066 grise IP65 6000K pour façade mur et jardin.",
      "ar": "مصباح جداري عصري من Best Mark موديل MX-5066 رمادي IP65 6000K للواجهات والجدران."
    }
  },
  {
    "id": "prod-ec-2",
    "slug": "suspension-cylindre-cristal-or-5-tailles-ec-2",
    "reference": "EC-2",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Cylindre Cristal & Or (5 Tailles)",
      "ar": "ثريا أسطوانية كريستال وذهبي (5 مقاسات)"
    },
    "shortDescription": {
      "fr": "Suspension cylindrique luxe en métal doré et cristaux taillés (D12 à D30cm).",
      "ar": "ثريا أسطوانية فاخرة من المعدن الذهبي والكريستال (من 12 إلى 30 سم)."
    },
    "detailedDescription": {
      "fr": "Suspension élégante en cristal scintillant avec armature dorée disponible en plusieurs diamètres 12cm 15cm 20cm 25cm et 30cm.",
      "ar": "ثريا أنيقة من الكريستال اللامع مع هيكل ذهبي متوفرة بعدة مقاسات من 12 سم حتى 30 سم لتناسب جميع المساحات."
    },
    "image": "/assets/products/img_83.jpg",
    "galleryImages": [
      "/assets/products/img_83.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "D12",
      "D15",
      "D20",
      "D25",
      "D30"
    ],
    "specs": [
      {
        "label": {
          "fr": "Diamètres",
          "ar": "الأقطار"
        },
        "value": {
          "fr": "12 / 15 / 20 / 25 / 30 cm",
          "ar": "12 / 15 / 20 / 25 / 30 سم"
        }
      },
      {
        "label": {
          "fr": "Finition",
          "ar": "التشطيب"
        },
        "value": {
          "fr": "Or & Cristal",
          "ar": "ذهبي وكريستال"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Cristal & Or EC 2 | Multi-Dimensions",
      "ar": "ثريا كريستال وذهبي EC 2 | عدة مقاسات"
    },
    "seoDescription": {
      "fr": "Suspension cylindrique en cristal et or EC 2 disponible en plusieurs diamètres pour salon et couloir.",
      "ar": "ثريا أسطوانية من الكريستال والذهب EC 2 بعدة مقاسات للصالون والممرات."
    }
  },
  {
    "id": "prod-dp-48v-6-25a-300w",
    "slug": "transformateur-led-slim-48v-6-25a-300w-dp-48v-6-25a-300w",
    "reference": "DP-48V-6.25A-300W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 48V 6.25A 300W",
      "ar": "محول طاقة LED سليم 48 فولت 6.25 أمبير 300 واط"
    },
    "shortDescription": {
      "fr": "Alimentation LED ventilée 48V DC 6.25A 300W.",
      "ar": "محول كهربائي LED مهوى 48 فولت 6.25 أمبير 300 واط."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-300W-48V entrée 180-240V sortie 48V DC 6.25A puissance 300W pour rails et installations 48V.",
      "ar": "محول طاقة من Best Mark موديل DP-300W-48V دخل 180-240 فولت وخرج 48 فولت 6.25 أمبير بقوة 300 واط."
    },
    "image": "/assets/products/img_84.jpg",
    "galleryImages": [
      "/assets/products/img_84.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "300W 48V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القدرة"
        },
        "value": {
          "fr": "300W",
          "ar": "300 واط"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "الخرج"
        },
        "value": {
          "fr": "48V 6.25A",
          "ar": "48 فولت 6.25 أمبير"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "المعيار"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "65 pièces",
          "ar": "65 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 48V 300W | Best Mark",
      "ar": "محول LED 48 فولت 300 واط | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 48V 6.25A 300W Best Mark robuste et ventilée pour éclairage 48V.",
      "ar": "محول طاقة LED 48 فولت 300 واط من Best Mark متين ومهوى."
    }
  },
  {
    "id": "prod-20121-2-0-45-bk",
    "slug": "borne-exterieure-jardin-cylindrique-0-45m-noire-20121-2-0-45-bk",
    "reference": "20121-2-0.45-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Cylindrique 0.45m Noire",
      "ar": "عمود إضاءة خارجي للحدائق 0.45 متر أسود"
    },
    "shortDescription": {
      "fr": "Borne extérieure de jardin hauteur 45 cm finition noire.",
      "ar": "عمود إنارة خارجي للحديقة بارتفاع 45 سم باللون الأسود."
    },
    "detailedDescription": {
      "fr": "Potelet lumineux cylindrique hauteur 0.45m en métal noir avec diffuseur blanc idéal pour jardins allées et bordures.",
      "ar": "عمود إنارة خارجي أسطواني بارتفاع 0.45 متر باللون الأسود ورأس أبيض مثالي للحدائق والممرات."
    },
    "image": "/assets/products/img_85.jpg",
    "galleryImages": [
      "/assets/products/img_85.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 159,
    "discountPriceMad": 195,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.45M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "0.45 m",
          "ar": "0.45 متر"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "6 pièces",
          "ar": "6 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 0.45m Noire 20121-2(0,45)-BK",
      "ar": "عمود حديقة 0.45م أسود 20121-2(0,45)-BK"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin 20121-2(0,45)-BK hauteur 45 cm noire à 159 DH.",
      "ar": "عمود إضاءة خارجي للحديقة 20121-2(0,45)-BK بارتفاع 45 سم بـ 159 درهم."
    }
  },
  {
    "id": "prod-0232-gy",
    "slug": "suspension-porcelaine-texturee-grise-e27-0232-gy",
    "reference": "0232/GY",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Texturée Grise E27",
      "ar": "ثريا معلقة بورسلين مزخرف رمادي E27"
    },
    "shortDescription": {
      "fr": "Suspension moderne en porcelaine texturée grise douille E27.",
      "ar": "ثريا عصرية من البورسلين الرمادي المزخرف مقبس E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0232/GY en porcelaine grise texturée finition minérale élégante compatible ampoule E27.",
      "ar": "ثريا معلقة من Best Mark موديل 0232/GY من البورسلين الرمادي المزخرف بتصميم عصري هادئ."
    },
    "image": "/assets/products/img_86.jpg",
    "galleryImages": [
      "/assets/products/img_86.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 299,
    "discountPriceMad": 360,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "بورسلين"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Gris",
          "ar": "رمادي"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Grise 0232/GY | Best Mark",
      "ar": "ثريا بورسلين رمادي 0232/GY | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension Best Mark 0232/GY en porcelaine texturée grise à 299 DH pour salon et cuisine.",
      "ar": "ثريا Best Mark موديل 0232/GY من البورسلين الرمادي المزخرف بـ 299 درهم."
    }
  },
  {
    "id": "prod-c12-bk-6000k",
    "slug": "suspension-led-ronde-noire-6000k-c12-bk-6000k",
    "reference": "C12-BK-6000K",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Ronde Noire 6000K",
      "ar": "ثريا LED دائرية سوداء 6000K"
    },
    "shortDescription": {
      "fr": "Suspension LED circulaire noire lumière blanche 6000K.",
      "ar": "ثريا LED دائرية باللون الأسود وإضاءة بيضاء 6000K."
    },
    "detailedDescription": {
      "fr": "Plafonnier suspendu rond noir mat avec éclairage LED intégré 6000K idéal pour bureaux commerces et pièces de vie.",
      "ar": "ثريا معلقة دائرية باللون الأسود المطفي مع إضاءة LED مدمجة 6000K مثالية للمكاتب والمحلات."
    },
    "image": "/assets/products/img_87.jpg",
    "galleryImages": [
      "/assets/products/img_87.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K"
    ],
    "specs": [
      {
        "label": {
          "fr": "Forme",
          "ar": "الشكل"
        },
        "value": {
          "fr": "Ronde",
          "ar": "دائري"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Température",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "10 pièces",
          "ar": "10 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension LED Ronde Noire C12 6000K",
      "ar": "ثريا LED دائرية سوداء C12 6000K"
    },
    "seoDescription": {
      "fr": "Suspension LED ronde C12 noire 6000K sobre et performante pour éclairage moderne.",
      "ar": "ثريا LED دائرية C12 سوداء 6000K بتصميم أنيق وإضاءة قوية."
    }
  },
  {
    "id": "prod-20341-sn",
    "slug": "applique-murale-exterieure-haute-inox-sn-20341-sn",
    "reference": "20341-SN",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Extérieure Haute Inox (SN)",
      "ar": "مصباح جداري خارجي طويل ستانلس ستيل (SN)"
    },
    "shortDescription": {
      "fr": "Applique murale extérieure cylindrique longue en acier inoxydable.",
      "ar": "مصباح جداري خارجي أسطواني طويل من الستانلس ستيل."
    },
    "detailedDescription": {
      "fr": "Applique extérieure verticale en inox brossé (SN) avec long diffuseur opalin blanc idéale pour façades et piliers.",
      "ar": "مصباح جداري خارجي عمودي من الستانلس ستيل المصقول مع غطاء أبيض طويل مثالي للأعمدة والواجهات."
    },
    "image": "/assets/products/img_88.jpg",
    "galleryImages": [
      "/assets/products/img_88.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "ستانلس ستيل"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "8 pièces",
          "ar": "8 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Extérieure Inox 20341-SN | Design Cylindrique",
      "ar": "مصباح جداري ستانلس 20341-SN | تصميم أسطواني"
    },
    "seoDescription": {
      "fr": "Applique murale extérieure 20341-SN en acier inoxydable durable pour entrée et façade.",
      "ar": "مصباح جداري خارجي 20341-SN من الستانلس ستيل المتين للمداخل والواجهات."
    }
  },
  {
    "id": "prod-20128-0-45-ag-sv",
    "slug": "borne-exterieure-jardin-carree-gris-anthracite-0-45m-20128-0-45-ag-sv",
    "reference": "20128-0.45-AG-SV",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Carrée Gris Anthracite 0.45m",
      "ar": "عمود إضاءة خارجي للحدائق مربع رمادي 0.45 متر"
    },
    "shortDescription": {
      "fr": "Borne extérieure carrée moderne gris anthracite 45 cm.",
      "ar": "عمود إنارة خارجي مربع عصري باللون الرمادي الداكن 45 سم."
    },
    "detailedDescription": {
      "fr": "Potelet de jardin carré hauteur 0.45m finition gris anthracite avec diffuseur blanc carré au design architectural.",
      "ar": "عمود إضاءة خارجي للحديقة بتصميم مربع عصري بارتفاع 0.45 متر ولون رمادي داكن مع غطاء إضاءة أبيض."
    },
    "image": "/assets/products/img_89.jpg",
    "galleryImages": [
      "/assets/products/img_89.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.45M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "0.45 m",
          "ar": "0.45 متر"
        }
      },
      {
        "label": {
          "fr": "Forme",
          "ar": "الشكل"
        },
        "value": {
          "fr": "Carrée",
          "ar": "مربع"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Gris Anthracite",
          "ar": "رمادي داكن"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "6 pièces",
          "ar": "6 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin Carrée 0.45m 20128-(0,45)-AG-SV",
      "ar": "عمود حديقة مربع 0.45م 20128-(0,45)-AG-SV"
    },
    "seoDescription": {
      "fr": "Borne de jardin carrée 20128-(0,45)-AG-SV gris anthracite design moderne pour extérieur.",
      "ar": "عمود إضاءة حدائق مربع 20128-(0,45)-AG-SV رمادي بتصميم عصري."
    }
  },
  {
    "id": "prod-susp-barre-anneaux-bk",
    "slug": "suspension-lineaire-led-noire-2-anneaux-3000k-susp-barre-anneaux-bk",
    "reference": "SUSP-BARRE-ANNEAUX-BK",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Linéaire LED Noire & 2 Anneaux 3000K",
      "ar": "ثريا خطية LED سوداء مع حلقتين إضاءة 3000K"
    },
    "shortDescription": {
      "fr": "Lustre linéaire minimaliste noir avec barre LED et 2 anneaux 3000K.",
      "ar": "ثريا خطية عصرية سوداء بقضيب إضاءة LED وحلقتين مضيئتين 3000K."
    },
    "detailedDescription": {
      "fr": "Suspension design contemporain noir mat combinant une barre lumineuse LED et 2 anneaux suspendus câbles ajustables lumière chaude 3000K.",
      "ar": "ثريا عصرية فخمة باللون الأسود المطفي تجمع بين خط إضاءة LED وحلقتين بأسلاك قابلة للتعديل وإضاءة دافئة 3000K."
    },
    "image": "/assets/products/img_90.jpg",
    "galleryImages": [
      "/assets/products/img_90.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir Mat",
          "ar": "أسود مطفي"
        }
      },
      {
        "label": {
          "fr": "Température",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "3000K",
          "ar": "3000K دافئ"
        }
      },
      {
        "label": {
          "fr": "Câbles",
          "ar": "الأسلاك"
        },
        "value": {
          "fr": "Acier ajustables",
          "ar": "فولاذ قابل للتعديل"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Linéaire LED & 2 Anneaux Noire 3000K",
      "ar": "ثريا خطية LED وحلقتين سوداء 3000K"
    },
    "seoDescription": {
      "fr": "Suspension linéaire LED noire avec 2 anneaux lumineux 3000K idéale au-dessus d'une table à manger.",
      "ar": "ثريا خطية LED سوداء بحلقتين مضيئتين 3000K مثالية فوق مائدة الطعام."
    }
  },
  {
    "id": "prod-dp-12v-25a-300w",
    "slug": "transformateur-led-slim-12v-25a-300w-dp-12v-25a-300w",
    "reference": "DP-12V-25A-300W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 12V 25A 300W",
      "ar": "محول طاقة LED سليم 12 فولت 25 أمبير 300 واط"
    },
    "shortDescription": {
      "fr": "Alimentation LED haute puissance 12V DC 25A 300W.",
      "ar": "محول كهربائي LED عالي القدرة 12 فولت 25 أمبير 300 واط."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-300W-12V entrée 100-240V sortie 12V 25A puissance 300W avec boîtier ventilé norme CE.",
      "ar": "محول طاقة من Best Mark موديل DP-300W-12V دخل 100-240 فولت وخرج 12 فولت 25 أمبير بقوة 300 واط."
    },
    "image": "/assets/products/img_91.jpg",
    "galleryImages": [
      "/assets/products/img_91.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "300W 12V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القدرة"
        },
        "value": {
          "fr": "300W",
          "ar": "300 واط"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "الخرج"
        },
        "value": {
          "fr": "12V 25A",
          "ar": "12 فولت 25 أمبير"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "المعيار"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 12V 25A 300W | Best Mark",
      "ar": "محول LED 12 فولت 25 أمبير 300 واط | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 12V 25A 300W Best Mark puissante et fiable pour rubans LED.",
      "ar": "محول طاقة LED 12 فولت 25 أمبير 300 واط من Best Mark لشرائط الليد."
    }
  },
  {
    "id": "prod-ec-3",
    "slug": "suspension-cylindre-cristal-or-filigrane-5-tailles-ec-3",
    "reference": "EC-3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Cylindre Cristal & Or Filigrane (5 Tailles)",
      "ar": "ثريا أسطوانية كريستال وذهبي منقوش (5 مقاسات)"
    },
    "shortDescription": {
      "fr": "Suspension cylindrique en métal doré ajouré et cristal (D12 à D30cm).",
      "ar": "ثريا أسطوانية من المعدن الذهبي المنقوش والكريستال (من 12 إلى 30 سم)."
    },
    "detailedDescription": {
      "fr": "Suspension luxueuse EC 3 associant rangées de cristal taillé et bande centrale en métal doré ajouré disponible en 5 diamètres.",
      "ar": "ثريا فاخرة EC 3 تجمع بين صفوف الكريستال اللامع وشريط وسط من المعدن الذهبي المزخرف متوفرة بـ 5 مقاسات."
    },
    "image": "/assets/products/img_92.jpg",
    "galleryImages": [
      "/assets/products/img_92.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "D12",
      "D15",
      "D20",
      "D25",
      "D30"
    ],
    "specs": [
      {
        "label": {
          "fr": "Diamètres",
          "ar": "الأقطار"
        },
        "value": {
          "fr": "12 / 15 / 20 / 25 / 30 cm",
          "ar": "12 / 15 / 20 / 25 / 30 سم"
        }
      },
      {
        "label": {
          "fr": "Finition",
          "ar": "التشطيب"
        },
        "value": {
          "fr": "Or Ajouré & Cristal",
          "ar": "ذهبي منقوش وكريستال"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Cristal & Or EC 3 | Multi-Dimensions",
      "ar": "ثريا كريستال وذهبي EC 3 | عدة مقاسات"
    },
    "seoDescription": {
      "fr": "Suspension cylindrique luxe EC 3 en cristal et métal doré ajouré pour salon et entrée.",
      "ar": "ثريا أسطوانية فاخرة EC 3 من الكريستال والمعدن الذهبي المنقوش للصالون."
    }
  },
  {
    "id": "prod-xf101-60",
    "slug": "borne-exterieure-jardin-sanilum-e27-noir-gris-xf101-60",
    "reference": "XF101/60",
    "categoryId": "eclairage-led",
    "brandId": "brand-sanilum",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Sanilum E27 (Noir & Gris)",
      "ar": "عمود إضاءة خارجي للحدائق سانيلوم E27 (أسود ورمادي)"
    },
    "shortDescription": {
      "fr": "Poteau de jardin Sanilum XF101/60 douille E27 disponible en noir et gris.",
      "ar": "عمود إنارة خارجي سانيلوم XF101/60 بمقبس E27 متوفر باللون الأسود والرمادي."
    },
    "detailedDescription": {
      "fr": "Borne extérieure Sanilum hauteur 60 cm avec diffuseur à lamelles transparent douille E27 disponible en finition noir ou gris.",
      "ar": "عمود إضاءة خارجي من Sanilum بارتفاع 60 سم مع غطاء شفاف ذو حلقات ومقبس E27 متوفر باللون الأسود أو الرمادي."
    },
    "image": "/assets/products/img_94.jpg",
    "galleryImages": [
      "/assets/products/img_94.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Noir",
      "Gris"
    ],
    "specs": [
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "60 cm",
          "ar": "60 سم"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "Sanilum",
          "ar": "Sanilum"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "10 pièces",
          "ar": "10 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin Sanilum XF101/60 E27 | Noir & Gris",
      "ar": "عمود حديقة سانيلوم XF101/60 E27 | أسود ورمادي"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin Sanilum XF101/60 E27 élégante et robuste en noir ou gris.",
      "ar": "عمود إضاءة خارجي للحديقة Sanilum XF101/60 بمقبس E27 متوفر بالأسود والرمادي."
    }
  },
  {
    "id": "prod-6881-2-bk",
    "slug": "suspension-double-lanterne-vintage-noir-mat-6881-2-bk",
    "reference": "6881-2/BK",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Double Lanterne Vintage Noir Mat",
      "ar": "ثريا مزدوجة فانوس كلاسيكي أسود مطفي"
    },
    "shortDescription": {
      "fr": "Lustre suspendu 2 lanternes vintage finition noir mat douilles E27.",
      "ar": "ثريا معلقة بفانوسين كلاسيكيين باللون الأسود المطفي مقبس E27."
    },
    "detailedDescription": {
      "fr": "Suspension industrielle et vintage à 2 lanternes en métal noir mat et verre transparent avec chaînes solides 220-240V.",
      "ar": "ثريا كلاسيكية بفانوسين من المعدن الأسود المطفي والزجاج الشفاف وسلاسل تعليق متينة تعمل على 220-240 فولت."
    },
    "image": "/assets/products/img_95.jpg",
    "galleryImages": [
      "/assets/products/img_95.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "2×E27",
          "ar": "2×E27"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal & Verre",
          "ar": "معدن وزجاج"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Double Lanterne 6881-2/BK | Noir Mat",
      "ar": "ثريا فانوسين كلاسيكية 6881-2/BK | أسود مطفي"
    },
    "seoDescription": {
      "fr": "Suspension 2 lanternes vintage 6881-2/BK en métal noir mat idéale pour salon café et restaurant.",
      "ar": "ثريا بفانوسين 6881-2/BK باللون الأسود المطفي مثالية للصالون والمقاهي والمطاعم."
    }
  },
  {
    "id": "prod-dp-12v-8-3a-100w",
    "slug": "transformateur-led-slim-12v-8-3a-100w-dp-12v-8-3a-100w",
    "reference": "DP-12V-8.3A-100W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 12V 8.3A 100W",
      "ar": "محول طاقة LED سليم 12 فولت 8.3 أمبير 100 واط"
    },
    "shortDescription": {
      "fr": "Alimentation LED ventilée 12V DC 8.3A 100W format slim.",
      "ar": "محول كهربائي LED مهوى 12 فولت 8.3 أمبير 100 واط."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-100W-12V entrée 100-240V sortie 12V 8.3A puissance 100W avec grille de ventilation norme CE.",
      "ar": "محول طاقة من Best Mark موديل DP-100W-12V دخل 100-240 فولت وخرج 12 فولت 8.3 أمبير بقوة 100 واط."
    },
    "image": "/assets/products/img_96.jpg",
    "galleryImages": [
      "/assets/products/img_96.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "100W 12V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القدرة"
        },
        "value": {
          "fr": "100W",
          "ar": "100 واط"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "الخرج"
        },
        "value": {
          "fr": "12V 8.3A",
          "ar": "12 فولت 8.3 أمبير"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "المعيار"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "150 pièces",
          "ar": "150 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 12V 8.3A 100W | Best Mark",
      "ar": "محول LED 12 فولت 8.3 أمبير 100 واط | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 12V 8.3A 100W Best Mark fiable et ventilée pour rubans LED.",
      "ar": "محول طاقة LED 12 فولت 8.3 أمبير 100 واط من Best Mark لشرائط الليد."
    }
  },
  {
    "id": "prod-20353-1-00-bk",
    "slug": "borne-exterieure-jardin-lamelles-1-00m-noire-20353-1-00-bk",
    "reference": "20353-1.00-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Lamelles 1.00m Noire",
      "ar": "عمود إضاءة خارجي للحدائق بحلقات 1.00 متر أسود"
    },
    "shortDescription": {
      "fr": "Borne extérieure de jardin à lamelles hauteur 1 mètre finition noire.",
      "ar": "عمود إنارة خارجي للحديقة بحلقات حجب التوهج 1 متر أسود."
    },
    "detailedDescription": {
      "fr": "Potelet d'éclairage extérieur hauteur 1.00m en métal noir avec diffuseur à lamelles idéal pour allées et jardins.",
      "ar": "عمود إضاءة خارجي بارتفاع 1.00 متر باللون الأسود مع حلقات معدنية مثالي للممرات والحدائق."
    },
    "image": "/assets/products/img_97.jpg",
    "galleryImages": [
      "/assets/products/img_97.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 متر"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "6 pièces",
          "ar": "6 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 1.00m Noire 20353(1,00)-BK",
      "ar": "عمود حديقة 1.00م أسود 20353(1,00)-BK"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin 20353(1,00)-BK hauteur 1m noire robuste pour éclairage extérieur.",
      "ar": "عمود إضاءة خارجي للحديقة 20353(1,00)-BK بارتفاع متر واحد باللون الأسود."
    }
  },
  {
    "id": "prod-20354-bk",
    "slug": "applique-murale-exterieure-boule-noire-20354-bk",
    "reference": "20354-BK",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Extérieure Boule Noire",
      "ar": "مصباح جداري خارجي كرة بيضاء ساق أسود"
    },
    "shortDescription": {
      "fr": "Applique murale extérieure noire avec globe opalin blanc.",
      "ar": "مصباح جداري خارجي باللون الأسود مع كرة إضاءة بيضاء."
    },
    "detailedDescription": {
      "fr": "Applique extérieure en métal noir mat surmontée d'une sphère blanche diffusante résistante aux intempéries.",
      "ar": "مصباح جداري خارجي من المعدن الأسود المطفي مع كرة بيضاء موزعة للضوء مقاوم للعوامل الجوية."
    },
    "image": "/assets/products/img_98.jpg",
    "galleryImages": [
      "/assets/products/img_98.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "أسود وأبيض"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "الغطاء"
        },
        "value": {
          "fr": "Globe blanc",
          "ar": "كرة بيضاء"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "4 pièces",
          "ar": "4 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Boule Noire 20354-BK",
      "ar": "مصباح جداري كرة سوداء 20354-BK"
    },
    "seoDescription": {
      "fr": "Applique murale extérieure 20354-BK noire avec globe blanc pour façade et jardin.",
      "ar": "مصباح جداري خارجي 20354-BK باللون الأسود وكرة بيضاء للواجهات والحدائق."
    }
  },
  {
    "id": "prod-b1-bk-wh",
    "slug": "lampe-de-table-sculpturale-platre-noire-blanche-b1-bk-wh",
    "reference": "B1-BK+WH",
    "categoryId": "lampes-bureau-table",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Table Sculpturale Plâtre Noire & Blanche",
      "ar": "مصباح طاولة فني من الجبس الأسود والأبيض"
    },
    "shortDescription": {
      "fr": "Lampe sculpturale artisanale en plâtre texturé noir et blanc globe G9.",
      "ar": "مصباح طاولة فني بقاعدة جبس أسود وأبيض وكرة زجاجية G9."
    },
    "detailedDescription": {
      "fr": "Lampe décorative Best Mark B1-BK+WH fabriquée en plâtre à texture artistique noir et blanc avec boule lumineuse G9.",
      "ar": "مصباح ديكور من Best Mark موديل B1-BK+WH مصنوع من الجبس الفني باللونين الأسود والأبيض مع كرة مضيئة G9."
    },
    "image": "/assets/products/img_99.jpg",
    "galleryImages": [
      "/assets/products/img_99.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Plâtre (Bourdonel)",
          "ar": "جبس فني"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "G9",
          "ar": "G9"
        }
      },
      {
        "label": {
          "fr": "Dimensions",
          "ar": "الأبعاد"
        },
        "value": {
          "fr": "18×12×16 cm",
          "ar": "18×12×16 سم"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe Sculpturale Plâtre Noir & Blanc B1-BK+WH | Best Mark",
      "ar": "مصباح طاولة فني أسود وأبيض B1-BK+WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Lampe sculpturale Best Mark B1-BK+WH en plâtre texturé noir et blanc pour décoration moderne.",
      "ar": "مصباح طاولة فني B1-BK+WH من Best Mark بالأسود والأبيض للديكور العصري."
    }
  },
  {
    "id": "prod-mx-5066-3000k-gy",
    "slug": "applique-murale-up-down-led-ip65-grise-3000k-mx-5066-3000k-gy",
    "reference": "MX-5066/3000K-GY",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Grise 3000K",
      "ar": "مصباح جداري مزدوج الإضاءة LED IP65 رمادي 3000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down grise lumière chaude 3000K IP65.",
      "ar": "مصباح جداري عصري بإضاءة للأعلى والأسفل رمادي دافئ 3000K مقاوم للماء IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED étanche IP65 finition grise diffusant un faisceau lumineux chaud 3000K haut et bas AC 85-265V.",
      "ar": "مصباح جداري LED مقاوم للماء IP65 باللون الرمادي يوزع إضاءة دافئة 3000K للأعلى والأسفل ويعمل على 85-265 فولت."
    },
    "image": "/assets/products/img_100.jpg",
    "galleryImages": [
      "/assets/products/img_100.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3000K Gris"
    ],
    "specs": [
      {
        "label": {
          "fr": "Tension",
          "ar": "الجهد"
        },
        "value": {
          "fr": "85-265V",
          "ar": "85-265 فولت"
        }
      },
      {
        "label": {
          "fr": "Couleur lumière",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "3000K",
          "ar": "3000K دافئ"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "الحماية"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "20 pièces",
          "ar": "20 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Grise 3000K MX-5066",
      "ar": "مصباح جداري LED مزدوج رمادي 3000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale Best Mark MX-5066 grise IP65 3000K pour façade mur et terrasse.",
      "ar": "مصباح جداري عصري من Best Mark موديل MX-5066 رمادي IP65 3000K للواجهات والشرفات."
    }
  },
  {
    "id": "prod-dp-12v-33-3a-400w",
    "slug": "transformateur-led-slim-12v-33-3a-400w-dp-12v-33-3a-400w",
    "reference": "DP-12V-33.3A-400W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 12V 33.3A 400W",
      "ar": "محول طاقة LED سليم 12 فولت 33.3 أمبير 400 واط"
    },
    "shortDescription": {
      "fr": "Alimentation LED très haute puissance 12V DC 33.3A 400W.",
      "ar": "محول كهربائي LED عالي القدرة 12 فولت 33.3 أمبير 400 واط."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-400W-12V entrée 175-265V sortie 12V 33.3A puissance 400W avec châssis aluminium ventilé.",
      "ar": "محول طاقة من Best Mark موديل DP-400W-12V دخل 175-265 فولت وخرج 12 فولت 33.3 أمبير بقوة 400 واط."
    },
    "image": "/assets/products/img_101.jpg",
    "galleryImages": [
      "/assets/products/img_101.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "400W 12V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القدرة"
        },
        "value": {
          "fr": "400W",
          "ar": "400 واط"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "الخرج"
        },
        "value": {
          "fr": "12V 33.3A",
          "ar": "12 فولت 33.3 أمبير"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "المعيار"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "80 pièces",
          "ar": "80 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 12V 33.3A 400W | Best Mark",
      "ar": "محول LED 12 فولت 33.3 أمبير 400 واط | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 12V 33.3A 400W Best Mark haute puissance pour installations professionnelles.",
      "ar": "محول طاقة LED 12 فولت 33.3 أمبير 400 واط من Best Mark للمشاريع الكبيرة."
    }
  },
  {
    "id": "prod-20353-1-00-sn",
    "slug": "borne-exterieure-jardin-lamelles-1-00m-inox-sn-20353-1-00-sn",
    "reference": "20353-1.00-SN",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Lamelles 1.00m Inox (SN)",
      "ar": "عمود إضاءة خارجي للحدائق بحلقات 1.00 متر ستانلس ستيل"
    },
    "shortDescription": {
      "fr": "Borne extérieure de jardin à lamelles 1 mètre en acier inoxydable.",
      "ar": "عمود إنارة خارجي للحديقة بحلقات حجب التوهج 1 متر ستانلس ستيل."
    },
    "detailedDescription": {
      "fr": "Potelet d'éclairage extérieur hauteur 1.00m en inox brossé (SN) avec diffuseur à lamelles anti-éblouissement.",
      "ar": "عمود إضاءة خارجي بارتفاع 1.00 متر من الستانلس ستيل المصقول مع حلقات معدنية مانعة للتوهج."
    },
    "image": "/assets/products/img_102.jpg",
    "galleryImages": [
      "/assets/products/img_102.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 متر"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "ستانلس ستيل"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "6 pièces",
          "ar": "6 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin 1.00m Inox 20353(1,00)-SN",
      "ar": "عمود حديقة 1.00م ستانلس 20353(1,00)-SN"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin 20353(1,00)-SN en inox hauteur 1m pour allées et jardins.",
      "ar": "عمود إضاءة خارجي للحديقة 20353(1,00)-SN من الستانلس ستيل بارتفاع متر واحد."
    }
  },
  {
    "id": "prod-qd-6-wh-pvc",
    "slug": "support-spot-encastrable-carre-pvc-blanc-qd-6-wh-pvc",
    "reference": "QD-6-WH-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carré PVC Blanc",
      "ar": "هيكل سبوت غاطس مربع PVC أبيض"
    },
    "shortDescription": {
      "fr": "Support spot carré orientable en PVC blanc mat.",
      "ar": "هيكل سبوت مربع قابل للتوجيه من الـ PVC الأبيض المطفي."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable carré QD-6 en PVC blanc mat léger et durable avec anneau orientable.",
      "ar": "هيكل سبوت غاطس مربع QD-6 من الـ PVC الأبيض المطفي خفيف ومتين مع حلقة قابلة للتوجيه."
    },
    "image": "/assets/products/img_103.jpg",
    "galleryImages": [
      "/assets/products/img_103.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc",
          "ar": "أبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carré PVC Blanc QD-6",
      "ar": "هيكل سبوت مربع PVC أبيض QD-6"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carré QD-6 en PVC blanc pratique et économique pour faux plafond.",
      "ar": "هيكل سبوت غاطس مربع QD-6 من الـ PVC الأبيض عملي واقتصادي للأسقف المعلقة."
    }
  },
  {
    "id": "prod-9838-1-bk",
    "slug": "suspension-cage-metallique-noire-cone-blanc-9838-1-bk",
    "reference": "9838/1-BK",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Cage Métallique Noire Cône Blanc",
      "ar": "ثريا معلقة قفص معدني أسود ومخروط أبيض"
    },
    "shortDescription": {
      "fr": "Suspension cage filaire noire avec abat-jour conique intérieur blanc.",
      "ar": "ثريا معلقة بتصميم قفص معدني أسود وغطاء مخروطي أبيض داخلي."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu design industriel chic en fil d'acier noir formant une cage géométrique autour d'un cône blanc.",
      "ar": "ثريا معلقة بتصميم عصري أنيق من الأسلاك المعدنية السوداء تحيط بمخروط أبيض لإضاءة مريحة."
    },
    "image": "/assets/products/img_104.jpg",
    "galleryImages": [
      "/assets/products/img_104.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "أسود وأبيض"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal",
          "ar": "معدن"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "1 pièce",
          "ar": "1 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Cage Métallique Noire 9838/1-BK",
      "ar": "ثريا قفص معدني أسود 9838/1-BK"
    },
    "seoDescription": {
      "fr": "Suspension cage filaire noire 9838/1-BK au style moderne pour cuisine salle à manger et café.",
      "ar": "ثريا قفص معدني أسود 9838/1-BK بتصميم عصري للمطبخ ومائدة الطعام والمقاهي."
    }
  },
  {
    "id": "prod-0145-wh",
    "slug": "suspension-porcelaine-texturee-blanche-organique-e27-0145-wh",
    "reference": "0145/WH",
    "categoryId": "suspensions-modernes",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Porcelaine Texturée Blanche Organique E27",
      "ar": "ثريا معلقة بورسلين مزخرف أبيض تصميم مموج E27"
    },
    "shortDescription": {
      "fr": "Suspension sculpturale en porcelaine texturée blanche forme ondulée E27.",
      "ar": "ثريا عصرية من البورسلين الأبيض المزخرف بتصميم مموج مقبس E27."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu Best Mark 0145/WH en porcelaine blanche à texture organique et silhouette naturelle évasée.",
      "ar": "ثريا معلقة من Best Mark موديل 0145/WH من البورسلين الأبيض المزخرف بشكل انسيابي مستوحى من الطبيعة."
    },
    "image": "/assets/products/img_105.jpg",
    "galleryImages": [
      "/assets/products/img_105.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Porcelaine",
          "ar": "بورسلين"
        }
      },
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc",
          "ar": "أبيض"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Porcelaine Blanche 0145/WH | Best Mark",
      "ar": "ثريا بورسلين أبيض 0145/WH | Best Mark"
    },
    "seoDescription": {
      "fr": "Suspension design Best Mark 0145/WH en porcelaine blanche texturée avec douille E27.",
      "ar": "ثريا عصرية من Best Mark موديل 0145/WH من البورسلين الأبيض المزخرف بمقبس E27."
    }
  },
  {
    "id": "prod-20355-1-00-bk",
    "slug": "borne-exterieure-jardin-boule-1-00m-noire-20355-1-00-bk",
    "reference": "20355-1.00-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Boule 1.00m Noire",
      "ar": "عمود إضاءة خارجي للحدائق كرة بيضاء 1.00 متر أسود"
    },
    "shortDescription": {
      "fr": "Borne de jardin hauteur 1 mètre mât noir et globe opalin blanc.",
      "ar": "عمود إنارة للحديقة بارتفاع 1 متر بساق أسود وكرة بيضاء."
    },
    "detailedDescription": {
      "fr": "Potelet d'éclairage extérieur hauteur 1.00m en métal noir avec grand globe blanc opalin idéal pour allées et jardins.",
      "ar": "عمود إضاءة خارجي بارتفاع 1.00 متر من المعدن الأسود مع كرة بيضاء مثالي للممرات والحدائق."
    },
    "image": "/assets/products/img_106.jpg",
    "galleryImages": [
      "/assets/products/img_106.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "1.00M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "1.00 m",
          "ar": "1.00 متر"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "أسود وأبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "4 pièces",
          "ar": "4 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin Boule 1.00m 20355-(1,00)-BK",
      "ar": "عمود حديقة كرة بيضاء 1.00م 20355-(1,00)-BK"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin 20355-(1,00)-BK hauteur 1m noire avec globe blanc.",
      "ar": "عمود إضاءة خارجي للحديقة 20355-(1,00)-BK بارتفاع 1 متر أسود بكرة بيضاء."
    }
  },
  {
    "id": "prod-qd-5-bk-gold",
    "slug": "support-spot-encastrable-carre-pvc-noir-or-uv-qd-5-bk-gold",
    "reference": "QD-5-BK-GOLD",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carré PVC Noir & Or UV",
      "ar": "هيكل سبوت غاطس مربع PVC أسود وذهبي لامع"
    },
    "shortDescription": {
      "fr": "Support spot carré PVC noir avec réflecteur intérieur doré UV.",
      "ar": "هيكل سبوت مربع PVC أسود مع عاكس داخلي ذهبي لامع."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable carré QD-5 en PVC noir mat doté d'un réflecteur doré UV brillant pour un éclairage élégant.",
      "ar": "هيكل سبوت غاطس مربع QD-5 من الـ PVC الأسود المطفي مع عاكس داخلي ذهبي لامع لإضاءة راقية."
    },
    "image": "/assets/products/img_107.jpg",
    "galleryImages": [
      "/assets/products/img_107.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Or UV",
          "ar": "أسود وذهبي"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carré Noir & Or UV QD-5",
      "ar": "هيكل سبوت مربع أسود وذهبي QD-5"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carré QD-5 noir et or UV en PVC design moderne et économique.",
      "ar": "هيكل سبوت غاطس مربع QD-5 أسود وذهبي من الـ PVC بتصميم عصري واقتصادي."
    }
  },
  {
    "id": "prod-qd-2-bk-pvc",
    "slug": "support-spot-encastrable-rond-double-anneau-pvc-noir-qd-2-bk-pvc",
    "reference": "QD-2-BK-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Double Anneau PVC Noir",
      "ar": "هيكل سبوت غاطس دائري بحلقة مزدوجة PVC أسود"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC noir double anneau orientable.",
      "ar": "هيكل سبوت دائري PVC أسود بحلقة مزدوجة قابلة للتوجيه."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond QD-2 en PVC noir mat avec double bague intérieure orientable et clips orange robustes.",
      "ar": "هيكل سبوت غاطس دائري QD-2 من الـ PVC الأسود المطفي بحلقة داخلية مزدوجة قابلة للتوجيه ومشابك تثبيت قوية."
    },
    "image": "/assets/products/img_108.jpg",
    "galleryImages": [
      "/assets/products/img_108.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir QD-2",
      "ar": "هيكل سبوت دائري PVC أسود QD-2"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond QD-2 en PVC noir orientable pratique et économique.",
      "ar": "هيكل سبوت غاطس دائري QD-2 من الـ PVC الأسود قابل للتوجيه واقتصادي."
    }
  },
  {
    "id": "prod-lustre-cristal-01",
    "slug": "lustre-cascade-cristal-led-blanc-emeraude-lustre-cristal-01",
    "reference": "LUSTRE-CRISTAL-01",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lustre Cascade Cristal LED Blanc & Émeraude",
      "ar": "ثريا كريستال شلال LED أبيض وأخضر زمردي"
    },
    "shortDescription": {
      "fr": "Lustre cascade design avec cristaux transparents et vert émeraude.",
      "ar": "ثريا شلال فاخرة بكريستال شفاف وأخضر زمردي."
    },
    "detailedDescription": {
      "fr": "Suspension moderne en cascade avec base chromée LED intégrée et pampilles en cristal taillé blanc et émeraude idéale pour salons et escaliers.",
      "ar": "ثريا عصرية بتصميم شلال وقاعدة كروم بإضاءة LED مدمجة مع أحجار كريستال بيضاء وخضراء زمردية مثالية للصالونات والسلالم."
    },
    "image": "/assets/products/img_01.jpg",
    "galleryImages": [
      "/assets/products/img_01.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Éclairage",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "LED intégré",
          "ar": "LED مدمج"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Chrome, Cristal Blanc & Vert",
          "ar": "كروم، كريستال أبيض وأخضر"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lustre Cascade Cristal LED Moderne | Éclairage Salon",
      "ar": "ثريا كريستال شلال LED عصرية | إنارة الصالون"
    },
    "seoDescription": {
      "fr": "Découvrez ce lustre cascade en cristal blanc et émeraude avec éclairage LED intégré pour un salon élégant.",
      "ar": "اكتشف ثريا الشلال الكريستال باللون الأبيض والأخضر الزمردي مع إضاءة LED مدمجة لأناقة صالونك."
    }
  },
  {
    "id": "prod-6202-w-bg",
    "slug": "applique-murale-exterieure-vintage-dore-antique-6202-w-bg",
    "reference": "6202/W-BG",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Extérieure Vintage Doré Antique",
      "ar": "مصباح جداري خارجي كلاسيكي ذهبي عتيق"
    },
    "shortDescription": {
      "fr": "Applique murale style lanterne vintage finition or antique.",
      "ar": "مصباح جداري بتصميم فانوس كلاسيكي بلون ذهبي عتيق."
    },
    "detailedDescription": {
      "fr": "Applique murale extérieure robuste au design lanterne feuille et cage métallique idéale pour façades jardins et terrasses.",
      "ar": "مصباح جداري خارجي متين بتصميم فانوس كلاسيكي وقفص معدني مثالي للواجهات والحدائق والشرفات."
    },
    "image": "/assets/products/img_02.jpg",
    "galleryImages": [
      "/assets/products/img_02.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 250,
    "discountPriceMad": 300,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Finition",
          "ar": "التشطيب"
        },
        "value": {
          "fr": "Doré Antique",
          "ar": "ذهبي عتيق"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "12 pièces",
          "ar": "12 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Vintage 6202/W-BG | Éclairage Extérieur",
      "ar": "مصباح جداري كلاسيكي 6202/W-BG | إنارة خارجية"
    },
    "seoDescription": {
      "fr": "Applique murale extérieure vintage 6202/W-BG en doré antique robuste et élégante pour façade et jardin.",
      "ar": "مصباح جداري خارجي كلاسيكي 6202/W-BG باللون الذهبي العتيق متين وأنيق للواجهات والحدائق."
    }
  },
  {
    "id": "prod-20bg-1-200w",
    "slug": "alimentation-rail-magnetique-200w-lux-20bg-1-200w",
    "reference": "20BG-1-200W",
    "categoryId": "materiel-electrique",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Alimentation Rail Magnétique 200W LUX",
      "ar": "محول طاقة للسكة المغناطيسية 200 واط LUX"
    },
    "shortDescription": {
      "fr": "Power supply 200W pour système de rail magnétique LED.",
      "ar": "محول كهربائي بقوة 200 واط لأنظمة السكة المغناطيسية LED."
    },
    "detailedDescription": {
      "fr": "Alimentation encastrable pour rail magnétique 220-240V puissance max 200W avec protection intégrée norme CE.",
      "ar": "محول طاقة مدمج للسكة المغناطيسية يعمل على 220-240 فولت بقوة قصوى 200 واط ومعيار الجودة CE."
    },
    "image": "/assets/products/img_03.jpg",
    "galleryImages": [
      "/assets/products/img_03.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1,
    "discountPriceMad": null,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "200W"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القوة"
        },
        "value": {
          "fr": "200W",
          "ar": "200 واط"
        }
      },
      {
        "label": {
          "fr": "Tension",
          "ar": "الجهد"
        },
        "value": {
          "fr": "220-240V",
          "ar": "220-240 فولت"
        }
      },
      {
        "label": {
          "fr": "Indice",
          "ar": "الحماية"
        },
        "value": {
          "fr": "IP20",
          "ar": "IP20"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "المعيار"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Alimentation Rail Magnétique 200W 20BG-1 | LUX",
      "ar": "محول سكة مغناطيسية 200 واط 20BG-1 | LUX"
    },
    "seoDescription": {
      "fr": "Achetez votre alimentation 200W 20BG-1 pour rail magnétique LED haute performance au meilleur prix.",
      "ar": "احصل على محول الطاقة 200 واط 20BG-1 للسكة المغناطيسية بأعلى جودة وأفضل ثمن."
    }
  },
  {
    "id": "prod-sbt-101-wh",
    "slug": "support-spot-encastrable-carre-aluminium-blanc-sbt-101-wh",
    "reference": "SBT-101-WH",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carré Aluminium Blanc",
      "ar": "هيكل سبوت غاطس مربع ألومنيوم أبيض"
    },
    "shortDescription": {
      "fr": "Support spot carré orientable en aluminium blanc.",
      "ar": "هيكل سبوت مربع قابل للتوجيه من الألومنيوم الأبيض."
    },
    "detailedDescription": {
      "fr": "Support de spot encastrable 1 tête en aluminium blanc durable et résistant avec ressorts de fixation.",
      "ar": "هيكل سبوت غاطس بفتحة واحدة مصنوع من الألومنيوم الأبيض المتين مع مشابك تثبيت قوية."
    },
    "image": "/assets/products/img_04.jpg",
    "galleryImages": [
      "/assets/products/img_04.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 55,
    "discountPriceMad": 70,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc",
          "ar": "أبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "50 pièces",
          "ar": "50 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carré Aluminium Blanc SBT 101",
      "ar": "هيكل سبوت مربع ألومنيوم أبيض SBT 101"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carré en aluminium blanc SBT 101 orientable et robuste pour faux plafond.",
      "ar": "هيكل سبوت غاطس مربع من الألومنيوم الأبيض SBT 101 عملي ومتين للأسقف المعلقة."
    }
  },
  {
    "id": "prod-bm-app-chg-g",
    "slug": "applique-murale-moderne-led-chargeur-sans-fil-usb-spot-gauche-bm-app-chg-g",
    "reference": "BM-APP-CHG-G",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Moderne LED Chargeur Sans Fil & USB (Spot Gauche)",
      "ar": "مصباح جداري عصري LED مع شاحن لاسلكي وUSB (سبوت يسار)"
    },
    "shortDescription": {
      "fr": "Applique murale noir mat avec chargeur sans fil port USB et spot orientable.",
      "ar": "مصباح جداري أسود مطفي مع شاحن لاسلكي ومنفذ USB وسبوت موجه."
    },
    "detailedDescription": {
      "fr": "Applique murale multifonction de chevet noir mat équipée d'un chargeur induction sans fil port USB commandes tactiles et spot LED orientable à gauche.",
      "ar": "مصباح جداري عصري لغرف النوم باللون الأسود المطفي مزود بشاحن لاسلكي ومنفذ USB وأزرار تحكم وسبوت LED موجه على اليسار."
    },
    "image": "/assets/products/img_05.jpg",
    "galleryImages": [
      "/assets/products/img_05.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 380,
    "discountPriceMad": 450,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Spot Gauche"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir Mat",
          "ar": "أسود مطفي"
        }
      },
      {
        "label": {
          "fr": "Tension",
          "ar": "الجهد"
        },
        "value": {
          "fr": "220-240V",
          "ar": "220-240 فولت"
        }
      },
      {
        "label": {
          "fr": "Options",
          "ar": "المزايا"
        },
        "value": {
          "fr": "Chargeur sans fil, USB, Tactile",
          "ar": "شاحن لاسلكي، USB، تحكم لمسي"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale LED Chargeur Sans Fil & USB | Best Mark",
      "ar": "مصباح جداري LED بشاحن لاسلكي وUSB | Best Mark"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark avec chargeur sans fil port USB et spot LED idéale pour chambre et hôtel.",
      "ar": "مصباح جداري عصري من Best Mark بشاحن لاسلكي ومنفذ USB مثالي لغرف النوم والفنادق."
    }
  },
  {
    "id": "prod-833-2",
    "slug": "suspension-moderne-doree-2-boules-verre-opalin-833-2",
    "reference": "833/2",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Moderne Dorée 2 Boules Verre Opalin",
      "ar": "ثريا عصرية ذهبية بكرتين من الزجاج الأبيض"
    },
    "shortDescription": {
      "fr": "Suspension élégante finition dorée avec 2 globes en verre blanc.",
      "ar": "ثريا معلقة أنيقة باللون الذهبي مع كرتين زجاجيتين."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu design minimaliste en métal doré brossé et deux diffuseurs sphériques en verre opalin offrant une lumière douce.",
      "ar": "ثريا معلقة بتصميم عصري بسيط من المعدن الذهبي وكرتين من الزجاج المثلج لإضاءة دافئة ومريحة."
    },
    "image": "/assets/products/img_06.jpg",
    "galleryImages": [
      "/assets/products/img_06.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 280,
    "discountPriceMad": 340,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Doré",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "الغطاء"
        },
        "value": {
          "fr": "Verre opalin",
          "ar": "زجاج مثلج"
        }
      },
      {
        "label": {
          "fr": "Nombre de lampes",
          "ar": "عدد المصابيح"
        },
        "value": {
          "fr": "2",
          "ar": "2"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Dorée 2 Boules Verre 833/2 | Luminaire Moderne",
      "ar": "ثريا ذهبية كرتين زجاج 833/2 | إضاءة عصرية"
    },
    "seoDescription": {
      "fr": "Apportez une touche raffinée à votre chambre ou salon avec cette suspension dorée à 2 boules en verre.",
      "ar": "أضف لمسة راقية لغرفتك مع هذه الثريا الذهبية العصرية ذات الكرتين الزجاجيتين."
    }
  },
  {
    "id": "prod-a01-bk",
    "slug": "support-spot-encastrable-rond-aluminium-noir-a01-bk",
    "reference": "A01-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Aluminium Noir",
      "ar": "هيكل سبوت غاطس دائري ألومنيوم أسود"
    },
    "shortDescription": {
      "fr": "Support spot rond en aluminium finition noir et chrome.",
      "ar": "هيكل سبوت دائري من الألومنيوم باللون الأسود والكروم."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond élégant A01 finition noire avec anneau intérieur chromé et clips de fixation solides.",
      "ar": "هيكل سبوت دائري غاطس A01 باللون الأسود مع حلقة داخلية كروم ومشابك تثبيت قوية."
    },
    "image": "/assets/products/img_07.jpg",
    "galleryImages": [
      "/assets/products/img_07.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 12,
    "discountPriceMad": 15,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir / Chrome",
          "ar": "أسود وكروم"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Encastrable Rond Noir A01 | Aluminium",
      "ar": "هيكل سبوت دائري أسود A01 | ألومنيوم"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond A01 en aluminium noir résistant et design moderne pour plafonds.",
      "ar": "هيكل سبوت دائري غاطس A01 من الألومنيوم الأسود بتصميم عصري ومتين للأسقف."
    }
  },
  {
    "id": "prod-857-3",
    "slug": "suspension-moderne-doree-3-boules-verre-opalin-857-3",
    "reference": "857/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Moderne Dorée 3 Boules Verre Opalin",
      "ar": "ثريا عصرية ذهبية بـ 3 كرات زجاجية"
    },
    "shortDescription": {
      "fr": "Suspension dorée design contemporain à 3 globes en verre opalin.",
      "ar": "ثريا ذهبية بتصميم عصري و3 كرات زجاجية بيضاء."
    },
    "detailedDescription": {
      "fr": "Lustre suspendu doré à 3 sphères en verre dépoli offrant un éclairage chaleureux parfait pour chambre ou salon.",
      "ar": "ثريا معلقة ذهبية بـ 3 كرات من الزجاج المثلج تمنح إضاءة دافئة مثالية لغرف النوم والصالونات."
    },
    "image": "/assets/products/img_08.jpg",
    "galleryImages": [
      "/assets/products/img_08.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 350,
    "discountPriceMad": 420,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Doré",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal & Verre",
          "ar": "معدن وزجاج"
        }
      },
      {
        "label": {
          "fr": "Nombre de lampes",
          "ar": "عدد المصابيح"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Dorée 3 Boules Verre 857/3 | Éclairage Design",
      "ar": "ثريا ذهبية 3 كرات زجاج 857/3 | إنارة عصرية"
    },
    "seoDescription": {
      "fr": "Suspension moderne 857/3 finition dorée avec 3 globes en verre pour une décoration intérieure élégante.",
      "ar": "ثريا عصرية 857/3 باللون الذهبي مع 3 كرات زجاجية لديكور داخلي أنيق."
    }
  },
  {
    "id": "prod-mg-48v-200w",
    "slug": "transformateur-led-driver-48v-200w-rail-magnetique-mg-48v-200w",
    "reference": "MG-48V/200W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Driver 48V 200W Rail Magnétique",
      "ar": "محول LED درايفر 48 فولت 200 واط للسكة المغناطيسية"
    },
    "shortDescription": {
      "fr": "Driver LED 48V DC 200W 4A pour système rail magnétique.",
      "ar": "محول طاقة LED 48 فولت 200 واط 4 أمبير للسكة المغناطيسية."
    },
    "detailedDescription": {
      "fr": "Alimentation Best Mark modèle 48V 200W conçue pour rails magnétiques entrée 185-265V sortie 48V DC 4A.",
      "ar": "محول LED من Best Mark بقدرة 200 واط وجهد 48 فولت مصمم لأنظمة السكة المغناطيسية."
    },
    "image": "/assets/products/img_09.jpg",
    "galleryImages": [
      "/assets/products/img_09.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 180,
    "discountPriceMad": 220,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "48V 200W"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القدرة"
        },
        "value": {
          "fr": "200W",
          "ar": "200 واط"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "الخرج"
        },
        "value": {
          "fr": "48V DC 4A",
          "ar": "48 فولت 4 أمبير"
        }
      },
      {
        "label": {
          "fr": "Entrée",
          "ar": "الدخل"
        },
        "value": {
          "fr": "185-265V",
          "ar": "185-265 فولت"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "LED Driver 48V 200W MG-48V/200W | Best Mark",
      "ar": "محول LED درايفر 48 فولت 200 واط | Best Mark"
    },
    "seoDescription": {
      "fr": "LED Driver 48V 200W haute fiabilité pour rail magnétique Best Mark disponible au Maroc.",
      "ar": "محول LED درايفر 48 فولت 200 واط عالي الكفاءة للسكة المغناطيسية متوفر الآن."
    }
  },
  {
    "id": "prod-811c",
    "slug": "lampe-de-bureau-articulee-e27-4-couleurs-811c",
    "reference": "811C",
    "categoryId": "lampes-bureau-table",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Bureau Articulée E27 (4 Couleurs)",
      "ar": "مصباح مكتب مفصلي قابل للتعديل E27 (4 ألوان)"
    },
    "shortDescription": {
      "fr": "Lampe de bureau à bras articulé réglable douille E27 base stable.",
      "ar": "مصباح مكتب بذراع مفصلي قابل للتعديل وقاعدة ثابتة."
    },
    "detailedDescription": {
      "fr": "Lampe de table pratique avec bras articulé orientable base stable interrupteur sur câble et douille standard E27 disponible en 4 couleurs.",
      "ar": "مصباح مكتب وطاولة عملي بذراع متحرك وقاعدة ثابتة مع مفتاح تشغيل على السلك ومقبس E27 متوفر بـ 4 ألوان."
    },
    "image": "/assets/products/img_10.jpg",
    "galleryImages": [
      "/assets/products/img_10.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 180,
    "discountPriceMad": 220,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Blanc",
      "Noir",
      "Rose",
      "Rouge"
    ],
    "specs": [
      {
        "label": {
          "fr": "Douille",
          "ar": "المقبس"
        },
        "value": {
          "fr": "E27",
          "ar": "E27"
        }
      },
      {
        "label": {
          "fr": "Bras",
          "ar": "الذراع"
        },
        "value": {
          "fr": "Articulé réglable",
          "ar": "مفصلي قابل للتعديل"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "12 pièces",
          "ar": "12 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe de Bureau Articulée E27 811C | 4 Couleurs",
      "ar": "مصباح مكتب مفصلي E27 موديل 811C | 4 ألوان"
    },
    "seoDescription": {
      "fr": "Lampe de bureau articulée 811C avec douille E27 et base stable idéale pour étude et travail.",
      "ar": "مصباح مكتب مفصلي 811C عملي بقاعدة ثابتة ومقبس E27 مثالي للدراسة والعمل."
    }
  },
  {
    "id": "prod-a01-wh",
    "slug": "support-spot-encastrable-rond-aluminium-chrome-blanc-a01-wh",
    "reference": "A01-WH",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Aluminium Chrome/Blanc",
      "ar": "هيكل سبوت غاطس دائري ألومنيوم كروم وأبيض"
    },
    "shortDescription": {
      "fr": "Support spot rond en aluminium finition argent et chrome.",
      "ar": "هيكل سبوت دائري من الألومنيوم بلون فضي وكروم."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond A01 finition argentée chromée avec ressorts de fixation robustes.",
      "ar": "هيكل سبوت دائري غاطس A01 بتشطيب فضي وكروم لامع مع مشابك تثبيت قوية."
    },
    "image": "/assets/products/img_11.jpg",
    "galleryImages": [
      "/assets/products/img_11.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 12,
    "discountPriceMad": 15,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Argent / Chrome",
          "ar": "فضي وكروم"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Encastrable Rond A01-WH | Aluminium",
      "ar": "هيكل سبوت دائري A01-WH | ألومنيوم"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond A01-WH en aluminium finition chrome brillant pour plafond.",
      "ar": "هيكل سبوت دائري غاطس A01-WH من الألومنيوم بتشطيب كروم لامع للأسقف."
    }
  },
  {
    "id": "prod-sbt-103-wh",
    "slug": "support-spot-encastrable-triple-aluminium-blanc-sbt-103-wh",
    "reference": "SBT-103-WH",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Triple Aluminium Blanc",
      "ar": "هيكل سبوت غاطس ثلاثي ألومنيوم أبيض"
    },
    "shortDescription": {
      "fr": "Support spot triple orientable en aluminium blanc.",
      "ar": "هيكل سبوت ثلاثي قابل للتوجيه من الألومنيوم الأبيض."
    },
    "detailedDescription": {
      "fr": "Support de spot encastrable rectangulaire à 3 têtes orientables en aluminium blanc pour un éclairage ciblé et puissant.",
      "ar": "هيكل سبوت غاطس مستطيل بـ 3 فتحات قابلة للتوجيه من الألومنيوم الأبيض لإضاءة قوية وموجهة."
    },
    "image": "/assets/products/img_12.jpg",
    "galleryImages": [
      "/assets/products/img_12.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 95,
    "discountPriceMad": 115,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Têtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc",
          "ar": "أبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "25 pièces",
          "ar": "25 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Triple Aluminium Blanc SBT 103",
      "ar": "هيكل سبوت ثلاثي ألومنيوم أبيض SBT 103"
    },
    "seoDescription": {
      "fr": "Support spot encastrable triple SBT 103 en aluminium blanc idéal pour salons cuisines et magasins.",
      "ar": "هيكل سبوت غاطس ثلاثي SBT 103 من الألومنيوم الأبيض مثالي للصالونات والمطابخ والمحلات."
    }
  },
  {
    "id": "prod-led-2835-120d",
    "slug": "rouleau-ruban-led-2835-120d-haute-luminosite-led-2835-120d",
    "reference": "LED-2835-120D",
    "categoryId": "eclairage-led",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Rouleau Ruban LED 2835 120D Haute Luminosité",
      "ar": "شريط ليد LED 2835 120D عالي الإضاءة (للمتر)"
    },
    "shortDescription": {
      "fr": "Ruban LED flexible 2835 haute densité 120 LED/m (prix au mètre).",
      "ar": "شريط إضاءة LED مرن 2835 بكثافة 120 لمبة في المتر (الثمن للمتر)."
    },
    "detailedDescription": {
      "fr": "Bande LED flexible professionnelle sous gaine protectrice transparente type 2835-120D pour décoration et éclairage indirect vendue au mètre.",
      "ar": "شريط LED مرن احترافي بغلاف شفاف واقي من نوع 2835-120D للديكور والإضاءة المخفية يباع بالمتر."
    },
    "image": "/assets/products/img_13.jpg",
    "galleryImages": [
      "/assets/products/img_13.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 15,
    "discountPriceMad": 20,
    "priceUnit": {
      "fr": "mètre",
      "ar": "متر"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Type",
          "ar": "النوع"
        },
        "value": {
          "fr": "SMD 2835",
          "ar": "SMD 2835"
        }
      },
      {
        "label": {
          "fr": "Densité",
          "ar": "الكثافة"
        },
        "value": {
          "fr": "120 LED/m",
          "ar": "120 LED/متر"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "Best Mark / Sinolit",
          "ar": "Best Mark / Sinolit"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Ruban LED 2835-120D au Mètre | Éclairage Architectural",
      "ar": "شريط LED 2835-120D بالمتر | إضاءة معمارية"
    },
    "seoDescription": {
      "fr": "Ruban LED 2835-120D haute luminosité à 15 DH/m pour corniches profilés et façades.",
      "ar": "شريط إضاءة LED 2835-120D عالي السطوع بـ 15 درهم للمتر للجبس والبروفيليات."
    }
  },
  {
    "id": "prod-prof-2010-1-3m",
    "slug": "profile-aluminium-led-dore-2010-1-3-metres-prof-2010-1-3m",
    "reference": "PROF-2010-1-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profilé Aluminium LED Doré 2010-1 (3 Mètres)",
      "ar": "بروفيل ألومنيوم ليد LED ذهبي 2010-1 (3 أمتار)"
    },
    "shortDescription": {
      "fr": "Profilé aluminium gold pour ruban LED barre de 3 mètres.",
      "ar": "بروفيل ألومنيوم ذهبي لشريط الليد بطول 3 أمتار."
    },
    "detailedDescription": {
      "fr": "Profilé en aluminium anodisé doré modèle 2010-1 avec diffuseur opale assurant dissipation thermique et finition esthétique.",
      "ar": "بروفيل من الألومنيوم الذهبي موديل 2010-1 مع غطاء ناشر للضوء لتشتيت الحرارة ومنح تشطيب أنيق."
    },
    "image": "/assets/products/img_14.jpg",
    "galleryImages": [
      "/assets/products/img_14.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Longueur",
          "ar": "الطول"
        },
        "value": {
          "fr": "3 mètres",
          "ar": "3 أمتار"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profilé LED Aluminium Gold 2010-1 / 3M",
      "ar": "بروفيل ألومنيوم LED ذهبي 2010-1 / 3M"
    },
    "seoDescription": {
      "fr": "Profilé LED en aluminium doré 2010-1 longueur 3m avec diffuseur pour ruban LED.",
      "ar": "بروفيل ألومنيوم LED ذهبي 2010-1 بطول 3 أمتار مع غطاء عازل لشريط الليد."
    }
  },
  {
    "id": "prod-faz-4x4",
    "slug": "echelle-aluminium-multi-positions-4-4-faz-4x4",
    "reference": "FAZ-4x4",
    "categoryId": "quincaillerie",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Échelle Aluminium Multi-Positions 4×4",
      "ar": "سلم ألمنيوم متعدد الاستخدامات 4×4"
    },
    "shortDescription": {
      "fr": "Échelle articulée multifonction en aluminium haute résistance 4×4.",
      "ar": "سلم ألمنيوم متعدد الأوضاع قابل للطي بمتانة عالية 4×4."
    },
    "detailedDescription": {
      "fr": "Échelle pliante polyvalente 4×4 en aluminium avec articulations renforcées barres stabilisatrices et grande capacité de charge.",
      "ar": "سلم متعدد الاستخدامات 4×4 من الألمنيوم الخفيف والمتين مع مفصلات قوية وقواعد تثبيت آمنة."
    },
    "image": "/assets/products/img_15.jpg",
    "galleryImages": [
      "/assets/products/img_15.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1800,
    "discountPriceMad": 2130,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "4x4"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألمنيوم"
        }
      },
      {
        "label": {
          "fr": "Structure",
          "ar": "الهيكل"
        },
        "value": {
          "fr": "4×4 articulée",
          "ar": "4×4 مفصلي قابل للطي"
        }
      },
      {
        "label": {
          "fr": "Pieds",
          "ar": "القواعد"
        },
        "value": {
          "fr": "Antidérapants",
          "ar": "مانعة للانزلاق"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Échelle Aluminium Multi-Positions FAZ-4×4 | Quincaillerie",
      "ar": "سلم ألمنيوم متعدد الوضعيات FAZ-4×4 | عدة مهنية"
    },
    "seoDescription": {
      "fr": "Échelle aluminium multi-positions FAZ-4×4 robuste sûre et facile à transporter pour tous travaux.",
      "ar": "سلم ألمنيوم متعدد الوضعيات FAZ-4×4 متين وآمن وسهل النقل لجميع الأشغال."
    }
  },
  {
    "id": "prod-218-12",
    "slug": "lustre-spoutnik-dore-12-lampes-cristal-218-12",
    "reference": "218/12",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lustre Spoutnik Doré 12 Lampes Cristal",
      "ar": "ثريا سبوتنيك ذهبية 12 مصباح كريستال"
    },
    "shortDescription": {
      "fr": "Lustre contemporain doré 12 bras avec coupelles cristal texturé.",
      "ar": "ثريا عصرية ذهبية بـ 12 ذراع وأقراص كريستال مزخرفة."
    },
    "detailedDescription": {
      "fr": "Lustre spectaculaire style Spoutnik en métal doré brillant doté de 12 diffuseurs en cristal texturé créant un effet lumineux luxueux.",
      "ar": "ثريا فاخرة بتصميم سبوتنيك من المعدن الذهبي اللامع مزودة بـ 12 قطعة كريستال مزخرفة لإضاءة فخمة."
    },
    "image": "/assets/products/img_16.jpg",
    "galleryImages": [
      "/assets/products/img_16.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 850,
    "discountPriceMad": 1010,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "12 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Doré",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Nombre de têtes",
          "ar": "عدد المصابيح"
        },
        "value": {
          "fr": "12",
          "ar": "12"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal & Cristal",
          "ar": "معدن وكريستال"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lustre Spoutnik Doré 12 Lampes Cristal 218/12",
      "ar": "ثريا سبوتنيك ذهبية 12 لمبة كريستال 218/12"
    },
    "seoDescription": {
      "fr": "Lustre design 218/12 à 12 lampes en cristal et métal doré idéal pour salon salle à manger et restaurant.",
      "ar": "ثريا فاخرة 218/12 بـ 12 مصباح من الكريستال والمعدن الذهبي مثالية للصالون والمطاعم."
    }
  },
  {
    "id": "prod-x3771-3",
    "slug": "suspension-lineaire-doree-3-boules-verre-x3771-3",
    "reference": "X3771/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Linéaire Dorée 3 Boules Verre",
      "ar": "ثريا خطية ذهبية بـ 3 كرات زجاجية"
    },
    "shortDescription": {
      "fr": "Suspension barre linéaire dorée avec 3 globes en verre blanc.",
      "ar": "ثريا معلقة خطية ذهبية مع 3 كرات من الزجاج الأبيض."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu horizontal finition laiton doré avec 3 boules en verre opalin idéal au-dessus d'une table à manger ou îlot.",
      "ar": "ثريا خطية أنيقة بتشطيب ذهبي و3 كرات زجاجية بيضاء مثالية فوق مائدة الطعام أو طاولة المطبخ."
    },
    "image": "/assets/products/img_17.jpg",
    "galleryImages": [
      "/assets/products/img_17.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 600,
    "discountPriceMad": 710,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Doré",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "الغطاء"
        },
        "value": {
          "fr": "Verre opalin",
          "ar": "زجاج أبيض"
        }
      },
      {
        "label": {
          "fr": "Nombre de lampes",
          "ar": "عدد المصابيح"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Linéaire Dorée 3 Boules X3771/3",
      "ar": "ثريا خطية ذهبية 3 كرات X3771/3"
    },
    "seoDescription": {
      "fr": "Suspension linéaire dorée X3771/3 à 3 boules en verre opalin pour salle à manger moderne.",
      "ar": "ثريا خطية ذهبية X3771/3 بـ 3 كرات زجاجية لإضاءة أنيقة لمائدة الطعام."
    }
  },
  {
    "id": "prod-prof-1210-2-3m",
    "slug": "profile-aluminium-led-encastrable-dore-1210-2-3-metres-prof-1210-2-3m",
    "reference": "PROF-1210-2-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profilé Aluminium LED Encastrable Doré 1210-2 (3 Mètres)",
      "ar": "بروفيل ألومنيوم ليد LED غاطس ذهبي 1210-2 (3 أمتار)"
    },
    "shortDescription": {
      "fr": "Profilé LED encastrable en U doré longueur 3 mètres.",
      "ar": "بروفيل ليد LED غاطس على شكل U باللون الذهبي بطول 3 أمتار."
    },
    "detailedDescription": {
      "fr": "Profilé encastrable en aluminium doré à ailettes modèle 1210-2 avec diffuseur opale pour faux plafonds et meubles.",
      "ar": "بروفيل غاطس من الألومنيوم الذهبي بأجنحة تثبيت موديل 1210-2 مع غطاء ناشر للضوء للأسقف والأثاث."
    },
    "image": "/assets/products/img_18.jpg",
    "galleryImages": [
      "/assets/products/img_18.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Type",
          "ar": "النوع"
        },
        "value": {
          "fr": "Encastrable 3M",
          "ar": "غاطس بطول 3 أمتار"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profilé LED Encastrable Gold 1210-2 / 3M",
      "ar": "بروفيل ألومنيوم LED غاطس ذهبي 1210-2 / 3M"
    },
    "seoDescription": {
      "fr": "Profilé aluminium LED encastrable doré 1210-2 barre de 3m finition professionnelle.",
      "ar": "بروفيل ألومنيوم LED غاطس ذهبي 1210-2 بطول 3 أمتار بتشطيب احترافي."
    }
  },
  {
    "id": "prod-bm-app-chg-d",
    "slug": "applique-murale-moderne-led-chargeur-sans-fil-usb-spot-droit-bm-app-chg-d",
    "reference": "BM-APP-CHG-D",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Moderne LED Chargeur Sans Fil & USB (Spot Droit)",
      "ar": "مصباح جداري عصري LED مع شاحن لاسلكي وUSB (سبوت يمين)"
    },
    "shortDescription": {
      "fr": "Applique de chevet noire avec chargeur sans fil USB et spot orientable droit.",
      "ar": "مصباح جداري أسود بشاحن لاسلكي ومنفذ USB وسبوت موجه على اليمين."
    },
    "detailedDescription": {
      "fr": "Applique murale moderne Best Mark noir mat avec plateau chargeur sans fil intégré port USB boutons tactiles et spot LED orientable à droite.",
      "ar": "مصباح جداري عصري من Best Mark باللون الأسود المطفي مزود بشاحن لاسلكي ومنفذ USB وأزرار لمس وسبوت موجه على اليمين."
    },
    "image": "/assets/products/img_19.jpg",
    "galleryImages": [
      "/assets/products/img_19.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 380,
    "discountPriceMad": 450,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Spot Droit"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir Mat",
          "ar": "أسود مطفي"
        }
      },
      {
        "label": {
          "fr": "Tension",
          "ar": "الجهد"
        },
        "value": {
          "fr": "220-240V",
          "ar": "220-240 فولت"
        }
      },
      {
        "label": {
          "fr": "Options",
          "ar": "المزايا"
        },
        "value": {
          "fr": "Chargeur sans fil, USB, Tactile",
          "ar": "شاحن لاسلكي، USB، أزرار لمس"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale LED Chargeur Sans Fil Spot Droit | Best Mark",
      "ar": "مصباح جداري LED بشاحن لاسلكي سبوت يمين | Best Mark"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark avec chargeur sans fil et USB spot orientable droit pour chambre.",
      "ar": "مصباح جداري عصري من Best Mark بشاحن لاسلكي ومنفذ USB وسبوت يمين لغرف النوم."
    }
  },
  {
    "id": "prod-sbt-102-bw",
    "slug": "support-spot-encastrable-double-aluminium-noir-blanc-sbt-102-bw",
    "reference": "SBT-102-BW",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Double Aluminium Noir & Blanc",
      "ar": "هيكل سبوت غاطس ثنائي ألومنيوم أسود وأبيض"
    },
    "shortDescription": {
      "fr": "Support spot double orientable en aluminium cadre noir intérieur blanc.",
      "ar": "هيكل سبوت ثنائي قابل للتوجيه من الألومنيوم أسود وأبيض."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 2 têtes orientables en aluminium finition bicolore noir et blanc pour éclairage architectural.",
      "ar": "هيكل سبوت غاطس بفتحتين قابلتين للتوجيه من الألومنيوم باللونين الأسود والأبيض."
    },
    "image": "/assets/products/img_20.jpg",
    "galleryImages": [
      "/assets/products/img_20.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 65,
    "discountPriceMad": 80,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Têtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "أسود وأبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "50 pièces",
          "ar": "50 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Double Noir & Blanc SBT 102 BW",
      "ar": "هيكل سبوت ثنائي أسود وأبيض SBT 102 BW"
    },
    "seoDescription": {
      "fr": "Support spot encastrable double SBT 102 BW en aluminium robuste et design moderne bicolore.",
      "ar": "هيكل سبوت غاطس ثنائي SBT 102 BW من الألومنيوم المتين بتصميم ثنائي اللون."
    }
  },
  {
    "id": "prod-sd-202-bk",
    "slug": "support-spot-encastrable-rond-pvc-noir-standard-sd-202-bk",
    "reference": "SD-202-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Noir (Standard)",
      "ar": "هيكل سبوت غاطس دائري PVC أسود (عادي)"
    },
    "shortDescription": {
      "fr": "Support spot rond économique en PVC noir.",
      "ar": "هيكل سبوت دائري اقتصادي من PVC الأسود."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en PVC noir mat léger anti-corrosion avec clips de montage faciles.",
      "ar": "هيكل سبوت غاطس دائري من الـ PVC الأسود المطفي خفيف ومقاوم للرطوبة مع مشابك تثبيت سهلة."
    },
    "image": "/assets/products/img_22.jpg",
    "galleryImages": [
      "/assets/products/img_22.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 12,
    "discountPriceMad": 15,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir SD 202",
      "ar": "هيكل سبوت دائري PVC أسود SD 202"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond SD 202 en PVC noir pratique et économique.",
      "ar": "هيكل سبوت غاطس دائري SD 202 من الـ PVC الأسود عملي واقتصادي."
    }
  },
  {
    "id": "prod-6122-w-bg",
    "slug": "applique-murale-lanterne-vintage-dore-antique-6122-w-bg",
    "reference": "6122/W-BG",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Lanterne Vintage Doré Antique",
      "ar": "مصباح جداري فانوس كلاسيكي ذهبي عتيق"
    },
    "shortDescription": {
      "fr": "Applique extérieure lanterne cylindrique verre clair doré antique.",
      "ar": "مصباح جداري خارجي فانوس أسطواني بزجاج شفاف ولون ذهبي عتيق."
    },
    "detailedDescription": {
      "fr": "Applique murale extérieure design lanterne classique finition or antique avec cylindre en verre transparent pour une diffusion optimale.",
      "ar": "مصباح جداري خارجي بتصميم فانوس كلاسيكي وتشطيب ذهبي عتيق مع زجاج أسطواني شفاف لإضاءة ممتازة."
    },
    "image": "/assets/products/img_23.jpg",
    "galleryImages": [
      "/assets/products/img_23.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 250,
    "discountPriceMad": 300,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Finition",
          "ar": "التشطيب"
        },
        "value": {
          "fr": "Doré Antique",
          "ar": "ذهبي عتيق"
        }
      },
      {
        "label": {
          "fr": "Diffuseur",
          "ar": "الزجاج"
        },
        "value": {
          "fr": "Verre clair",
          "ar": "شفاف"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "12 pièces",
          "ar": "12 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Lanterne 6122/W-BG | Doré Antique",
      "ar": "مصباح جداري فانوس 6122/W-BG | ذهبي عتيق"
    },
    "seoDescription": {
      "fr": "Applique murale extérieure 6122/W-BG finition doré antique résistante pour entrée et jardin.",
      "ar": "مصباح جداري خارجي 6122/W-BG بلون ذهبي عتيق مقاوم مثالي للمداخل والحدائق."
    }
  },
  {
    "id": "prod-a511-3color",
    "slug": "applique-murale-cristal-or-led-3-couleurs-a511-3color",
    "reference": "A511-3COLOR",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Cristal & Or LED 3 Couleurs",
      "ar": "مصباح جداري كريستال وذهبي LED بـ 3 ألوان"
    },
    "shortDescription": {
      "fr": "Applique murale luxe en cristal taillé et métal doré 3 températures de couleur.",
      "ar": "مصباح جداري فاخر من الكريستال والمعدن الذهبي بـ 3 ألوان إضاءة."
    },
    "detailedDescription": {
      "fr": "Applique murale décorative haut de gamme avec globe en cristal facetté et bras doré orné de cristaux éclairage LED 3 couleurs.",
      "ar": "مصباح جداري فخم بكرة كريستال مزخرفة وذراع ذهبي مرصع بالكريستال مع إضاءة LED بـ 3 ألوان."
    },
    "image": "/assets/products/img_24.jpg",
    "galleryImages": [
      "/assets/products/img_24.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Couleurs LED"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal Doré & Cristal",
          "ar": "معدن ذهبي وكريستال"
        }
      },
      {
        "label": {
          "fr": "Éclairage",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "3 Couleurs",
          "ar": "3 ألوان"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "20 pièces",
          "ar": "20 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Cristal & Or A511 3 Couleurs",
      "ar": "مصباح جداري كريستال وذهبي A511 ثلاثي الألوان"
    },
    "seoDescription": {
      "fr": "Applique murale élégante A511 en cristal et métal doré avec LED 3 couleurs pour salon et couloir.",
      "ar": "مصباح جداري أنيق A511 من الكريستال والمعدن الذهبي بإضاءة 3 ألوان للصالون والممرات."
    }
  },
  {
    "id": "prod-219-12",
    "slug": "lustre-spoutnik-dore-12-tetes-verre-texture-219-12",
    "reference": "219/12",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lustre Spoutnik Doré 12 Têtes Verre Texturé",
      "ar": "ثريا سبوتنيك ذهبية 12 رأس زجاج مزخرف"
    },
    "shortDescription": {
      "fr": "Lustre design doré à 12 tulipes en verre cristal texturé.",
      "ar": "ثريا عصرية ذهبية بـ 12 كوب زجاجي مزخرف."
    },
    "detailedDescription": {
      "fr": "Lustre moderne doré style Spoutnik équipé de 12 abat-jours en verre texturé créant une ambiance lumineuse chaleureuse et prestigieuse.",
      "ar": "ثريا عصرية ذهبية بتصميم سبوتنيك مزودة بـ 12 غطاء زجاجي مزخرف لإضاءة فاخرة ودافئة."
    },
    "image": "/assets/products/img_25.jpg",
    "galleryImages": [
      "/assets/products/img_25.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 850,
    "discountPriceMad": 1010,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "12 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Doré",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Nombre de têtes",
          "ar": "عدد المصابيح"
        },
        "value": {
          "fr": "12",
          "ar": "12"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal & Verre texturé",
          "ar": "معدن وزجاج مزخرف"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lustre Spoutnik Doré 12 Têtes 219/12 | Luminaire Luxe",
      "ar": "ثريا سبوتنيك ذهبية 12 رأس 219/12 | إضاءة فاخرة"
    },
    "seoDescription": {
      "fr": "Lustre 219/12 doré à 12 têtes en verre texturé pour salon moderne salle à manger et café.",
      "ar": "ثريا 219/12 ذهبية بـ 12 رأس زجاج مزخرف للصالونات العصرية والمقاهي الراقية."
    }
  },
  {
    "id": "prod-zbph03",
    "slug": "rail-magnetique-encastrable-noir-2m-3m-zbph03",
    "reference": "ZBPH03",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Rail Magnétique Encastrable Noir (2M / 3M)",
      "ar": "سكة مغناطيسية غاطسة باللون الأسود (2 متر / 3 أمتار)"
    },
    "shortDescription": {
      "fr": "Profilé rail magnétique encastrable noir pour faux plafond.",
      "ar": "سكة إضاءة مغناطيسية غاطسة باللون الأسود للأسقف المعلقة."
    },
    "detailedDescription": {
      "fr": "Rail magnétique encastré à ailettes en aluminium noir conçu pour spots et barres LED magnétiques disponible en 2m et 3m.",
      "ar": "سكة إضاءة مغناطيسية غاطسة من الألومنيوم الأسود بأجنحة تثبيت مخصصة لسبوتات الليد المغناطيسية متوفرة بطول 2 و3 أمتار."
    },
    "image": "/assets/products/img_26.jpg",
    "galleryImages": [
      "/assets/products/img_26.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 220,
    "discountPriceMad": 260,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2M",
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Montage",
          "ar": "التركيب"
        },
        "value": {
          "fr": "Encastré",
          "ar": "غاطس"
        }
      },
      {
        "label": {
          "fr": "Prix variantes",
          "ar": "أسعار المقاسات"
        },
        "value": {
          "fr": "2M (220.00 MAD) / 3M (280.00 MAD)",
          "ar": "2 متر (220.00 درهم) / 3 أمتار (280.00 درهم)"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Rail Magnétique Encastrable Noir ZBPH03 | 2M & 3M",
      "ar": "سكة مغناطيسية غاطسة سوداء ZBPH03 | 2 و3 أمتار"
    },
    "seoDescription": {
      "fr": "Rail magnétique encastrable noir ZBPH03 en aluminium robuste pour éclairage architectural moderne.",
      "ar": "سكة مغناطيسية غاطسة سوداء ZBPH03 من الألومنيوم المتين للإنارة المعمارية الحديثة."
    }
  },
  {
    "id": "prod-sd-202-bk-pro",
    "slug": "support-spot-encastrable-rond-pvc-noir-anneau-givre-sd-202-bk-pro",
    "reference": "SD-202-BK-PRO",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Noir Anneau Givré",
      "ar": "هيكل سبوت غاطس دائري PVC أسود بحلقة مثلجة"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC noir avec anneau diffuseur givré.",
      "ar": "هيكل سبوت دائري PVC أسود مع حلقة داخلية مثلجة."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en PVC noir doté d'un anneau translucide diffusant pour un rendu lumineux doux.",
      "ar": "هيكل سبوت غاطس دائري من الـ PVC الأسود مزود بحلقة عاكسة مثلجة لإضاءة مريحة للعين."
    },
    "image": "/assets/products/img_27.jpg",
    "galleryImages": [
      "/assets/products/img_27.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 18,
    "discountPriceMad": 25,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Anneau Givré",
          "ar": "أسود وحلقة مثلجة"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir Anneau Givré SD 202",
      "ar": "هيكل سبوت دائري أسود بحلقة مثلجة SD 202"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond en PVC noir avec anneau givré design moderne et durable.",
      "ar": "هيكل سبوت غاطس دائري أسود بحلقة مثلجة بتصميم عصري ومتين."
    }
  },
  {
    "id": "prod-20bg-1-100w",
    "slug": "alimentation-rail-magnetique-100w-lux-20bg-1-100w",
    "reference": "20BG-1-100W",
    "categoryId": "materiel-electrique",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Alimentation Rail Magnétique 100W LUX",
      "ar": "محول طاقة للسكة المغناطيسية 100 واط LUX"
    },
    "shortDescription": {
      "fr": "Power supply 100W pour rail magnétique LED.",
      "ar": "محول كهربائي بقوة 100 واط لأنظمة السكة المغناطيسية LED."
    },
    "detailedDescription": {
      "fr": "Alimentation compacte 100W pour rail magnétique 220-240V 50/60Hz IP20 avec protection intégrée norme CE.",
      "ar": "محول طاقة مدمج بقوة 100 واط للسكة المغناطيسية 220-240 فولت حماية IP20 ومعيار CE."
    },
    "image": "/assets/products/img_28.jpg",
    "galleryImages": [
      "/assets/products/img_28.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "100W"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القوة"
        },
        "value": {
          "fr": "100W",
          "ar": "100 واط"
        }
      },
      {
        "label": {
          "fr": "Tension",
          "ar": "الجهد"
        },
        "value": {
          "fr": "220-240V",
          "ar": "220-240 فولت"
        }
      },
      {
        "label": {
          "fr": "Indice",
          "ar": "الحماية"
        },
        "value": {
          "fr": "IP20",
          "ar": "IP20"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "المعيار"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Alimentation Rail Magnétique 100W 20BG-1 | LUX",
      "ar": "محول سكة مغناطيسية 100 واط 20BG-1 | LUX"
    },
    "seoDescription": {
      "fr": "Alimentation 100W 20BG-1 pour rail magnétique LED fiable et certifiée CE.",
      "ar": "محول طاقة 100 واط 20BG-1 للسكة المغناطيسية عالي الموثوقية ومعتمد بمعيار CE."
    }
  },
  {
    "id": "prod-a563-3color",
    "slug": "applique-murale-cylindre-cristal-or-led-3-couleurs-a563-3color",
    "reference": "A563-3COLOR",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Cylindre Cristal & Or LED 3 Couleurs",
      "ar": "مصباح جداري أسطواني كريستال وذهبي LED 3 ألوان"
    },
    "shortDescription": {
      "fr": "Applique murale cylindre cristal et base dorée avec pampille LED 3 couleurs.",
      "ar": "مصباح جداري أسطواني من الكريستال وقاعدة ذهبية بـ 3 ألوان."
    },
    "detailedDescription": {
      "fr": "Applique murale luxueuse avec tube en cristal bulles d'air socle doré et pampille cristal suspendue 3 températures d'éclairage.",
      "ar": "مصباح جداري فاخر بأنبوب كريستال مزخرف وقاعدة ذهبية مع حجر كريستال متدلي وإضاءة 3 ألوان."
    },
    "image": "/assets/products/img_29.jpg",
    "galleryImages": [
      "/assets/products/img_29.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Couleurs LED"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal Doré & Cristal",
          "ar": "معدن ذهبي وكريستال"
        }
      },
      {
        "label": {
          "fr": "Éclairage",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "3 Couleurs",
          "ar": "3 ألوان"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "20 pièces",
          "ar": "20 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Cristal & Or A563 3 Couleurs",
      "ar": "مصباح جداري كريستال وذهبي A563 ثلاثي الألوان"
    },
    "seoDescription": {
      "fr": "Applique murale luxe A563 en cristal cylindrique et métal doré avec LED 3 couleurs.",
      "ar": "مصباح جداري فاخر A563 من الكريستال والمعدن الذهبي بإضاءة LED 3 ألوان."
    }
  },
  {
    "id": "prod-sd-202-wh-pro",
    "slug": "support-spot-encastrable-rond-pvc-blanc-anneau-givre-sd-202-wh-pro",
    "reference": "SD-202-WH-PRO",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Blanc Anneau Givré",
      "ar": "هيكل سبوت غاطس دائري PVC أبيض بحلقة مثلجة"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC blanc avec anneau diffuseur givré.",
      "ar": "هيكل سبوت دائري PVC أبيض مع حلقة مثلجة."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en PVC blanc avec anneau diffuseur translucide et ressorts de fixation noirs.",
      "ar": "هيكل سبوت غاطس دائري من الـ PVC الأبيض مع حلقة داخلية مثلجة ومشابك تثبيت قوية."
    },
    "image": "/assets/products/img_30.jpg",
    "galleryImages": [
      "/assets/products/img_30.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 18,
    "discountPriceMad": 25,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc & Anneau Givré",
          "ar": "أبيض وحلقة مثلجة"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Blanc SD 202 WH",
      "ar": "هيكل سبوت دائري PVC أبيض SD 202 WH"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond SD 202 WH en PVC blanc avec anneau givré pour faux plafond.",
      "ar": "هيكل سبوت غاطس دائري SD 202 WH من الـ PVC الأبيض بحلقة مثلجة للأسقف المعلقة."
    }
  },
  {
    "id": "prod-sd-202-bw-pro",
    "slug": "support-spot-encastrable-rond-pvc-noir-blanc-sd-202-bw-pro",
    "reference": "SD-202-BW-PRO",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond PVC Noir & Blanc",
      "ar": "هيكل سبوت غاطس دائري PVC أسود وأبيض"
    },
    "shortDescription": {
      "fr": "Support spot rond PVC bicolore noir et blanc.",
      "ar": "هيكل سبوت دائري PVC باللونين الأسود والأبيض."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en PVC cadre extérieur noir et intérieur blanc avec anneau givré esthétique.",
      "ar": "هيكل سبوت غاطس دائري من الـ PVC بإطار خارجي أسود وداخل أبيض مع حلقة مثلجة."
    },
    "image": "/assets/products/img_31.jpg",
    "galleryImages": [
      "/assets/products/img_31.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 18,
    "discountPriceMad": 25,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "أسود وأبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir & Blanc SD 202 BW",
      "ar": "هيكل سبوت دائري PVC أسود وأبيض SD 202 BW"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond bicolore SD 202 BW en PVC robuste et design moderne.",
      "ar": "هيكل سبوت غاطس دائري ثنائي اللون SD 202 BW من الـ PVC المتين والعصري."
    }
  },
  {
    "id": "prod-222-12",
    "slug": "lustre-spoutnik-dore-12-boules-cristal-222-12",
    "reference": "222/12",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lustre Spoutnik Doré 12 Boules Cristal",
      "ar": "ثريا سبوتنيك ذهبية 12 كرة كريستال"
    },
    "shortDescription": {
      "fr": "Lustre contemporain doré avec 12 sphères en cristal texturé.",
      "ar": "ثريا عصرية ذهبية بـ 12 كرة من الكريستال المزخرف."
    },
    "detailedDescription": {
      "fr": "Lustre magistral style Spoutnik en finition dorée muni de 12 boules en cristal étincelant pour un éclairage brillant.",
      "ar": "ثريا فخمة بتصميم سبوتنيك باللون الذهبي مزودة بـ 12 كرة كريستال براقة لإضاءة ساحرة."
    },
    "image": "/assets/products/img_32.jpg",
    "galleryImages": [
      "/assets/products/img_32.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 850,
    "discountPriceMad": 1010,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "12 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Doré",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Nombre de boules",
          "ar": "عدد الكرات"
        },
        "value": {
          "fr": "12",
          "ar": "12"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal & Cristal",
          "ar": "معدن وكريستال"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lustre Spoutnik Doré 12 Boules Cristal 222/12",
      "ar": "ثريا سبوتنيك ذهبية 12 كرة كريستال 222/12"
    },
    "seoDescription": {
      "fr": "Lustre moderne 222/12 en métal doré à 12 boules de cristal pour un intérieur luxueux.",
      "ar": "ثريا عصرية 222/12 من المعدن الذهبي بـ 12 كرة كريستال لديكور فاخر."
    }
  },
  {
    "id": "prod-sbt-102-bk",
    "slug": "support-spot-encastrable-double-aluminium-noir-sbt-102-bk",
    "reference": "SBT-102-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Double Aluminium Noir",
      "ar": "هيكل سبوت غاطس ثنائي ألومنيوم أسود"
    },
    "shortDescription": {
      "fr": "Support spot double orientable en aluminium noir.",
      "ar": "هيكل سبوت ثنائي قابل للتوجيه من الألومنيوم الأسود."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 2 têtes orientables entièrement noir en aluminium de qualité professionnelle.",
      "ar": "هيكل سبوت غاطس بفتحتين قابلتين للتوجيه بالكامل باللون الأسود من الألومنيوم الاحترافي."
    },
    "image": "/assets/products/img_33.jpg",
    "galleryImages": [
      "/assets/products/img_33.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 65,
    "discountPriceMad": 80,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Têtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "50 pièces",
          "ar": "50 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Double Aluminium Noir SBT 102 BK",
      "ar": "هيكل سبوت ثنائي ألومنيوم أسود SBT 102 BK"
    },
    "seoDescription": {
      "fr": "Support spot encastrable double SBT 102 BK en aluminium noir orientable pour plafond.",
      "ar": "هيكل سبوت غاطس ثنائي SBT 102 BK من الألومنيوم الأسود القابل للتوجيه للأسقف."
    }
  },
  {
    "id": "prod-sbt-102-wh",
    "slug": "support-spot-encastrable-double-aluminium-blanc-sbt-102-wh",
    "reference": "SBT-102-WH",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Double Aluminium Blanc",
      "ar": "هيكل سبوت غاطس ثنائي ألومنيوم أبيض"
    },
    "shortDescription": {
      "fr": "Support spot double orientable en aluminium blanc/argent.",
      "ar": "هيكل سبوت ثنائي قابل للتوجيه من الألومنيوم الأبيض والفضي."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 2 têtes orientables en aluminium finition blanc brossé pour un éclairage homogène.",
      "ar": "هيكل سبوت غاطس بفتحتين قابلتين للتوجيه من الألومنيوم الأبيض لإضاءة متناسقة."
    },
    "image": "/assets/products/img_34.jpg",
    "galleryImages": [
      "/assets/products/img_34.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 65,
    "discountPriceMad": 80,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "2 Têtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc / Argent",
          "ar": "أبيض / فضي"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "50 pièces",
          "ar": "50 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Double Aluminium Blanc SBT 102 WH",
      "ar": "هيكل سبوت ثنائي ألومنيوم أبيض SBT 102 WH"
    },
    "seoDescription": {
      "fr": "Support spot encastrable double SBT 102 WH en aluminium blanc solide et élégant.",
      "ar": "هيكل سبوت غاطس ثنائي SBT 102 WH من الألومنيوم الأبيض متين وأنيق."
    }
  },
  {
    "id": "prod-835-3",
    "slug": "suspension-triple-metal-decoupe-laser-noir-or-motif-etoile-835-3",
    "reference": "835/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Triple Métal Découpé Laser Noir & Or (Motif Étoile)",
      "ar": "ثريا ثلاثية معدن مقصوص بالليزر أسود وذهبي (نقش نجوم)"
    },
    "shortDescription": {
      "fr": "Set de 3 suspensions coniques en métal noir découpé laser intérieur doré.",
      "ar": "طقم من 3 ثريات مخروطية من المعدن الأسود بنقش الليزر وداخل ذهبي."
    },
    "detailedDescription": {
      "fr": "Suspension triple en métal noir mat avec découpe laser motif feu d'artifice et intérieur doré reflétant une lumière chaude.",
      "ar": "ثريا ثلاثية من المعدن الأسود المطفي بنقش الليزر وداخل ذهبي يعكس إضاءة دافئة وساحرة."
    },
    "image": "/assets/products/img_35.jpg",
    "galleryImages": [
      "/assets/products/img_35.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 450,
    "discountPriceMad": 540,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Suspensions"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Intérieur Doré",
          "ar": "أسود وداخل ذهبي"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal découpé laser",
          "ar": "معدن مقصوص بالليزر"
        }
      },
      {
        "label": {
          "fr": "Nombre",
          "ar": "العدد"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Triple Métal Noir & Or 835/3 | Motif Laser",
      "ar": "ثريا ثلاثية أسود وذهبي 835/3 | نقش ليزر"
    },
    "seoDescription": {
      "fr": "Suspension triple 835/3 en métal découpé laser noir et doré idéale pour salon et séjour.",
      "ar": "ثريا ثلاثية 835/3 من المعدن الأسود والذهبي بنقش الليزر مثالية للصالون وغرف الجلوس."
    }
  },
  {
    "id": "prod-sbt-9625-bk",
    "slug": "support-spot-encastrable-rond-aluminium-noir-mat-sbt-9625-bk",
    "reference": "SBT-9625-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Aluminium Noir Mat",
      "ar": "هيكل سبوت غاطس دائري ألومنيوم أسود مطفي"
    },
    "shortDescription": {
      "fr": "Support spot rond épais en aluminium noir mat.",
      "ar": "هيكل سبوت دائري سميك من الألومنيوم الأسود المطفي."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond en aluminium massif finition noir mat anti-reflet avec ressorts de maintien.",
      "ar": "هيكل سبوت غاطس دائري من الألومنيوم الصلب باللون الأسود المطفي مع مشابك تثبيت قوية."
    },
    "image": "/assets/products/img_36.jpg",
    "galleryImages": [
      "/assets/products/img_36.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 35,
    "discountPriceMad": 45,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir Mat",
          "ar": "أسود مطفي"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond Aluminium Noir Mat SBT 9625",
      "ar": "هيكل سبوت دائري ألومنيوم أسود مطفي SBT 9625"
    },
    "seoDescription": {
      "fr": "Support spot encastrable SBT 9625 en aluminium noir mat robuste et finition haut de gamme.",
      "ar": "هيكل سبوت غاطس SBT 9625 من الألومنيوم الأسود المطفي بتشطيب فاخر ومتين."
    }
  },
  {
    "id": "prod-faz-4x3",
    "slug": "echelle-aluminium-multi-positions-4-3-faz-4x3",
    "reference": "FAZ-4x3",
    "categoryId": "quincaillerie",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Échelle Aluminium Multi-Positions 4×3",
      "ar": "سلم ألمنيوم متعدد الوضعيات 4×3"
    },
    "shortDescription": {
      "fr": "Échelle pliante multi-positions 4×3 en aluminium léger et résistant.",
      "ar": "سلم ألمنيوم متعدد الوضعيات 4×3 خفيف الوزن ومتين."
    },
    "detailedDescription": {
      "fr": "Échelle Best Mark FAZ-4×3 en aluminium à marches antidérapantes barres stabilisatrices et articulations verrouillables.",
      "ar": "سلم ألمنيوم Best Mark FAZ-4×3 بدرجات مقاومة للانزلاق وقواعد تثبيت آمنة ومفصلات قابلة للطي."
    },
    "image": "/assets/products/img_37.jpg",
    "galleryImages": [
      "/assets/products/img_37.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 1450,
    "discountPriceMad": 1720,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "4x3"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألمنيوم"
        }
      },
      {
        "label": {
          "fr": "Structure",
          "ar": "الهيكل"
        },
        "value": {
          "fr": "4×3",
          "ar": "4×3"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "Best Mark",
          "ar": "Best Mark"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Échelle Aluminium Multi-Positions FAZ-4×3 | Best Mark",
      "ar": "سلم ألمنيوم متعدد الوضعيات FAZ-4×3 | Best Mark"
    },
    "seoDescription": {
      "fr": "Échelle aluminium Best Mark FAZ-4×3 compacte sûre et polyvalente pour maison et chantier.",
      "ar": "سلم ألمنيوم Best Mark FAZ-4×3 متعدد الوضعيات آمن وعملي للمنزل والأوراش."
    }
  },
  {
    "id": "prod-bt-3401",
    "slug": "lampe-de-table-intelligente-g-shape-rgb-chargeur-sans-fil-bluetooth-bt-3401",
    "reference": "BT-3401",
    "categoryId": "lampes-bureau-table",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Lampe de Table Intelligente G-Shape RGB Chargeur Sans Fil & Bluetooth",
      "ar": "مصباح طاولة ذكي حرف G إضاءة RGB شاحن لاسلكي وبلوتوث"
    },
    "shortDescription": {
      "fr": "Lampe de chevet multifonction en forme de G avec chargeur sans fil horloge et RGB.",
      "ar": "مصباح طاولة متعدد الوظائف على شكل G بشاحن لاسلكي وساعة رقمية وإضاءة RGB."
    },
    "detailedDescription": {
      "fr": "Lampe intelligente BT-3401 intégrant chargeur sans fil rapide haut-parleur Bluetooth réveil digital et éclairage d'ambiance LED RGB.",
      "ar": "مصباح ذكي BT-3401 يجمع بين الشاحن اللاسلكي السريع ومكبر صوت بلوتوث وساعة منبه رقمية وإضاءة LED RGB متعددة الألوان."
    },
    "image": "/assets/products/img_38.jpg",
    "galleryImages": [
      "/assets/products/img_38.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 220,
    "discountPriceMad": 260,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Fonctions",
          "ar": "الوظائف"
        },
        "value": {
          "fr": "Chargeur sans fil, Bluetooth, Horloge, LED RGB",
          "ar": "شاحن لاسلكي، بلوتوث، ساعة، إضاءة RGB"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc",
          "ar": "أبيض"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Lampe Intelligente G-Shape RGB Chargeur Sans Fil BT-3401",
      "ar": "مصباح ذكي حرف G بشاحن لاسلكي BT-3401"
    },
    "seoDescription": {
      "fr": "Lampe de table BT-3401 avec chargeur sans fil Bluetooth et réveil LED idéale comme cadeau ou veilleuse.",
      "ar": "مصباح طاولة ذكي BT-3401 بشاحن لاسلكي وبلوتوث وساعة رقمية مثالي لغرف النوم."
    }
  },
  {
    "id": "prod-833-3",
    "slug": "suspension-triple-metal-decoupe-laser-noir-or-motif-arbre-833-3",
    "reference": "833/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Triple Métal Découpé Laser Noir & Or (Motif Arbre)",
      "ar": "ثريا ثلاثية معدن مقصوص بالليزر أسود وذهبي (نقش أشجار)"
    },
    "shortDescription": {
      "fr": "Set de 3 suspensions coniques en métal noir motif branches et intérieur doré.",
      "ar": "طقم من 3 ثريات مخروطية من المعدن الأسود بنقش الأشجار وداخل ذهبي."
    },
    "detailedDescription": {
      "fr": "Ensemble de 3 luminaires suspendus en métal noir découpé au laser motif nature avec intérieur doré diffusant une lumière chaleureuse.",
      "ar": "مجموعة من 3 ثريات معلقة من المعدن الأسود بنقش أغصان الأشجار وداخل ذهبي يبعث إضاءة دافئة."
    },
    "image": "/assets/products/img_39.jpg",
    "galleryImages": [
      "/assets/products/img_39.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 450,
    "discountPriceMad": 540,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Suspensions"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Intérieur Doré",
          "ar": "أسود وداخل ذهبي"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal découpé laser",
          "ar": "معدن مقصوص بالليزر"
        }
      },
      {
        "label": {
          "fr": "Nombre",
          "ar": "العدد"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Triple Métal Noir & Or 833/3 | Motif Nature",
      "ar": "ثريا ثلاثية أسود وذهبي 833/3 | نقش أشجار"
    },
    "seoDescription": {
      "fr": "Suspension triple 833/3 au design nature découpé laser noir et or pour salon et salle à manger.",
      "ar": "ثريا ثلاثية 833/3 بتصميم طبيعي مقصوص بالليزر باللون الأسود والذهبي للصالون."
    }
  },
  {
    "id": "prod-sbt-101-bw",
    "slug": "support-spot-encastrable-carre-aluminium-noir-blanc-sbt-101-bw",
    "reference": "SBT-101-BW",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Carré Aluminium Noir & Blanc",
      "ar": "هيكل سبوت غاطس مربع ألومنيوم أسود وأبيض"
    },
    "shortDescription": {
      "fr": "Support spot carré orientable en aluminium cadre noir et cœur blanc.",
      "ar": "هيكل سبوت مربع قابل للتوجيه من الألومنيوم أسود وأبيض."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 1 tête orientable en aluminium finition bicolore noir et blanc à clips solides.",
      "ar": "هيكل سبوت غاطس مربع بفتحة واحدة قابلة للتوجيه من الألومنيوم باللونين الأسود والأبيض."
    },
    "image": "/assets/products/img_40.jpg",
    "galleryImages": [
      "/assets/products/img_40.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 55,
    "discountPriceMad": 70,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "أسود وأبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "50 pièces",
          "ar": "50 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Carré Noir & Blanc SBT 101 BW",
      "ar": "هيكل سبوت مربع أسود وأبيض SBT 101 BW"
    },
    "seoDescription": {
      "fr": "Support spot encastrable carré SBT 101 BW en aluminium bicolore durable et élégant.",
      "ar": "هيكل سبوت غاطس مربع SBT 101 BW من الألومنيوم ثنائي اللون متين وأنيق."
    }
  },
  {
    "id": "prod-prof-1707-1-3m",
    "slug": "profile-aluminium-led-dore-1707-1-3-metres-prof-1707-1-3m",
    "reference": "PROF-1707-1-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profilé Aluminium LED Doré 1707-1 (3 Mètres)",
      "ar": "بروفيل ألومنيوم ليد LED ذهبي 1707-1 (3 أمتار)"
    },
    "shortDescription": {
      "fr": "Profilé aluminium fin doré 1707-1 pour ruban LED barre 3m.",
      "ar": "بروفيل ألومنيوم رفيع ذهبي 1707-1 لشريط الليد بطول 3 أمتار."
    },
    "detailedDescription": {
      "fr": "Profilé LED plat en aluminium anodisé doré modèle 1707-1 avec diffuseur opale facile à installer en saillie.",
      "ar": "بروفيل ليد مسطح من الألومنيوم الذهبي موديل 1707-1 مع غطاء ناشر للضوء سهل التركيب."
    },
    "image": "/assets/products/img_41.jpg",
    "galleryImages": [
      "/assets/products/img_41.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Longueur",
          "ar": "الطول"
        },
        "value": {
          "fr": "3 mètres",
          "ar": "3 أمتار"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profilé LED Aluminium Gold 1707-1 / 3M",
      "ar": "بروفيل ألومنيوم LED ذهبي 1707-1 / 3M"
    },
    "seoDescription": {
      "fr": "Profilé aluminium LED doré 1707-1 longueur 3m idéal pour éclairage décoratif et vitrines.",
      "ar": "بروفيل ألومنيوم LED ذهبي 1707-1 بطول 3 أمتار مثالي للإضاءة التزيينية والواجهات."
    }
  },
  {
    "id": "prod-neon-flex-bm",
    "slug": "rouleau-neon-flex-led-silicone-architecte-neon-flex-bm",
    "reference": "NEON-FLEX-BM",
    "categoryId": "eclairage-led",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Rouleau Néon Flex LED Silicone Architecte",
      "ar": "نيون فليكس LED سيليكون للديكور المعماري (للمتر)"
    },
    "shortDescription": {
      "fr": "Néon LED flexible en gaine silicone blanche diffuse (prix au mètre).",
      "ar": "نيون فليكس LED مرن بغلاف سيليكون أبيض ناشر للضوء (الثمن للمتر)."
    },
    "detailedDescription": {
      "fr": "Néon LED architectural flexible en silicone haute résistance offrant une lumière continue sans points visibles vendu au mètre.",
      "ar": "نيون فليكس LED معماري مرن من السيليكون عالي الجودة يمنح إضاءة متجانسة بدون نقاط يباع بالمتر."
    },
    "image": "/assets/products/img_42.jpg",
    "galleryImages": [
      "/assets/products/img_42.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 15,
    "discountPriceMad": 20,
    "priceUnit": {
      "fr": "mètre",
      "ar": "متر"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Silicone",
          "ar": "سيليكون"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "Best Mark / Sinolit",
          "ar": "Best Mark / Sinolit"
        }
      },
      {
        "label": {
          "fr": "Effet",
          "ar": "التأثير"
        },
        "value": {
          "fr": "Lumière continue",
          "ar": "إضاءة متصلة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Néon Flex LED Silicone au Mètre | Best Mark",
      "ar": "نيون فليكس LED سيليكون بالمتر | Best Mark"
    },
    "seoDescription": {
      "fr": "Néon Flex LED en silicone haute qualité à 15 DH/m pour éclairage architectural continu.",
      "ar": "نيون فليكس LED من السيليكون عالي الجودة بـ 15 درهم للمتر للإضاءة المعمارية."
    }
  },
  {
    "id": "prod-8106-3",
    "slug": "suspension-moderne-doree-3-boules-verre-bras-courbes-8106-3",
    "reference": "8106/3",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension Moderne Dorée 3 Boules Verre (Bras Courbés)",
      "ar": "ثريا عصرية ذهبية بـ 3 كرات زجاجية (أذرع منحنية)"
    },
    "shortDescription": {
      "fr": "Lustre doré moderne à 3 bras courbés et globes en verre blanc.",
      "ar": "ثريا ذهبية عصرية بـ 3 أذرع منحنية وكرات زجاجية بيضاء."
    },
    "detailedDescription": {
      "fr": "Suspension design 8106/3 en métal doré brossé avec 3 bras élégamment courbés et boules en verre opalin parfaite pour salon.",
      "ar": "ثريا معلقة 8106/3 من المعدن الذهبي بـ 3 أذرع منحنية أنيقة وكرات زجاجية بيضاء مثالية للصالون."
    },
    "image": "/assets/products/img_43.jpg",
    "galleryImages": [
      "/assets/products/img_43.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 450,
    "discountPriceMad": 540,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Lampes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Doré",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Nombre de boules",
          "ar": "عدد الكرات"
        },
        "value": {
          "fr": "3",
          "ar": "3"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal & Verre",
          "ar": "معدن وزجاج"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Suspension Dorée 3 Boules Verre 8106/3",
      "ar": "ثريا ذهبية 3 كرات زجاج 8106/3"
    },
    "seoDescription": {
      "fr": "Suspension moderne 8106/3 dorée à 3 globes en verre opalin pour sublimer votre salon.",
      "ar": "ثريا عصرية 8106/3 ذهبية بـ 3 كرات زجاجية لتزيين الصالون بأناقة."
    }
  },
  {
    "id": "prod-prof-2020-2-3m",
    "slug": "profile-aluminium-led-encastrable-dore-2020-2-3-metres-prof-2020-2-3m",
    "reference": "PROF-2020-2-3M",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Profilé Aluminium LED Encastrable Doré 2020-2 (3 Mètres)",
      "ar": "بروفيل ألومنيوم ليد LED غاطس ذهبي 2020-2 (3 أمتار)"
    },
    "shortDescription": {
      "fr": "Profilé LED large encastrable en aluminium doré 2020-2 (3m).",
      "ar": "بروفيل ألومنيوم ليد عريض غاطس ذهبي 2020-2 (3 أمتار)."
    },
    "detailedDescription": {
      "fr": "Profilé encastrable large 20×20 mm en aluminium anodisé doré avec ailettes et diffuseur opale pour éclairage architectural puissant.",
      "ar": "بروفيل غاطس عريض 20×20 ملم من الألومنيوم الذهبي بأجنحة تثبيت وغطاء ناشر لإضاءة قوية."
    },
    "image": "/assets/products/img_44.jpg",
    "galleryImages": [
      "/assets/products/img_44.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Or (Gold)",
          "ar": "ذهبي"
        }
      },
      {
        "label": {
          "fr": "Dimensions",
          "ar": "المقاس"
        },
        "value": {
          "fr": "2020 / 3M",
          "ar": "2020 / 3 أمتار"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Profilé LED Encastrable Gold 2020-2 / 3M",
      "ar": "بروفيل ألومنيوم LED غاطس ذهبي 2020-2 / 3M"
    },
    "seoDescription": {
      "fr": "Profilé aluminium LED encastrable doré 2020-2 barre de 3m pour faux plafond.",
      "ar": "بروفيل ألومنيوم LED غاطس ذهبي 2020-2 بطول 3 أمتار للأسقف المعلقة."
    }
  },
  {
    "id": "prod-sbt-103-bw",
    "slug": "support-spot-encastrable-triple-aluminium-noir-blanc-sbt-103-bw",
    "reference": "SBT-103-BW",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Triple Aluminium Noir & Blanc",
      "ar": "هيكل سبوت غاطس ثلاثي ألومنيوم أسود وأبيض"
    },
    "shortDescription": {
      "fr": "Support spot triple orientable en aluminium noir et blanc.",
      "ar": "هيكل سبوت ثلاثي قابل للتوجيه من الألومنيوم أسود وأبيض."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable 3 têtes orientables en aluminium finition bicolore cadre noir et intérieur blanc.",
      "ar": "هيكل سبوت غاطس بـ 3 فتحات قابلة للتوجيه من الألومنيوم بإطار أسود وداخل أبيض."
    },
    "image": "/assets/products/img_45.jpg",
    "galleryImages": [
      "/assets/products/img_45.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 95,
    "discountPriceMad": 115,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3 Têtes"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Aluminium",
          "ar": "ألومنيوم"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "أسود وأبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "25 pièces",
          "ar": "25 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Triple Noir & Blanc SBT 103 BW",
      "ar": "هيكل سبوت ثلاثي أسود وأبيض SBT 103 BW"
    },
    "seoDescription": {
      "fr": "Support spot encastrable triple SBT 103 BW en aluminium bicolore pour éclairage professionnel.",
      "ar": "هيكل سبوت غاطس ثلاثي SBT 103 BW من الألومنيوم ثنائي اللون لإضاءة احترافية."
    }
  },
  {
    "id": "prod-sbt-8201",
    "slug": "applique-liseuse-led-flexible-noire-4000k-sbt-8201",
    "reference": "SBT-8201",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Liseuse LED Flexible Noire 4000K",
      "ar": "مصباح قراءة جداري LED مرن أسود 4000K"
    },
    "shortDescription": {
      "fr": "Applique liseuse LED col de cygne flexible noire lumière neutre 4000K.",
      "ar": "مصباح قراءة جداري LED بعنق مرن أسود وإضاءة طبيعية 4000K."
    },
    "detailedDescription": {
      "fr": "Liseuse murale LED noire avec bras flexible orientable à 360° lumière neutre 4000K et interrupteur intégré sur la base.",
      "ar": "مصباح قراءة جداري أسود بذراع مرن يدور 360 درجة وإضاءة 4000K مع زر تشغيل مدمج بالقاعدة."
    },
    "image": "/assets/products/img_46.jpg",
    "galleryImages": [
      "/assets/products/img_46.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 150,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "4000K"
    ],
    "specs": [
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Température",
          "ar": "درجة اللون"
        },
        "value": {
          "fr": "4000K",
          "ar": "4000K"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "50 pièces",
          "ar": "50 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Liseuse LED Flexible SBT-8201 4000K",
      "ar": "مصباح قراءة جداري LED مرن SBT-8201 4000K"
    },
    "seoDescription": {
      "fr": "Applique liseuse murale flexible SBT-8201 noire 4000K idéale pour tête de lit et bureau.",
      "ar": "مصباح قراءة جداري مرن SBT-8201 أسود 4000K مثالي بجانب السرير والمكتب."
    }
  },
  {
    "id": "prod-6915w-bg",
    "slug": "applique-murale-lanterne-marocaine-dore-antique-6915w-bg",
    "reference": "6915W/BG",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Lanterne Marocaine Doré Antique",
      "ar": "مصباح جداري فانوس بنقش هندسي ذهبي عتيق"
    },
    "shortDescription": {
      "fr": "Applique murale extérieure motif géométrique ajouré finition doré antique.",
      "ar": "مصباح جداري خارجي بنقش هندسي مفرغ باللون الذهبي العتيق."
    },
    "detailedDescription": {
      "fr": "Applique murale décorative avec cage cylindrique à motifs orientaux ajourés et toit pagode finition or antique.",
      "ar": "مصباح جداري تزييني بقفص أسطواني ذو نقوش هندسية مفرغة وسقف كلاسيكي باللون الذهبي العتيق."
    },
    "image": "/assets/products/img_47.jpg",
    "galleryImages": [
      "/assets/products/img_47.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 250,
    "discountPriceMad": 300,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Finition",
          "ar": "التشطيب"
        },
        "value": {
          "fr": "Doré Antique",
          "ar": "ذهبي عتيق"
        }
      },
      {
        "label": {
          "fr": "Motif",
          "ar": "التصميم"
        },
        "value": {
          "fr": "Géométrique ajouré",
          "ar": "نقش هندسي مفرغ"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "12 pièces",
          "ar": "12 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Ajourée 6915W/BG | Doré Antique",
      "ar": "مصباح جداري بنقش هندسي 6915W/BG | ذهبي عتيق"
    },
    "seoDescription": {
      "fr": "Applique murale 6915W/BG en doré antique avec motifs géométriques ajourés pour façade et terrasse.",
      "ar": "مصباح جداري 6915W/BG باللون الذهبي العتيق ونقوش هندسية للواجهات والشرفات."
    }
  },
  {
    "id": "prod-6099w-bg",
    "slug": "applique-murale-exterieure-classique-dore-antique-6099w-bg",
    "reference": "6099W/BG",
    "categoryId": "appliques-murales",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Extérieure Classique Doré Antique",
      "ar": "مصباح جداري خارجي كلاسيكي ذهبي عتيق"
    },
    "shortDescription": {
      "fr": "Applique murale extérieure lanterne classique à anneaux doré antique.",
      "ar": "مصباح جداري خارجي بتصميم فانوس كلاسيكي ذهبي عتيق."
    },
    "detailedDescription": {
      "fr": "Applique extérieure élégante avec diffuseur cylindrique en verre ambré et structure doré antique résistante aux intempéries.",
      "ar": "مصباح جداري خارجي أنيق بزجاج أسطواني وهيكل ذهبي عتيق مقاوم للعوامل الجوية."
    },
    "image": "/assets/products/img_49.jpg",
    "galleryImages": [
      "/assets/products/img_49.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 280,
    "discountPriceMad": 340,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Finition",
          "ar": "التشطيب"
        },
        "value": {
          "fr": "Doré Antique",
          "ar": "ذهبي عتيق"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Métal & Verre",
          "ar": "معدن وزجاج"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "12 pièces",
          "ar": "12 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique Murale Classique 6099W/BG | Doré Antique",
      "ar": "مصباح جداري كلاسيكي 6099W/BG | ذهبي عتيق"
    },
    "seoDescription": {
      "fr": "Applique murale extérieure 6099W/BG doré antique solide et raffinée pour murs et entrées.",
      "ar": "مصباح جداري خارجي 6099W/BG باللون الذهبي العتيق متين وأنيق للمداخل والجدران."
    }
  },
  {
    "id": "prod-dp-12v-3a-36w",
    "slug": "transformateur-led-slim-12v-3a-36w-dp-12v-3a-36w",
    "reference": "DP-12V-3A-36W",
    "categoryId": "materiel-electrique",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Transformateur LED Slim 12V 3A 36W",
      "ar": "محول طاقة LED سليم 12 فولت 3 أمبير 36 واط"
    },
    "shortDescription": {
      "fr": "Alimentation LED compacte ventilée 12V DC 3A 36W.",
      "ar": "محول كهربائي LED مدمج 12 فولت 3 أمبير 36 واط."
    },
    "detailedDescription": {
      "fr": "Transformateur Best Mark DP-36W-12V format slim ventilé entrée 100-240V sortie 12V 3A 36W norme CE.",
      "ar": "محول طاقة سليم من Best Mark موديل DP-36W-12V مهوى دخل 100-240 فولت وخرج 12 فولت 3 أمبير 36 واط."
    },
    "image": "/assets/products/img_50.jpg",
    "galleryImages": [
      "/assets/products/img_50.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 75,
    "discountPriceMad": 90,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "36W 12V"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القدرة"
        },
        "value": {
          "fr": "36W",
          "ar": "36 واط"
        }
      },
      {
        "label": {
          "fr": "Sortie",
          "ar": "الخرج"
        },
        "value": {
          "fr": "12V 3A",
          "ar": "12 فولت 3 أمبير"
        }
      },
      {
        "label": {
          "fr": "Norme",
          "ar": "المعيار"
        },
        "value": {
          "fr": "CE",
          "ar": "CE"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "100 pièces",
          "ar": "100 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Transformateur LED 12V 3A 36W | Best Mark",
      "ar": "محول LED 12 فولت 3 أمبير 36 واط | Best Mark"
    },
    "seoDescription": {
      "fr": "Alimentation LED 12V 3A 36W Best Mark fiable et ventilée pour rubans LED.",
      "ar": "محول طاقة LED 12 فولت 3 أمبير 36 واط من Best Mark لشرائط الليد."
    }
  },
  {
    "id": "prod-20355-0-50-bk",
    "slug": "borne-exterieure-jardin-boule-0-50m-noire-20355-0-50-bk",
    "reference": "20355-0.50-BK",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Borne Extérieure Jardin Boule 0.50m Noire",
      "ar": "عمود إضاءة خارجي للحدائق كرة بيضاء 0.50 متر أسود"
    },
    "shortDescription": {
      "fr": "Borne de jardin 50 cm mât noir et globe opalin blanc.",
      "ar": "عمود إنارة للحديقة 50 سم بساق أسود وكرة بيضاء."
    },
    "detailedDescription": {
      "fr": "Potelet d'éclairage extérieur hauteur 0.50m en métal noir avec globe blanc opalin idéal pour allées et jardins.",
      "ar": "عمود إضاءة خارجي بارتفاع 0.50 متر من المعدن الأسود مع كرة بيضاء مثالي للممرات والحدائق."
    },
    "image": "/assets/products/img_51.jpg",
    "galleryImages": [
      "/assets/products/img_51.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 249,
    "discountPriceMad": 300,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "0.50M"
    ],
    "specs": [
      {
        "label": {
          "fr": "Hauteur",
          "ar": "الارتفاع"
        },
        "value": {
          "fr": "0.50 m",
          "ar": "0.50 متر"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir & Blanc",
          "ar": "أسود وأبيض"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "4 pièces",
          "ar": "4 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Borne Jardin Boule 0.50m 20355-(0,50)-BK",
      "ar": "عمود إضاءة حديقة 0.50م 20355-(0,50)-BK"
    },
    "seoDescription": {
      "fr": "Borne extérieure de jardin 20355-(0,50)-BK noire avec globe blanc pour allées et terrasses.",
      "ar": "عمود إضاءة خارجي للحديقة 20355-(0,50)-BK أسود بكرة بيضاء للممرات."
    }
  },
  {
    "id": "prod-mx-5066-3000k-bk",
    "slug": "applique-murale-up-down-led-ip65-noire-3000k-mx-5066-3000k-bk",
    "reference": "MX-5066/3000K-BK",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Noire 3000K",
      "ar": "مصباح جداري مزدوج الإضاءة LED IP65 أسود 3000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down noire lumière chaude 3000K IP65.",
      "ar": "مصباح جداري عصري بإضاءة للأعلى والأسفل أسود دافئ 3000K مقاوم للماء IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3×3W étanche IP65 finition noire diffusant un faisceau lumineux chaud 3000K vers le haut et le bas.",
      "ar": "مصباح جداري LED بقوة 3×3 واط مقاوم للماء IP65 باللون الأسود يوزع إضاءة دافئة 3000K للأعلى والأسفل."
    },
    "image": "/assets/products/img_52.jpg",
    "galleryImages": [
      "/assets/products/img_52.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 199,
    "discountPriceMad": 240,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "3000K Noir"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القوة"
        },
        "value": {
          "fr": "3×3W",
          "ar": "3×3 واط"
        }
      },
      {
        "label": {
          "fr": "Couleur lumière",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "3000K",
          "ar": "3000K دافئ"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "الحماية"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "20 pièces",
          "ar": "20 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Noire 3000K MX-5066",
      "ar": "مصباح جداري LED مزدوج أسود 3000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark MX-5066 noire IP65 3000K pour façade jardin et terrasse.",
      "ar": "مصباح جداري عصري من Best Mark موديل MX-5066 أسود IP65 3000K للواجهات والحدائق."
    }
  },
  {
    "id": "prod-20351-sn",
    "slug": "piquet-jardin-exterieur-inox-sn-20351-sn",
    "reference": "20351-SN",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Piquet Jardin Extérieur Inox (SN)",
      "ar": "مصباح وتد للحدائق ستانلس ستيل (SN)"
    },
    "shortDescription": {
      "fr": "Borne piquet à planter en acier inoxydable avec lamelles anti-éblouissement.",
      "ar": "مصباح حديقة بغرس أرضي من الستانلس ستيل مع حلقات حجب التوهج."
    },
    "detailedDescription": {
      "fr": "Piquet d'éclairage extérieur en inox brossé (SN) avec diffuseur à lamelles idéal pour pelouses massifs et bordures.",
      "ar": "مصباح وتد خارجي من الستانلس ستيل المصقول مع حلقات معدنية مثالي لغرسه في العشب والحدائق."
    },
    "image": "/assets/products/img_53.jpg",
    "galleryImages": [
      "/assets/products/img_53.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 149,
    "discountPriceMad": 180,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Inox (SN)",
          "ar": "ستانلس ستيل"
        }
      },
      {
        "label": {
          "fr": "Installation",
          "ar": "التركيب"
        },
        "value": {
          "fr": "À piquer",
          "ar": "غرس أرضي"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "6 pièces",
          "ar": "6 قطع"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Piquet Jardin Inox 20351-SN | Éclairage Extérieur",
      "ar": "مصباح وتد حدائق ستانلس 20351-SN | إنارة خارجية"
    },
    "seoDescription": {
      "fr": "Piquet de jardin extérieur en inox 20351-SN résistant aux intempéries pour éclairage paysager.",
      "ar": "مصباح وتد للحدائق 20351-SN من الستانلس ستيل مقاوم للعوامل الجوية لإضاءة الحدائق."
    }
  },
  {
    "id": "prod-qd-1-bk-pvc",
    "slug": "support-spot-encastrable-rond-profond-pvc-noir-qd-1-bk-pvc",
    "reference": "QD-1-BK-PVC",
    "categoryId": "eclairage-led",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Support Spot Encastrable Rond Profond PVC Noir",
      "ar": "هيكل سبوت غاطس دائري عميق PVC أسود"
    },
    "shortDescription": {
      "fr": "Support spot rond profond anti-éblouissement en PVC noir.",
      "ar": "هيكل سبوت دائري عميق مانع للتوهج من الـ PVC الأسود."
    },
    "detailedDescription": {
      "fr": "Support spot encastrable rond QD-1 en PVC noir mat à bord arrondi profond pour un confort visuel optimal.",
      "ar": "هيكل سبوت غاطس دائري QD-1 من الـ PVC الأسود المطفي بتصميم عميق مريح للعين."
    },
    "image": "/assets/products/img_54.jpg",
    "galleryImages": [
      "/assets/products/img_54.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 12,
    "discountPriceMad": 15,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "Standard"
    ],
    "specs": [
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "PVC",
          "ar": "PVC"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir",
          "ar": "أسود"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "200 pièces",
          "ar": "200 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Support Spot Rond PVC Noir QD-1 | Anti-Éblouissement",
      "ar": "هيكل سبوت دائري PVC أسود QD-1 | مانع للتوهج"
    },
    "seoDescription": {
      "fr": "Support spot encastrable rond QD-1 en PVC noir design profond anti-éblouissement à petit prix.",
      "ar": "هيكل سبوت غاطس دائري QD-1 من الـ PVC الأسود بتصميم عميق مانع للتوهج وثمن مناسب."
    }
  },
  {
    "id": "prod-mx-5066-6000k-wh",
    "slug": "applique-murale-up-down-led-ip65-blanche-6000k-mx-5066-6000k-wh",
    "reference": "MX-5066/6000K-WH",
    "categoryId": "appliques-murales",
    "brandId": "brand-best-mark",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Applique Murale Up & Down LED IP65 Blanche 6000K",
      "ar": "مصباح جداري مزدوج الإضاءة LED IP65 أبيض 6000K"
    },
    "shortDescription": {
      "fr": "Applique murale moderne double faisceau Up & Down blanche lumière froide 6000K IP65.",
      "ar": "مصباح جداري عصري بإضاءة للأعلى والأسفل أبيض بارد 6000K مقاوم للماء IP65."
    },
    "detailedDescription": {
      "fr": "Applique murale LED 3×3W étanche IP65 finition blanche diffusant un faisceau lumineux blanc froid 6000K haut et bas.",
      "ar": "مصباح جداري LED بقوة 3×3 واط مقاوم للماء IP65 باللون الأبيض يوزع إضاءة بيضاء نقية 6000K للأعلى والأسفل."
    },
    "image": "/assets/products/img_55.jpg",
    "galleryImages": [
      "/assets/products/img_55.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 199,
    "discountPriceMad": 240,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "6000K Blanc"
    ],
    "specs": [
      {
        "label": {
          "fr": "Puissance",
          "ar": "القوة"
        },
        "value": {
          "fr": "3×3W",
          "ar": "3×3 واط"
        }
      },
      {
        "label": {
          "fr": "Couleur lumière",
          "ar": "الإضاءة"
        },
        "value": {
          "fr": "6000K",
          "ar": "6000K أبيض"
        }
      },
      {
        "label": {
          "fr": "Protection",
          "ar": "الحماية"
        },
        "value": {
          "fr": "IP65",
          "ar": "IP65"
        }
      },
      {
        "label": {
          "fr": "Colisage",
          "ar": "التعبئة"
        },
        "value": {
          "fr": "20 pièces",
          "ar": "20 قطعة"
        }
      }
    ],
    "relatedIds": [],
    "seoTitle": {
      "fr": "Applique LED Up & Down IP65 Blanche 6000K MX-5066",
      "ar": "مصباح جداري LED مزدوج أبيض 6000K MX-5066"
    },
    "seoDescription": {
      "fr": "Applique murale moderne Best Mark MX-5066 blanche IP65 6000K pour intérieur et extérieur.",
      "ar": "مصباح جداري عصري من Best Mark موديل MX-5066 أبيض IP65 6000K للداخل والخارج."
    }
  },
  {
    "id": "prod-sidoti-9980",
    "slug": "plafonnier-led-cristal-rond-telecommande-9980",
    "reference": "9980-400 / 9980-500",
    "categoryId": "plafonniers-led",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "residential",
    "name": {
      "fr": "Plafonnier LED Cristal Rond avec Télécommande SIDOTI 9980",
      "ar": "مصباح سقفي LED كريستال دائري مع جهاز تحكم عن بعد 9980"
    },
    "shortDescription": {
      "fr": "Plafonnier LED rond à couronne en cristal taillé, diffuseur central texturé et télécommande incluse.",
      "ar": "مصباح سقفي دائري بإطار من الكريستال المزخرف وإضاءة LED مركزية مع جهاز تحكم عن بعد."
    },
    "detailedDescription": {
      "fr": "Plafonnier LED décoratif SIDOTI série 9980 doté d’un anneau périphérique en blocs de cristal transparent et d’un centre lumineux à effet givré. Livré avec télécommande permettant de régler l’intensité et la température de couleur (3000K / 4000K / 6000K) pour salon, chambre ou hall d’entrée.",
      "ar": "مصباح سقفي عصري من علامة SIDOTI موديل 9980 يتميز بإطار دائري من قطع الكريستال الشفاف مع قرص إضاءة وسطي بتصميم أنيق. يأتي مع جهاز تحكم عن بعد لتغيير شدة ولون الإضاءة (أبيض دافئ، محايد، بارد) ومثالي للصالونات وغرف النوم والمداخل."
    },
    "image": "/assets/products/img_109.jpg",
    "galleryImages": [
      "/assets/products/img_109.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 290,
    "discountPriceMad": 350,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 20,
    "availabilityStatus": "in_stock",
    "variants": [
      "9980-400 (Ø 400 mm) — 290 MAD",
      "9980-500 (Ø 500 mm) — 360 MAD"
    ],
    "specs": [
      {
        "label": {
          "fr": "Références",
          "ar": "المراجع"
        },
        "value": {
          "fr": "9980-400 (Ø 400 mm) / 9980-500 (Ø 500 mm)",
          "ar": "9980-400 (400 مم) / 9980-500 (500 مم)"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "SIDOTI",
          "ar": "SIDOTI"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Cristal taillé & Aluminium noir",
          "ar": "كريستال وألمنيوم أسود"
        }
      },
      {
        "label": {
          "fr": "Contrôle",
          "ar": "التحكم"
        },
        "value": {
          "fr": "Télécommande incluse (3 couleurs + variateur)",
          "ar": "جهاز تحكم عن بعد (3 ألوان + تعديل الشدة)"
        }
      },
      {
        "label": {
          "fr": "Colisage carton",
          "ar": "تعبئة الكرتون"
        },
        "value": {
          "fr": "5 pièces",
          "ar": "5 قطع"
        }
      }
    ],
    "relatedIds": [
      "prod-sidoti-7710",
      "prod-sidoti-9119"
    ],
    "seoTitle": {
      "fr": "Plafonnier LED Cristal Rond Télécommande SIDOTI 9980",
      "ar": "مصباح سقفي LED كريستال مع تيليكوموند SIDOTI 9980"
    },
    "seoDescription": {
      "fr": "Plafonnier LED cristal SIDOTI 9980 disponible en Ø 400 mm et Ø 500 mm avec télécommande pour salon et chambre.",
      "ar": "مصباح سقفي كريستال LED موديل 9980 متوفر بمقاس 400 و500 مم مع جهاز تحكم عن بعد."
    }
  },
  {
    "id": "prod-sidoti-9119",
    "slug": "suspension-led-petale-cristal-telecommande-9119",
    "reference": "9119-400 / 9119-500",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "residential",
    "name": {
      "fr": "Suspension LED Pétale Cristal & Acrylique avec Télécommande SIDOTI 9119",
      "ar": "ثريا معلقة LED بتصميم بتلات الكريستال مع تيليكوموند 9119"
    },
    "shortDescription": {
      "fr": "Suspension LED design à pétales en acrylique effet cristal étoilé et câble réglable avec télécommande.",
      "ar": "ثريا معلقة عصرية بتصميم بتلات مزخرفة بتأثير الكريستال المضيء مع جهاز تحكم عن بعد."
    },
    "detailedDescription": {
      "fr": "Suspension luminaire SIDOTI 9119 alliant un dôme central lumineux et des pétales translucides micro-texturés qui diffusent la lumière avec élégance. Fournie avec télécommande pour ajuster l’ambiance lumineuse dans les salons, salles à manger ou suites.",
      "ar": "ثريا معلقة فاخرة من SIDOTI موديل 9119 تجمع بين وحدة إضاءة وسطية وبتلات شفافة مزخرفة بنقاط مضيئة تمنح توزيعاً ناعماً وراقياً للضوء. مزودة بجهاز تحكم عن بعد وأسلاك تعليق قابلة للتعديل."
    },
    "image": "/assets/products/img_110.jpg",
    "galleryImages": [
      "/assets/products/img_110.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "pendant",
    "priceMad": 520,
    "discountPriceMad": 620,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 15,
    "availabilityStatus": "in_stock",
    "variants": [
      "9119-400 (Ø 400 mm) — 520 MAD",
      "9119-500 (Ø 500 mm) — 690 MAD"
    ],
    "specs": [
      {
        "label": {
          "fr": "Références",
          "ar": "المراجع"
        },
        "value": {
          "fr": "9119-400 (Ø 400 mm) / 9119-500 (Ø 500 mm)",
          "ar": "9119-400 (400 مم) / 9119-500 (500 مم)"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "SIDOTI",
          "ar": "SIDOTI"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Acrylique cristal étoilé & Métal gris",
          "ar": "أكريليك كريستالي ومعدن رمادي"
        }
      },
      {
        "label": {
          "fr": "Contrôle",
          "ar": "التحكم"
        },
        "value": {
          "fr": "Télécommande incluse (3 couleurs + variateur)",
          "ar": "جهاز تحكم عن بعد (3 ألوان + تعديل الشدة)"
        }
      },
      {
        "label": {
          "fr": "Colisage carton",
          "ar": "تعبئة الكرتون"
        },
        "value": {
          "fr": "5 pièces",
          "ar": "5 قطع"
        }
      }
    ],
    "relatedIds": [
      "prod-sidoti-9980",
      "prod-sidoti-5002"
    ],
    "seoTitle": {
      "fr": "Suspension LED Pétale Cristal SIDOTI 9119 avec Télécommande",
      "ar": "ثريا معلقة LED بتلات كريستال SIDOTI 9119"
    },
    "seoDescription": {
      "fr": "Suspension moderne SIDOTI 9119 effet cristal étoilé avec télécommande, formats Ø 400 mm et Ø 500 mm.",
      "ar": "ثريا معلقة عصرية SIDOTI 9119 بتصميم بتلات الكريستال وجهاز تحكم عن بعد."
    }
  },
  {
    "id": "prod-sidoti-5002",
    "slug": "suspension-led-anneau-cannele-blanc-5002",
    "reference": "5002-400 / 5002-500",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Anneau Cannelé Blanc Mat 3 Couleurs SIDOTI 5002",
      "ar": "ثريا معلقة LED دائرية بيضاء بتصميم مضلع (3 ألوان إضاءة) 5002"
    },
    "shortDescription": {
      "fr": "Suspension LED circulaire blanche à finition cannelée et éclairage intérieur 3 températures (3000K / 4000K / 6000K).",
      "ar": "ثريا دائرية معلقة باللون الأبيض المضلع مع إضاءة داخلية بـ 3 درجات ألوان."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu architectural SIDOTI 5002 en anneau cannelé blanc mat. Son diffuseur interne offre trois températures de lumière (blanc chaud, blanc neutre et blanc froid) adaptées aux salons contemporains, salles à manger et bureaux.",
      "ar": "ثريا معلقة بتصميم معماري حديث من SIDOTI موديل 5002 باللون الأبيض المطفي ذي الحواف المضلعة. توفر 3 درجات إضاءة (دافئة، محايدة، وباردة) مع أسلاك تعليق قابلة للتعديل للصالونات والمكاتب."
    },
    "image": "/assets/products/img_111.jpg",
    "galleryImages": [
      "/assets/products/img_111.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "pendant",
    "priceMad": 330,
    "discountPriceMad": 390,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "5002-400 (Ø 400 mm) — 330 MAD",
      "5002-500 (Ø 500 mm) — 420 MAD"
    ],
    "specs": [
      {
        "label": {
          "fr": "Références",
          "ar": "المراجع"
        },
        "value": {
          "fr": "5002-400 (Ø 400 mm) / 5002-500 (Ø 500 mm)",
          "ar": "5002-400 (400 مم) / 5002-500 (500 مم)"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Blanc mat cannelé",
          "ar": "أبيض مطفي مضلع"
        }
      },
      {
        "label": {
          "fr": "Température couleur",
          "ar": "درجات الإضاءة"
        },
        "value": {
          "fr": "3000K / 4000K / 6000K (3 couleurs)",
          "ar": "3000K / 4000K / 6000K (3 ألوان)"
        }
      },
      {
        "label": {
          "fr": "Colisage carton",
          "ar": "تعبئة الكرتون"
        },
        "value": {
          "fr": "5 pièces",
          "ar": "5 قطع"
        }
      }
    ],
    "relatedIds": [
      "prod-sidoti-5001",
      "prod-sidoti-5003"
    ],
    "seoTitle": {
      "fr": "Suspension LED Anneau Cannelé Blanc SIDOTI 5002",
      "ar": "ثريا معلقة LED بيضاء دائرية SIDOTI 5002"
    },
    "seoDescription": {
      "fr": "Suspension anneau cannelé blanc SIDOTI 5002 avec 3 températures de couleur, disponible en 400 et 500 mm.",
      "ar": "ثريا معلقة دائرية بيضاء مضلعة SIDOTI 5002 بثلاثة ألوان إضاءة."
    }
  },
  {
    "id": "prod-sidoti-9006-1",
    "slug": "suspension-led-anneau-bois-fonce-noir-9006-500-1",
    "reference": "9006-500-1",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Anneau Bois Foncé & Noir 3 Couleurs SIDOTI 9006-500-1",
      "ar": "ثريا معلقة LED دائرية خشب داكن وأسود (3 ألوان إضاءة) 9006-500-1"
    },
    "shortDescription": {
      "fr": "Suspension LED circulaire ø 500 mm finition bois noyer foncé et fixations noir mat à 3 températures d’éclairage.",
      "ar": "ثريا دائرية عصرية قطر 500 مم من الخشب الداكن والأسود المطفي بثلاثة ألوان إضاءة."
    },
    "detailedDescription": {
      "fr": "Suspension design SIDOTI 9006-500-1 associant des lames cintrées effet bois foncé à une structure centrale noir mat. Diffuseur acrylique haute luminosité avec 3 modes d’éclairage (chaud, neutre, froid) idéal pour séjours, restaurants et bureaux.",
      "ar": "ثريا معلقة فاخرة موديل 9006-500-1 بتصميم دائري يجمع بين الخشب الداكن والهيكل المعدني الأسود. مزودة بإضاءة LED عالية الجودة بثلاث درجات ألوان، مثالية للصالونات والمكاتب والمطاعم."
    },
    "image": "/assets/products/img_112.jpg",
    "galleryImages": [
      "/assets/products/img_112.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "pendant",
    "priceMad": 590,
    "discountPriceMad": 690,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 15,
    "availabilityStatus": "in_stock",
    "variants": [
      "Ø 500 mm — 3000K / 4000K / 6000K"
    ],
    "specs": [
      {
        "label": {
          "fr": "Référence",
          "ar": "المرجع"
        },
        "value": {
          "fr": "9006-500-1",
          "ar": "9006-500-1"
        }
      },
      {
        "label": {
          "fr": "Diamètre",
          "ar": "القطر"
        },
        "value": {
          "fr": "Ø 500 mm",
          "ar": "500 مم"
        }
      },
      {
        "label": {
          "fr": "Finitions",
          "ar": "التشطيب"
        },
        "value": {
          "fr": "Bois foncé & Métal noir mat",
          "ar": "خشب داكن ومعدن أسود مطفي"
        }
      },
      {
        "label": {
          "fr": "Température couleur",
          "ar": "درجات الإضاءة"
        },
        "value": {
          "fr": "3000K / 4000K / 6000K",
          "ar": "3000K / 4000K / 6000K"
        }
      },
      {
        "label": {
          "fr": "Colisage carton",
          "ar": "تعبئة الكرتون"
        },
        "value": {
          "fr": "5 pièces",
          "ar": "5 قطع"
        }
      }
    ],
    "relatedIds": [
      "prod-sidoti-9006-2",
      "prod-sidoti-5003"
    ],
    "seoTitle": {
      "fr": "Suspension LED Anneau Bois Foncé SIDOTI 9006-500-1",
      "ar": "ثريا معلقة LED خشب داكن SIDOTI 9006-500-1"
    },
    "seoDescription": {
      "fr": "Suspension circulaire Ø 500 mm en bois foncé et noir mat SIDOTI 9006-500-1 avec 3 températures de lumière.",
      "ar": "ثريا دائرية 500 مم من الخشب الداكن والأسود SIDOTI 9006-500-1 بـ 3 ألوان إضاءة."
    }
  },
  {
    "id": "prod-sidoti-5001",
    "slug": "suspension-led-anneau-cannele-noir-5001",
    "reference": "5001-400 / 5001-500",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Anneau Cannelé Noir Mat 3 Couleurs SIDOTI 5001",
      "ar": "ثريا معلقة LED دائرية سوداء بتصميم مضلع (3 ألوان إضاءة) 5001"
    },
    "shortDescription": {
      "fr": "Suspension LED circulaire noir mat à structure cannelée et éclairage intérieur 3 températures de couleur.",
      "ar": "ثريا دائرية معلقة باللون الأسود المطفي المضلع مع إضاءة داخلية بـ 3 درجات ألوان."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu SIDOTI 5001 en finition noir mat cannelé, parfait pour un intérieur moderne ou industriel chic. Offre 3 ambiances lumineuses (3000K, 4000K, 6000K) et un câble de suspension ajustable.",
      "ar": "ثريا معلقة عصرية موديل 5001 باللون الأسود المطفي ذي الحواف المضلعة، تمنح لمسة فخامة للصالونات والمطابخ والمكاتب مع 3 خيارات لإضاءة LED (دافئ، محايد، بارد)."
    },
    "image": "/assets/products/img_113.jpg",
    "galleryImages": [
      "/assets/products/img_113.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "pendant",
    "priceMad": 330,
    "discountPriceMad": 390,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 25,
    "availabilityStatus": "in_stock",
    "variants": [
      "5001-400 (Ø 400 mm) — 330 MAD",
      "5001-500 (Ø 500 mm) — 420 MAD"
    ],
    "specs": [
      {
        "label": {
          "fr": "Références",
          "ar": "المراجع"
        },
        "value": {
          "fr": "5001-400 (Ø 400 mm) / 5001-500 (Ø 500 mm)",
          "ar": "5001-400 (400 مم) / 5001-500 (500 مم)"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Noir mat cannelé",
          "ar": "أسود مطفي مضلع"
        }
      },
      {
        "label": {
          "fr": "Température couleur",
          "ar": "درجات الإضاءة"
        },
        "value": {
          "fr": "3000K / 4000K / 6000K (3 couleurs)",
          "ar": "3000K / 4000K / 6000K (3 ألوان)"
        }
      },
      {
        "label": {
          "fr": "Colisage carton",
          "ar": "تعبئة الكرتون"
        },
        "value": {
          "fr": "5 pièces",
          "ar": "5 قطع"
        }
      }
    ],
    "relatedIds": [
      "prod-sidoti-5002",
      "prod-sidoti-5003"
    ],
    "seoTitle": {
      "fr": "Suspension LED Anneau Cannelé Noir SIDOTI 5001",
      "ar": "ثريا معلقة LED سوداء دائرية SIDOTI 5001"
    },
    "seoDescription": {
      "fr": "Suspension anneau cannelé noir mat SIDOTI 5001 avec 3 températures de couleur, disponible en 400 et 500 mm.",
      "ar": "ثريا معلقة دائرية سوداء مضلعة SIDOTI 5001 بثلاثة ألوان إضاءة."
    }
  },
  {
    "id": "prod-sidoti-5003",
    "slug": "suspension-led-anneau-cannele-marron-5003",
    "reference": "5003-400 / 5003-500",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": false,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Anneau Cannelé Marron Noyer 3 Couleurs SIDOTI 5003",
      "ar": "ثريا معلقة LED دائرية بلون الخشب البني المضلع (3 ألوان إضاءة) 5003"
    },
    "shortDescription": {
      "fr": "Suspension LED circulaire finition marron noyer cannelé avec rosace noire et 3 températures d’éclairage.",
      "ar": "ثريا دائرية معلقة باللون البني الخشبي المضلع مع قاعدة سوداء و3 درجات إضاءة."
    },
    "detailedDescription": {
      "fr": "Luminaire suspendu SIDOTI 5003 combinant une teinte marron chaleureuse effet bois cannelé et une rosace de plafond noire. Éclairage LED intégré commutable en 3000K, 4000K et 6000K.",
      "ar": "ثريا معلقة أنيقة موديل 5003 بتشطيب بني خشبي مضلع دافئ وقاعدة تثبيت سوداء، مزودة بإضاءة LED بـ 3 درجات ألوان تناسب غرف المعيشة والمطاعم والمكاتب."
    },
    "image": "/assets/products/img_114.jpg",
    "galleryImages": [
      "/assets/products/img_114.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "pendant",
    "priceMad": 330,
    "discountPriceMad": 390,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 20,
    "availabilityStatus": "in_stock",
    "variants": [
      "5003-400 (Ø 400 mm) — 330 MAD",
      "5003-500 (Ø 500 mm) — 420 MAD"
    ],
    "specs": [
      {
        "label": {
          "fr": "Références",
          "ar": "المراجع"
        },
        "value": {
          "fr": "5003-400 (Ø 400 mm) / 5003-500 (Ø 500 mm)",
          "ar": "5003-400 (400 مم) / 5003-500 (500 مم)"
        }
      },
      {
        "label": {
          "fr": "Couleur",
          "ar": "اللون"
        },
        "value": {
          "fr": "Marron noyer cannelé",
          "ar": "بني خشبي مضلع"
        }
      },
      {
        "label": {
          "fr": "Température couleur",
          "ar": "درجات الإضاءة"
        },
        "value": {
          "fr": "3000K / 4000K / 6000K (3 couleurs)",
          "ar": "3000K / 4000K / 6000K (3 ألوان)"
        }
      },
      {
        "label": {
          "fr": "Colisage carton",
          "ar": "تعبئة الكرتون"
        },
        "value": {
          "fr": "5 pièces",
          "ar": "5 قطع"
        }
      }
    ],
    "relatedIds": [
      "prod-sidoti-5001",
      "prod-sidoti-5002"
    ],
    "seoTitle": {
      "fr": "Suspension LED Anneau Cannelé Marron SIDOTI 5003",
      "ar": "ثريا معلقة LED بنية دائرية SIDOTI 5003"
    },
    "seoDescription": {
      "fr": "Suspension anneau cannelé marron noyer SIDOTI 5003 avec 3 températures de couleur, disponible en 400 et 500 mm.",
      "ar": "ثريا معلقة دائرية بنية مضلعة SIDOTI 5003 بثلاثة ألوان إضاءة."
    }
  },
  {
    "id": "prod-sidoti-9006-2",
    "slug": "suspension-led-anneau-bois-clair-blanc-9006-500-2",
    "reference": "9006-500-2",
    "categoryId": "suspensions-modernes",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "both",
    "name": {
      "fr": "Suspension LED Anneau Bois Clair & Blanc 3 Couleurs SIDOTI 9006-500-2",
      "ar": "ثريا معلقة LED دائرية خشب فاتح وأبيض (3 ألوان إضاءة) 9006-500-2"
    },
    "shortDescription": {
      "fr": "Suspension LED circulaire Ø 500 mm finition chêne clair naturel avec touches noires et rosace blanche, 3 couleurs d’éclairage.",
      "ar": "ثريا دائرية عصرية قطر 500 مم من الخشب الفاتح والقاعدة البيضاء بثلاثة ألوان إضاءة."
    },
    "detailedDescription": {
      "fr": "Suspension scandinave moderne SIDOTI 9006-500-2 mariant des arcs en bois clair naturel, une armature blanche et des attaches noires contrastées. Éclairage LED doux et puissant à 3 températures (3000K / 4000K / 6000K).",
      "ar": "ثريا معلقة بتصميم إسكندنافي عصري موديل 9006-500-2 تجمع بين الخشب الطبيعي الفاتح والهيكل الأبيض مع لمسات تثبيت سوداء، وتوفر إضاءة LED بثلاث درجات ألوان للصالونات وغرف الطعام."
    },
    "image": "/assets/products/img_115.jpg",
    "galleryImages": [
      "/assets/products/img_115.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "pendant",
    "priceMad": 590,
    "discountPriceMad": 690,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 15,
    "availabilityStatus": "in_stock",
    "variants": [
      "Ø 500 mm — 3000K / 4000K / 6000K"
    ],
    "specs": [
      {
        "label": {
          "fr": "Référence",
          "ar": "المرجع"
        },
        "value": {
          "fr": "9006-500-2",
          "ar": "9006-500-2"
        }
      },
      {
        "label": {
          "fr": "Diamètre",
          "ar": "القطر"
        },
        "value": {
          "fr": "Ø 500 mm",
          "ar": "500 مم"
        }
      },
      {
        "label": {
          "fr": "Finitions",
          "ar": "التشطيب"
        },
        "value": {
          "fr": "Bois chêne clair & Blanc",
          "ar": "خشب طبيعي فاتح وأبيض"
        }
      },
      {
        "label": {
          "fr": "Température couleur",
          "ar": "درجات الإضاءة"
        },
        "value": {
          "fr": "3000K / 4000K / 6000K",
          "ar": "3000K / 4000K / 6000K"
        }
      },
      {
        "label": {
          "fr": "Colisage carton",
          "ar": "تعبئة الكرتون"
        },
        "value": {
          "fr": "5 pièces",
          "ar": "5 قطع"
        }
      }
    ],
    "relatedIds": [
      "prod-sidoti-9006-1",
      "prod-sidoti-5002"
    ],
    "seoTitle": {
      "fr": "Suspension LED Anneau Bois Clair SIDOTI 9006-500-2",
      "ar": "ثريا معلقة LED خشب فاتح SIDOTI 9006-500-2"
    },
    "seoDescription": {
      "fr": "Suspension circulaire Ø 500 mm en bois clair naturel et blanc SIDOTI 9006-500-2 avec 3 températures de lumière.",
      "ar": "ثريا دائرية 500 مم من الخشب الفاتح والأبيض SIDOTI 9006-500-2 بـ 3 ألوان إضاءة."
    }
  },
  {
    "id": "prod-sidoti-7710",
    "slug": "plafonnier-led-cristal-paille-or-telecommande-7710",
    "reference": "7710-400 / 7710-500",
    "categoryId": "plafonniers-led",
    "brandId": "",
    "featured": true,
    "published": true,
    "isDemo": false,
    "application": "residential",
    "name": {
      "fr": "Plafonnier LED Cristal Sculpté Effet Or avec Télécommande SIDOTI 7710",
      "ar": "مصباح سقفي LED كريستال مزخرف بلمسة ذهبية مع تيليكوموند 7710"
    },
    "shortDescription": {
      "fr": "Plafonnier LED rond à contour cristal sculpté et centre étoilé pailleté doré, livré avec télécommande.",
      "ar": "مصباح سقفي دائري بإطار كريستال منحوت وقرص وسطي بلمسة ذهبية مضيئة مع جهاز تحكم عن بعد."
    },
    "detailedDescription": {
      "fr": "Plafonnier LED SIDOTI 7710 offrant un rebord épais en cristal moulé brillant et un diffuseur central parsemé de paillettes dorées pour un rendu lumineux chaleureux et raffiné. Télécommande incluse pour varier l’intensité et la couleur.",
      "ar": "مصباح سقفي فاخر من SIDOTI موديل 7710 يتميز بحافة سميكة من الكريستال المنحوت ومركز مضيء مزين بحبيبات ذهبية لامعة. يأتي مع جهاز تحكم عن بعد لتعديل شدة ولون الإضاءة بكل سهولة."
    },
    "image": "/assets/products/img_116.jpg",
    "galleryImages": [
      "/assets/products/img_116.jpg"
    ],
    "imageFocus": "object-center",
    "schematic": "led",
    "priceMad": 290,
    "discountPriceMad": 340,
    "priceUnit": {
      "fr": "pièce",
      "ar": "قطعة"
    },
    "stockQuantity": 20,
    "availabilityStatus": "in_stock",
    "variants": [
      "7710-400 (Ø 400 mm) — 290 MAD",
      "7710-500 (Ø 500 mm) — 330 MAD"
    ],
    "specs": [
      {
        "label": {
          "fr": "Références",
          "ar": "المراجع"
        },
        "value": {
          "fr": "7710-400 (Ø 400 mm) / 7710-500 (Ø 500 mm)",
          "ar": "7710-400 (400 مم) / 7710-500 (500 مم)"
        }
      },
      {
        "label": {
          "fr": "Marque",
          "ar": "العلامة"
        },
        "value": {
          "fr": "SIDOTI",
          "ar": "SIDOTI"
        }
      },
      {
        "label": {
          "fr": "Matériau",
          "ar": "المادة"
        },
        "value": {
          "fr": "Cristal sculpté & Diffuseur pailleté or",
          "ar": "كريستال منحوت وقرص بلمسة ذهبية"
        }
      },
      {
        "label": {
          "fr": "Contrôle",
          "ar": "التحكم"
        },
        "value": {
          "fr": "Télécommande incluse (3 couleurs + variateur)",
          "ar": "جهاز تحكم عن بعد (3 ألوان + تعديل الشدة)"
        }
      },
      {
        "label": {
          "fr": "Colisage carton",
          "ar": "تعبئة الكرتون"
        },
        "value": {
          "fr": "5 pièces",
          "ar": "5 قطع"
        }
      }
    ],
    "relatedIds": [
      "prod-sidoti-9980",
      "prod-sidoti-9119"
    ],
    "seoTitle": {
      "fr": "Plafonnier LED Cristal Effet Or SIDOTI 7710",
      "ar": "مصباح سقفي LED كريستال ذهبي SIDOTI 7710"
    },
    "seoDescription": {
      "fr": "Plafonnier LED cristal sculpté et pailleté or SIDOTI 7710 avec télécommande, disponible en Ø 400 et Ø 500 mm.",
      "ar": "مصباح سقفي كريستال LED بلمسة ذهبية SIDOTI 7710 مع جهاز تحكم عن بعد."
    }
  },
];

export const SEED_HOMEPAGE_SECTIONS: HomepageSectionConfig[] = [
  {
    id: 'hero',
    sectionKey: 'hero',
    displayOrder: 1,
    visible: true,
    bgImage: HERO_IMAGE,
    eyebrowFr: 'Équipements Électriques • Éclairage Public • Solutions Domotiques',
    eyebrowAr: 'المعدات الكهربائية • الإنارة العمومية • الحلول الذكية',
    titleFr: 'Votre partenaire de confiance en Équipements Électriques, Éclairage Public et Solutions Domotiques',
    titleAr: 'شريككم الموثوق في المعدات الكهربائية والإنارة العمومية والحلول الذكية (Domotique)',
    subtitleFr:
      'Découvrez une large gamme de produits de qualité pour répondre aux besoins des professionnels et des particuliers.',
    subtitleAr: 'اكتشفوا مجموعة واسعة من المنتجات عالية الجودة لتلبية احتياجات المهنيين والأفراد.',
    primaryBtnLabelFr: 'Découvrir nos produits',
    primaryBtnLabelAr: 'اكتشف منتجاتنا',
    primaryBtnLink: '/products',
    secondaryBtnLabelFr: 'Voir le panier',
    secondaryBtnLabelAr: 'عرض السلة',
    secondaryBtnLink: 'quote_drawer',
  },
  {
    id: 'categories',
    sectionKey: 'categories',
    displayOrder: 2,
    visible: true,
    eyebrowFr: 'Gammes de produits',
    eyebrowAr: 'تشكيلة المنتجات',
    titleFr: 'Nos spécialités pour tous vos projets',
    titleAr: 'تخصصاتنا لجميع مشاريعكم',
    subtitleFr:
      'Équipements Électriques, Éclairage Public et Solutions Domotiques pour bâtiments, chantiers et espaces résidentiels.',
    subtitleAr:
      'المعدات الكهربائية، الإنارة العمومية والحلول الذكية (Domotique) للمشاريع والأوراش والمباني.',
    featuredCategoryIds: [],
  },
  {
    id: 'why_us',
    sectionKey: 'why_us',
    displayOrder: 3,
    visible: true,
    eyebrowFr: 'Engagements qualité',
    eyebrowAr: 'معايير الجودة',
    titleFr: 'Pourquoi choisir notre entreprise ?',
    titleAr: 'لماذا تختارون شركتنا؟',
  },
  {
    id: 'featured_products',
    sectionKey: 'featured_products',
    displayOrder: 4,
    visible: true,
    eyebrowFr: 'Sélection démonstrative',
    eyebrowAr: 'اختيارات نموذجية',
    titleFr: 'Produits phares du catalogue',
    titleAr: 'منتجات مختارة من الكتالوج',
    subtitleFr:
      'Contenu de démonstration : les références, variantes et visuels ci-dessous illustrent la structure du catalogue en attendant l’importation de vos fiches réelles.',
    subtitleAr:
      'محتوى تجريبي: المراجع والأبعاد والصور المعروضة أدناه تمثل بنية الكتالوج في انتظار إدراج منتجاتكم الفعلية.',
    featuredProductIds: ['prod-1', 'prod-2', 'prod-3', 'prod-9', 'prod-11', 'prod-13'],
  },
  {
    id: 'promo_banner',
    sectionKey: 'promo_banner',
    displayOrder: 5,
    visible: false,
    eyebrowFr: 'Offre Spéciale Chantiers & Entreprises',
    eyebrowAr: 'عرض خاص للمقاولات والمشاريع',
    titleFr: 'Tarifs dégressifs en MAD sur commandes groupées',
    titleAr: 'أسعار تفضيلية بالدرهم المغربي للطلبات بالجملة',
    subtitleFr:
      'Préparez votre liste de devis en ligne et recevez une offre chiffrée sous 24h ouvrées.',
    subtitleAr: 'أعدوا قائمة طلب عرض السعر عبر الموقع واحصلوا على تسعير دقيق خلال 24 ساعة.',
    primaryBtnLabelFr: 'Demander un devis',
    primaryBtnLabelAr: 'اطلب عرض سعر',
    primaryBtnLink: '/products',
  },
  {
    id: 'about_preview',
    sectionKey: 'about_preview',
    displayOrder: 6,
    visible: true,
    bgImage: ABOUT_WAREHOUSE_IMAGE,
    eyebrowFr: 'À propos de nous',
    eyebrowAr: 'نبذة عنا',
    titleFr: 'Un partenaire fiable pour les professionnels et les particuliers au Maroc',
    titleAr: 'مورد مهني موثوق للمعدات الكهربائية والإنارة العمومية والحلول الذكية في المغرب',
    bodyFr:
      'Nous accompagnons les entreprises, installateurs électriciens, architectes et particuliers dans l’approvisionnement en Équipements Électriques, Éclairage Public et Solutions Domotiques. Notre priorité repose sur la clarté de l’offre, la disponibilité des gammes essentielles et la réactivité sur chaque demande de devis.',
    bodyAr:
      'نواكب الشركات والمقاولات والكهربائيين والأفراد في التزود بالمعدات الكهربائية، الإنارة العمومية والحلول الذكية (Domotique). نركز على وضوح المواصفات وتوفر الفئات الأساسية وسرعة الاستجابة لكل طلب عرض سعر.',
    primaryBtnLabelFr: 'Découvrir notre entreprise',
    primaryBtnLabelAr: 'تعرفوا على شركتنا',
    primaryBtnLink: '/about',
  },
  {
    id: 'cta_banner',
    sectionKey: 'cta_banner',
    displayOrder: 7,
    visible: true,
    titleFr: 'Besoin d’un produit ou d’un devis ? Contactez notre équipe dès aujourd’hui.',
    titleAr: 'هل تبحثون عن منتج معين أو ترغبون في الحصول على عرض سعر؟ تواصلوا معنا اليوم.',
    subtitleFr:
      'Transmettez vos références par formulaire ou discutez directement avec un conseiller sur WhatsApp.',
    subtitleAr: 'أرسلوا مراجعكم عبر نموذج الطلب أو تواصلوا مباشرة مع فريقنا عبر واتساب.',
    primaryBtnLabelFr: 'Contacter notre équipe',
    primaryBtnLabelAr: 'تواصلوا مع فريقنا',
    primaryBtnLink: '/contact',
    secondaryBtnLabelFr: 'Discuter sur WhatsApp',
    secondaryBtnLabelAr: 'تواصل عبر واتساب',
  },
];

export const SEED_WEBSITE_CONTENT: WebsiteContentRecord[] = [
  {
    id: 'about_us',
    contentKey: 'about_us',
    titleFr: 'À propos de STE SAM RISE',
    titleAr: 'من نحن — شركة STE SAM RISE',
    subtitleFr:
      'Votre spécialiste au Maroc en Équipements Électriques, Éclairage Public et Solutions Domotiques.',
    subtitleAr:
      'شريككم المتخصص في المغرب للمعدات الكهربائية، الإنارة العمومية والحلول الذكية (Domotique).',
    bodyFr:
      'STE SAM RISE est structurée pour répondre aux besoins quotidiens d’approvisionnement en Équipements Électriques, Éclairage Public et Solutions Domotiques. Que vous gériez un chantier, un projet d’infrastructure ou des travaux résidentiels, nous centralisons les gammes essentielles dans un parcours clair et professionnel.',
    bodyAr:
      'تأسست شركة STE SAM RISE لتلبية متطلبات التزود اليومي بالمعدات الكهربائية، الإنارة العمومية والحلول الذكية (Domotique). سواء كنتم تديرون مشروعاً عمومياً أو ورش بناء أو مشروعاً سكنياً، نوفر لكم تشكيلة منظمة ضمن واجهة احترافية واضحة.',
    missionTitleFr: 'Notre mission',
    missionTitleAr: 'رسالتنا',
    missionBodyFr:
      'Simplifier l’accès aux équipements électriques, à l’éclairage public et aux solutions domotiques fiables au Maroc, grâce à une information produit structurée, une écoute technique attentive et des devis établis avec transparence.',
    missionBodyAr:
      'تيسير الحصول على المعدات الكهربائية وحلول الإنارة العمومية والأنظمة الذكية الموثوقة في المغرب من خلال مواصفات تقنية دقيقة وخدمة مرافقة سريعة وعروض أسعار شفافة.',
    visionTitleFr: 'Notre vision',
    visionTitleAr: 'رؤيتنا',
    visionBodyFr:
      'Devenir une référence de confiance pour l’approvisionnement B2B et particulier en réunissant sous une même enseigne Équipements Électriques, Éclairage Public et Solutions Domotiques.',
    visionBodyAr:
      'أن نكون المرجع الأول لثقة المهنيين والأفراد عبر الجمع تحت سقف واحد بين المعدات الكهربائية، الإنارة العمومية والحلول الذكية (Domotique).',
  },
  {
    id: 'company_values',
    contentKey: 'company_values',
    titleFr: 'Nos valeurs',
    titleAr: 'قيمنا',
    items: [
      {
        id: 'val-1',
        titleFr: 'Fiabilité technique',
        titleAr: 'الموثوقية الفنية',
        descriptionFr:
          'Priorité à la conformité d’usage et à la durabilité des matériaux proposés sur chaque poste.',
        descriptionAr: 'الاهتمام بجودة الخامات وملاءمتها الفعلية لمتطلبات التركيب والسلامة.',
      },
      {
        id: 'val-2',
        titleFr: 'Clarté & transparence',
        titleAr: 'الوضوح والشفافية',
        descriptionFr: 'Des fiches structurées et des offres chiffrées sur mesure sans promesses artificielles.',
        descriptionAr: 'بطاقات منتجات منظمة وعروض أسعار مخصصة دون مبالغة أو وعود غير دقيقة.',
      },
      {
        id: 'val-3',
        titleFr: 'Réactivité commerciale',
        titleAr: 'سرعة الاستجابة',
        descriptionFr: 'Traitement rapide des demandes de devis pour limiter les arrêts sur vos chantiers.',
        descriptionAr: 'معالجة سريعة لطلبات عروض الأسعار لدعم استمرارية أعمالكم ومشاريعكم.',
      },
      {
        id: 'val-4',
        titleFr: 'Proximité client',
        titleAr: 'خدمة متمحورة حول العميل',
        descriptionFr:
          'Un accompagnement humain adapté aussi bien aux acheteurs industriels qu’aux particuliers.',
        descriptionAr: 'مرافقة عملية تناسب فرق المشتريات الصناعية والمهنيين والأفراد على حد سواء.',
      },
    ],
  },
  {
    id: 'services',
    contentKey: 'services',
    titleFr: 'Nos engagements & services',
    titleAr: 'خدماتنا والتزاماتنا',
    bodyFr:
      'Chaque commande ou demande de devis fait l’objet d’une vérification attentive des références, diamètres, calibres ou sections demandés afin de vous orienter vers des produits pleinement adaptés à votre installation.',
    bodyAr:
      'يخضع كل طلب عرض سعر أو استفسار لمراجعة دقيقة للمراجع والأبعاد والقدرات المطلوبة لضمان توجيهكم نحو الحلول الأنسب لمشاريعكم.',
    items: [
      {
        id: 'srv-1',
        titleFr: 'Qualité des produits',
        titleAr: 'جودة المنتجات',
        descriptionFr:
          'Sélection rigoureuse d’équipements électriques, d’éclairage public et de solutions domotiques conformes aux exigences des projets modernes.',
        descriptionAr:
          'انتقاء دقيق للمعدات الكهربائية وحلول الإنارة العمومية والأنظمة الذكية بما يلائم متطلبات المشاريع الحديثة.',
      },
      {
        id: 'srv-2',
        titleFr: 'Large choix de références',
        titleAr: 'تنوع كبير في المنتجات',
        descriptionFr:
          'Des solutions complémentaires réunies au même endroit : Équipements Électriques, Éclairage Public et Solutions Domotiques.',
        descriptionAr:
          'حلول متكاملة في مكان واحد: المعدات الكهربائية، الإنارة العمومية، والحلول الذكية (Domotique).',
      },
      {
        id: 'srv-3',
        titleFr: 'Prix compétitifs',
        titleAr: 'أسعار تنافسية',
        descriptionFr:
          'Offres étudiées sur devis pour les entreprises du bâtiment, industriels, électriciens et particuliers.',
        descriptionAr: 'عروض مدروسة حسب الطلب لشركات البناء والمصانع والكهربائيين والأفراد.',
      },
      {
        id: 'srv-4',
        titleFr: 'Service client professionnel',
        titleAr: 'خدمة عملاء احترافية',
        descriptionFr:
          'Conseil réactif par téléphone, formulaire ou WhatsApp pour identifier la référence exacte adaptée à votre besoin.',
        descriptionAr: 'توجيه تقني سريع عبر الهاتف أو النموذج أو واتساب لتحديد المرجع المناسب بدقة.',
      },
    ],
  },
  {
    id: 'contact_page',
    contentKey: 'contact_page',
    titleFr: 'Contactez notre équipe',
    titleAr: 'اتصلوا بفريقنا',
    subtitleFr:
      'Une question sur une référence, un besoin en volume ou une demande de devis ? Remplissez le formulaire ci-dessous ou utilisez nos coordonnées directes.',
    subtitleAr:
      'هل لديكم استفسار حول مرجع معين أو حاجة لكميات مهنية أو طلب عرض سعر؟ عبئوا النموذج أدناه أو تواصلوا معنا مباشرة.',
  },
  {
    id: 'footer_nav',
    contentKey: 'footer_nav',
    titleFr: 'Site vitrine et catalogue B2B/B2C configurable.',
    titleAr: 'موقع شركة وكتالوج منتجات قابل للتخصيص.',
    bodyFr: 'Tous droits réservés.',
    bodyAr: 'جميع الحقوق محفوظة.',
    items: [
      { id: 'home', titleFr: 'Accueil', titleAr: 'الرئيسية', descriptionFr: '/', descriptionAr: '/' },
      { id: 'about', titleFr: 'À propos', titleAr: 'من نحن', descriptionFr: '/about', descriptionAr: '/about' },
      { id: 'products', titleFr: 'Produits', titleAr: 'المنتجات', descriptionFr: '/products', descriptionAr: '/products' },
      { id: 'categories', titleFr: 'Catégories', titleAr: 'الفئات', descriptionFr: '/categories', descriptionAr: '/categories' },
      { id: 'brands', titleFr: 'Marques', titleAr: 'العلامات التجارية', descriptionFr: '/brands', descriptionAr: '/brands' },
      { id: 'contact', titleFr: 'Contact', titleAr: 'اتصل بنا', descriptionFr: '/contact', descriptionAr: '/contact' },
    ],
  },
];

export const SEED_COMPANY_SETTINGS: CompanySettingsRecord = {
  id: 'main',
  companyNameFr: 'STE SAM RISE',
  companyNameAr: 'شركة STE SAM RISE',
  logoUrl: DEFAULT_LOGO_URL,
  shortDescriptorFr:
    'Équipements Électriques • Éclairage Public • Solutions Domotiques au Maroc.',
  shortDescriptorAr:
    'المعدات الكهربائية • الإنارة العمومية • الحلول الذكية (Domotique) في المغرب.',
  phone: '+212 6 61 85 59 18',
  whatsapp: '212661855918',
  email: 'contact@stesamgold.example',
  addressFr: 'Marrakech, Maroc',
  addressAr: 'مراكش، المغرب',
  cityFr: 'Marrakech',
  cityAr: 'مراكش',
  countryFr: 'Maroc',
  countryAr: 'المغرب',
  googleMapsUrl: 'https://maps.google.com/?q=33.5731,-7.5898',
  mapLat: '33.5731° N',
  mapLng: '7.5898° W',
  facebookUrl: '',
  instagramUrl: '',
  linkedinUrl: '',
  businessHoursFr: 'Lundi – Vendredi : 08h30 – 18h00 · Samedi : 08h30 – 13h00',
  businessHoursAr: 'الإثنين – الجمعة: 08:30 – 18:00 · السبت: 08:30 – 13:00',
  currency: 'MAD',
  defaultLanguage: 'fr',
  showPrices: true,
  enableQuoteCart: true,
  maintenanceMode: false,
};

export const SEED_SEO_SETTINGS: SeoSettingsRecord[] = [
  {
    id: 'home',
    pageKey: 'home',
    titleFr: 'STE SAM RISE – Équipements Électriques • Éclairage Public • Solutions Domotiques',
    titleAr: 'شركة STE SAM RISE – المعدات الكهربائية • الإنارة العمومية • الحلول الذكية',
    descriptionFr:
      'Fournisseur professionnel au Maroc : Équipements Électriques, Éclairage Public et Solutions Domotiques. Demandez votre devis.',
    descriptionAr:
      'مورد مهني في المغرب: المعدات الكهربائية، الإنارة العمومية والحلول الذكية (Domotique). اطلبوا عرض سعر.',
    ogTitleFr: 'STE SAM RISE – Équipements Électriques • Éclairage Public • Solutions Domotiques',
    ogTitleAr: 'شركة STE SAM RISE – المعدات الكهربائية • الإنارة العمومية • الحلول الذكية',
    ogDescriptionFr: 'Équipements Électriques, Éclairage Public et Solutions Domotiques au Maroc.',
    ogDescriptionAr: 'المعدات الكهربائية، الإنارة العمومية والحلول الذكية في المغرب.',
    ogImage: HERO_IMAGE,
  },
  {
    id: 'about',
    pageKey: 'about',
    titleFr: 'À propos – STE SAM RISE | Équipements Électriques & Éclairage Public',
    titleAr: 'من نحن – شركة STE SAM RISE | المعدات الكهربائية والإنارة العمومية',
    descriptionFr:
      'Découvrez notre entreprise, notre mission, nos valeurs et notre expertise en Équipements Électriques, Éclairage Public et Solutions Domotiques au Maroc.',
    descriptionAr: 'تعرفوا على رسالتنا ورؤيتنا وخدماتنا في المعدات الكهربائية، الإنارة العمومية والحلول الذكية بالمغرب.',
    ogTitleFr: 'À propos de STE SAM RISE',
    ogTitleAr: 'من نحن — شركة STE SAM RISE',
    ogDescriptionFr: 'Spécialiste en Équipements Électriques, Éclairage Public et Solutions Domotiques au Maroc.',
    ogDescriptionAr: 'متخصصون في المعدات الكهربائية، الإنارة العمومية والحلول الذكية بالمغرب.',
    ogImage: ABOUT_WAREHOUSE_IMAGE,
  },
  {
    id: 'products',
    pageKey: 'products',
    titleFr: 'Catalogue Produits – STE SAM RISE | Équipements Électriques & Éclairage',
    titleAr: 'كتالوج المنتجات – شركة STE SAM RISE | المعدات الكهربائية والإنارة',
    descriptionFr:
      'Parcourez notre catalogue d’Équipements Électriques, Éclairage Public et Solutions Domotiques au Maroc.',
    descriptionAr: 'تصفحوا كتالوج المعدات الكهربائية، الإنارة العمومية والحلول الذكية في المغرب واطلبوا عرض سعر.',
    ogTitleFr: 'Catalogue Produits STE SAM RISE',
    ogTitleAr: 'كتالوج منتجات STE SAM RISE',
    ogDescriptionFr: 'Catalogue complet avec prix en MAD et demande de devis en ligne.',
    ogDescriptionAr: 'كتالوج متكامل بالأسعار بالدرهم المغربي وطلب عروض الأسعار.',
    ogImage: IMG_PENDANT_LAMP,
  },
  {
    id: 'categories',
    pageKey: 'categories',
    titleFr: 'Catégories – STE SAM RISE | Équipements Électriques & Domotique',
    titleAr: 'فئات المنتجات – شركة STE SAM RISE | الكهرباء والإنارة والحلول الذكية',
    descriptionFr:
      'Toutes nos gammes : Équipements Électriques, Éclairage Public et Solutions Domotiques.',
    descriptionAr: 'جميع الفئات: المعدات الكهربائية، الإنارة العمومية والحلول الذكية (Domotique).',
    ogTitleFr: 'Catégories STE SAM RISE',
    ogTitleAr: 'فئات STE SAM RISE',
    ogDescriptionFr: 'Explorez nos familles de produits techniques.',
    ogDescriptionAr: 'اكتشفوا جميع فئات منتجاتنا التقنية.',
    ogImage: IMG_CABLES_BREAKERS,
  },
  {
    id: 'brands',
    pageKey: 'brands',
    titleFr: 'Marques Partenaires – STE SAM RISE Maroc',
    titleAr: 'العلامات التجارية والشركاء – شركة STE SAM RISE',
    descriptionFr:
      'Découvrez nos partenaires spécialisés en Équipements Électriques, Éclairage Public et Solutions Domotiques.',
    descriptionAr: 'شركاؤنا في مجال المعدات الكهربائية، الإنارة العمومية والحلول الذكية.',
    ogTitleFr: 'Marques & Partenaires STE SAM RISE',
    ogTitleAr: 'العلامات التجارية STE SAM RISE',
    ogDescriptionFr: 'Réseau de fabricants et partenaires spécialisés.',
    ogDescriptionAr: 'شبكة الموردين والشركاء.',
    ogImage: DEFAULT_LOGO_URL,
  },
  {
    id: 'contact',
    pageKey: 'contact',
    titleFr: 'Contact & Devis – STE SAM RISE Maroc',
    titleAr: 'اتصل بنا – طلب عرض سعر في المغرب | شركة STE SAM RISE',
    descriptionFr:
      'Contactez notre équipe commerciale par formulaire, téléphone ou WhatsApp pour tout devis en Équipements Électriques, Éclairage Public et Solutions Domotiques.',
    descriptionAr: 'تواصلوا معنا عبر الهاتف أو واتساب أو نموذج الاتصال للحصول على عرض سعر في المعدات الكهربائية، الإنارة العمومية والحلول الذكية.',
    ogTitleFr: 'Contact STE SAM RISE',
    ogTitleAr: 'تواصل مع شركة STE SAM RISE',
    ogDescriptionFr: 'Service commercial et technique au Maroc.',
    ogDescriptionAr: 'خدمة المبيعات والاستشارات التقنية بالمغرب.',
    ogImage: DEFAULT_LOGO_URL,
  },
];

export const SEED_MEDIA_ASSETS: MediaAssetRecord[] = [
  {
    id: 'media-logo',
    url: DEFAULT_LOGO_URL,
    fileName: 'Navy_Gold_Industrial_Power_Logo.png',
    folder: 'general',
    mimeType: 'image/png',
    sizeBytes: 128000,
    uploadedBy: 'system',
  },
  {
    id: 'media-hero',
    url: HERO_IMAGE,
    fileName: 'hero_industrial_supplies.jpg',
    folder: 'homepage',
    mimeType: 'image/jpeg',
    sizeBytes: 245000,
    uploadedBy: 'system',
  },
  {
    id: 'media-about',
    url: ABOUT_WAREHOUSE_IMAGE,
    fileName: 'about_industrial_warehouse.jpg',
    folder: 'homepage',
    mimeType: 'image/jpeg',
    sizeBytes: 215000,
    uploadedBy: 'system',
  },
  {
    id: 'media-pendant',
    url: IMG_PENDANT_LAMP,
    fileName: 'product_modern_pendant_lamp.jpg',
    folder: 'products',
    mimeType: 'image/jpeg',
    sizeBytes: 184000,
    uploadedBy: 'system',
  },
  {
    id: 'media-wall-lamp',
    url: IMG_WALL_LAMP,
    fileName: 'product_modern_wall_lamp.jpg',
    folder: 'products',
    mimeType: 'image/jpeg',
    sizeBytes: 172000,
    uploadedBy: 'system',
  },
  {
    id: 'media-table-lamp',
    url: IMG_TABLE_LAMP,
    fileName: 'product_modern_table_lamp.jpg',
    folder: 'products',
    mimeType: 'image/jpeg',
    sizeBytes: 169000,
    uploadedBy: 'system',
  },
  {
    id: 'media-cables',
    url: IMG_CABLES_BREAKERS,
    fileName: 'cat_electrical_cables_breakers.jpg',
    folder: 'categories',
    mimeType: 'image/jpeg',
    sizeBytes: 196000,
    uploadedBy: 'system',
  },
  {
    id: 'media-switches',
    url: IMG_SWITCHES_LED,
    fileName: 'cat_switches_led_lighting.jpg',
    folder: 'categories',
    mimeType: 'image/jpeg',
    sizeBytes: 188000,
    uploadedBy: 'system',
  },
  {
    id: 'media-bolts',
    url: IMG_BOLTS_SCREWS,
    fileName: 'cat_bolts_screws_nuts.jpg',
    folder: 'categories',
    mimeType: 'image/jpeg',
    sizeBytes: 204000,
    uploadedBy: 'system',
  },
  {
    id: 'media-anchors',
    url: IMG_ANCHORS_HW,
    fileName: 'cat_anchors_hardware.jpg',
    folder: 'categories',
    mimeType: 'image/jpeg',
    sizeBytes: 192000,
    uploadedBy: 'system',
  },
];
