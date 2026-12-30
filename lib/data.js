// All photos live in /public/images so the site works offline too.
const img = (id) => `/images/${id}.jpg`;

export const SITE = {
  name: "املاک دهدشت",
  tagline: "مشاور املاک معتبر",
  description:
    "املاک دهدشت؛ خرید، فروش، رهن و اجاره ملک در دهدشت و استان کهگیلویه و بویراحمد با مشاوره تخصصی، کارشناسی ارزش ملک و قرارداد مطمئن.",
  phone: "۰۹۱۷ ۱۲۳ ۴۵۶۷",
  phoneHref: "tel:+989171234567",
  landline: "۰۷۴ ۳۳۲۲ ۱۱۰۰",
  landlineHref: "tel:+987433221100",
  whatsapp: "https://wa.me/989171234567",
  email: "info@amlakdehdasht.ir",
  address: "دهدشت، بلوار شهید مطهری، روبروی پارک ملت، ساختمان املاک دهدشت",
  hours: "شنبه تا پنجشنبه، ۹ صبح تا ۸ شب",
  consultant: "سعید رضایی",
  consultantRole: "مشاور ارشد املاک",
};

export const DEAL_TYPES = [
  { value: "sale", label: "فروش" },
  { value: "rent", label: "اجاره" },
  { value: "mortgage", label: "رهن کامل" },
];

export const PROPERTY_TYPES = ["آپارتمان", "ویلا", "خانه", "زمین", "مغازه"];

export const properties = [
  {
    slug: "apartment-120-modern-center",
    title: "آپارتمان ۱۲۰ متری مدرن",
    city: "دهدشت",
    citySlug: "dehdasht",
    district: "بلوار شهید بهشتی",
    dealType: "sale",
    propertyType: "آپارتمان",
    price: 3200000000,
    area: 120,
    bedrooms: 3,
    bathrooms: 2,
    parking: true,
    yearBuilt: "۱۴۰۱",
    floor: "طبقه ۳ از ۵",
    images: [img("photo-1600047509807-ba8f99d2cdde"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1512917774080-9991f1c4c750")],
    features: ["آسانسور", "پارکینگ اختصاصی", "بالکن", "انباری", "کابینت ام‌دی‌اف", "پکیج دیواری"],
    description:
      "آپارتمانی نوساز و خوش‌نقشه در قلب دهدشت با نورگیری عالی و دسترسی آسان به مراکز خرید و ادارات. ساختمان دارای آسانسور، پارکینگ و انباری مستقل است و آماده تحویل و سکونت می‌باشد.",
    featured: true,
    publishedAt: "۱۴۰۴/۰۳/۱۲",
  },
  {
    slug: "villa-duplex-garden-valiasr",
    title: "ویلای دوبلکس باغی",
    city: "دهدشت",
    citySlug: "dehdasht",
    district: "شهرک ولیعصر",
    dealType: "sale",
    propertyType: "ویلا",
    price: 5800000000,
    area: 260,
    bedrooms: 4,
    bathrooms: 3,
    parking: true,
    yearBuilt: "۱۳۹۹",
    floor: "۲ طبقه",
    images: [img("photo-1600596542815-ffad4c1539a9"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1613490493576-7fde63acd811")],
    features: ["حیاط اختصاصی", "باغچه", "پارکینگ سرپوشیده", "تراس", "درب ریموت", "شهرک آرام"],
    description:
      "ویلایی دوبلکس با حیاط بزرگ و چشم‌انداز زیبا در یکی از بهترین شهرک‌های دهدشت. مناسب برای خانواده‌های پرجمعیت که به دنبال آرامش، فضای سبز و حریم خصوصی هستند.",
    featured: true,
    publishedAt: "۱۴۰۴/۰۳/۰۸",
  },
  {
    slug: "rent-apartment-95-talaghani",
    title: "اجاره آپارتمان ۹۵ متری",
    city: "دهدشت",
    citySlug: "dehdasht",
    district: "خیابان طالقانی",
    dealType: "rent",
    propertyType: "آپارتمان",
    deposit: 300000000,
    rent: 12000000,
    price: 12000000,
    area: 95,
    bedrooms: 2,
    bathrooms: 1,
    parking: false,
    yearBuilt: "۱۳۹۸",
    floor: "طبقه ۲ از ۴",
    images: [img("photo-1600585154526-990dced4db0d"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1600585154340-be6161a56a0c")],
    features: ["بازسازی شده", "پکیج دیواری", "بالکن", "نزدیک به بازار", "مناسب زوج جوان"],
    description:
      "آپارتمانی تمیز و آماده سکونت در خیابان طالقانی دهدشت. فاصله کم تا بازار، مدرسه و مرکز بهداشت آن را به گزینه‌ای عالی برای خانواده‌های جوان تبدیل کرده است.",
    featured: true,
    publishedAt: "۱۴۰۴/۰۳/۰۵",
  },
  {
    slug: "house-180-central",
    title: "خانه ویلایی ۱۸۰ متری",
    city: "دهدشت",
    citySlug: "dehdasht",
    district: "مرکز شهر",
    dealType: "sale",
    propertyType: "خانه",
    price: 2950000000,
    area: 180,
    bedrooms: 3,
    bathrooms: 2,
    parking: true,
    yearBuilt: "۱۳۹۶",
    floor: "۱ طبقه",
    images: [img("photo-1568605114967-8130f3a36994"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1570129477492-45c003edd2be")],
    features: ["حیاط ۱۲۰ متری", "پارکینگ", "بازسازی کامل", "دسترسی عالی", "سند تک‌برگ"],
    description:
      "خانه‌ای ویلایی با حیاط بزرگ در مرکز دهدشت. ساختمان به‌تازگی بازسازی شده و با امکانات کامل آماده انتقال سند است.",
    featured: false,
    publishedAt: "۱۴۰۴/۰۲/۲۸",
  },
  {
    slug: "mortgage-apartment-85-farhangian",
    title: "رهن کامل آپارتمان ۸۵ متری",
    city: "دهدشت",
    citySlug: "dehdasht",
    district: "شهرک فرهنگیان",
    dealType: "mortgage",
    propertyType: "آپارتمان",
    price: 900000000,
    area: 85,
    bedrooms: 2,
    bathrooms: 1,
    parking: true,
    yearBuilt: "۱۴۰۰",
    floor: "طبقه ۱ از ۳",
    images: [img("photo-1600585154340-be6161a56a0c"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1600047509807-ba8f99d2cdde")],
    features: ["رهن کامل", "پارکینگ", "انباری", "آسانسور", "محیط آرام"],
    description:
      "آپارتمان تمیز در شهرک فرهنگیان دهدشت، مناسب برای رهن کامل. بدون هزینه اضافه و آماده تحویل فوری.",
    featured: false,
    publishedAt: "۱۴۰۴/۰۲/۲۰",
  },
  {
    slug: "land-300-sepasi",
    title: "زمین ۳۰۰ متری با سند تک‌برگ",
    city: "دهدشت",
    citySlug: "dehdasht",
    district: "بلوار امام",
    dealType: "sale",
    propertyType: "زمین",
    price: 2100000000,
    area: 300,
    bedrooms: null,
    bathrooms: null,
    parking: false,
    yearBuilt: null,
    floor: "بر اصلی",
    images: [img("photo-1500382017468-9049fed747ef"), img("photo-1464822759023-fed622ff2c3b"), img("photo-1449824913935-59a10b8d2000")],
    features: ["سند تک‌برگ", "بر ۱۲ متری", "جواز ساخت", "آب و برق و گاز", "موقعیت سرمایه‌ای"],
    description:
      "زمینی با موقعیت عالی در بلوار امام دهدشت. مناسب برای ساخت ویلایی یا سرمایه‌گذاری بلندمدت؛ مدارک کامل و آماده انتقال است.",
    featured: false,
    publishedAt: "۱۴۰۴/۰۲/۱۴",
  },
  {
    slug: "shop-45-central",
    title: "مغازه ۴۵ متری بر اصلی",
    city: "دهدشت",
    citySlug: "dehdasht",
    district: "مرکز شهر",
    dealType: "sale",
    propertyType: "مغازه",
    price: 4500000000,
    area: 45,
    bedrooms: null,
    bathrooms: 1,
    parking: false,
    yearBuilt: "۱۳۹۵",
    floor: "همکف",
    images: [img("photo-1441986300917-64674bd600d8"), img("photo-1449824913935-59a10b8d2000"), img("photo-1477959858617-67f85cf4f1df")],
    features: ["بر اصلی", "پاخور خوب", "کرکره برقی", "سرویس بهداشتی", "سند اداری"],
    description:
      "مغازه‌ای با پاخور عالی در ضلع اصلی مرکز شهر دهدشت. مناسب برای هر نوع کسب‌وکار؛ قابل تبدیل به دو واحد تجاری.",
    featured: false,
    publishedAt: "۱۴۰۴/۰۲/۰۹",
  },
  {
    slug: "apartment-140-pardis",
    title: "آپارتمان ۱۴۰ متری نوساز",
    city: "دهدشت",
    citySlug: "dehdasht",
    district: "شهرک پردیس",
    dealType: "sale",
    propertyType: "آپارتمان",
    price: 4150000000,
    area: 140,
    bedrooms: 3,
    bathrooms: 2,
    parking: true,
    yearBuilt: "۱۴۰۳",
    floor: "طبقه ۴ از ۶",
    images: [img("photo-1512917774080-9991f1c4c750"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1600596542815-ffad4c1539a9")],
    features: ["نوساز", "آسانسور", "پارکینگ", "لابی مدرن", "ویو عالی", "تحویل فوری"],
    description:
      "واحد نوسازی در بهترین برج شهرک پردیس دهدشت با ویوی باز و امکانات کامل رفاهی. مناسب برای سکونت یا سرمایه‌گذاری.",
    featured: false,
    publishedAt: "۱۴۰۴/۰۲/۰۲",
  },
  {
    slug: "rent-house-200-valiasr",
    title: "رهن و اجاره خانه ویلایی ۲۰۰ متری",
    city: "دهدشت",
    citySlug: "dehdasht",
    district: "شهرک ولیعصر",
    dealType: "rent",
    propertyType: "خانه",
    deposit: 500000000,
    rent: 15000000,
    price: 15000000,
    area: 200,
    bedrooms: 4,
    bathrooms: 2,
    parking: true,
    yearBuilt: "۱۳۹۷",
    floor: "۱ طبقه",
    images: [img("photo-1570129477492-45c003edd2be"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1568605114967-8130f3a36994")],
    features: ["حیاط بزرگ", "پارکینگ", "چاه آب", "محیط آرام", "مناسب خانواده"],
    description:
      "خانه‌ای ویلایی با حیاط بزرگ در شهرک ولیعصر دهدشت. فضای سبز و پارکینگ محوطه از مزایای این ملک است.",
    featured: false,
    publishedAt: "۱۴۰۴/۰۱/۲۶",
  },
  {
    slug: "villa-yasuj",
    title: "ویلای ییلاقی در یاسوج",
    city: "یاسوج",
    citySlug: "yasuj",
    district: "کوهساران",
    dealType: "sale",
    propertyType: "ویلا",
    price: 6500000000,
    area: 320,
    bedrooms: 4,
    bathrooms: 3,
    parking: true,
    yearBuilt: "۱۴۰۰",
    floor: "۲ طبقه",
    images: [img("photo-1613490493576-7fde63acd811"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1464822759023-fed622ff2c3b")],
    features: ["ویو کوهستان", "حیاط اختصاصی", "شومینه", "پارکینگ", "سند تک‌برگ"],
    description:
      "ویلایی ییلاقی با ویوی بی‌نظیر کوهستان در یاسوج؛ انتخابی عالی برای سفرهای آخر هفته یا سکونت دائم.",
    featured: false,
    publishedAt: "۱۴۰۴/۰۱/۱۸",
  },
  {
    slug: "apartment-115-gachsaran",
    title: "آپارتمان ۱۱۵ متری گچساران",
    city: "گچساران",
    citySlug: "gachsaran",
    district: "بلوار بسیج",
    dealType: "sale",
    propertyType: "آپارتمان",
    price: 2800000000,
    area: 115,
    bedrooms: 3,
    bathrooms: 1,
    parking: true,
    yearBuilt: "۱۳۹۹",
    floor: "طبقه ۲ از ۵",
    images: [img("photo-1600047509807-ba8f99d2cdde"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1600585154526-990dced4db0d")],
    features: ["آسانسور", "پارکینگ", "بازسازی شده", "دسترسی عالی"],
    description:
      "واحد مسکونی خوش‌نقشه در بلوار بسیج گچساران با دسترسی مناسب به مراکز شهر و امکانات رفاهی.",
    featured: false,
    publishedAt: "۱۴۰۴/۰۱/۱۱",
  },
  {
    slug: "rent-apartment-80-behbahan",
    title: "اجاره آپارتمان ۸۰ متری بهبهان",
    city: "بهبهان",
    citySlug: "behbahan",
    district: "خیابان دانشگاه",
    dealType: "rent",
    propertyType: "آپارتمان",
    deposit: 200000000,
    rent: 9000000,
    price: 9000000,
    area: 80,
    bedrooms: 2,
    bathrooms: 1,
    parking: false,
    yearBuilt: "۱۳۹۷",
    floor: "طبقه ۱ از ۳",
    images: [img("photo-1600585154340-be6161a56a0c"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753086-00f18fb6b3ea"), img("photo-1512917774080-9991f1c4c750")],
    features: ["آماده سکونت", "نزدیک دانشگاه", "بالکن", "پکیج"],
    description:
      "آپارتمانی دنج و روشن در خیابان دانشگاه بهبهان؛ مناسب زوج‌های جوان و دانشجویان.",
    featured: false,
    publishedAt: "۱۴۰۴/۰۱/۰۴",
  },
];

// The first gallery photo is the cover used on cards.
properties.forEach((item) => {
  item.image = item.images[0];
});

export const cities = [
  {
    slug: "dehdasht",
    name: "دهدشت",
    tagline: "مرکز شهرستان کهگیلویه",
    image: img("photo-1449824913935-59a10b8d2000", 900),
  },
  {
    slug: "yasuj",
    name: "یاسوج",
    tagline: "پایتخت طبیعت ایران",
    image: img("photo-1464822759023-fed622ff2c3b", 900),
  },
  {
    slug: "gachsaran",
    name: "گچساران",
    tagline: "قطب نفت و صنعت",
    image: img("photo-1477959858617-67f85cf4f1df", 900),
  },
  {
    slug: "behbahan",
    name: "بهبهان",
    tagline: "شهر همسایه و پررونق",
    image: img("photo-1480714378408-67cf0d13bc1b", 900),
  },
];

export const services = [
  {
    slug: "buy-sell",
    icon: "key",
    title: "خرید و فروش ملک",
    short: "پیدا کردن ملک مناسب و فروش سریع با قیمت واقعی بازار.",
    description:
      "از بازدید و کارشناسی تا مذاکره و انتقال سند، همه مراحل خرید یا فروش ملک را با شما همراه هستیم. فایل‌های ما پیش از انتشار بررسی و ارزش‌گذاری می‌شوند تا معامله‌ای مطمئن و منصفانه داشته باشید.",
    points: ["بازدید هماهنگ و رایگان", "مذاکره حرفه‌ای قیمت", "بررسی مدارک و اصالت سند", "همراهی تا دفترخانه"],
  },
  {
    slug: "rent",
    icon: "doc",
    title: "رهن و اجاره",
    short: "اجاره سریع و مطمئن برای مستأجر و موجر با قرارداد شفاف.",
    description:
      "برای مستأجرها واحدهای تمیز و مناسب بودجه پیدا می‌کنیم و برای مالکان، مستأجر معتبر معرفی می‌کنیم. قرارداد اجاره را با شرایط روشن و به‌روز تنظیم می‌کنیم تا از اختلاف‌های آینده جلوگیری شود.",
    points: ["بازدید سریع از واحدها", "تنظیم قرارداد استاندارد", "معرفی مستأجر معتبر", "پیگیری امور پس از قرارداد"],
  },
  {
    slug: "consult",
    icon: "chart",
    title: "مشاوره سرمایه‌گذاری",
    short: "تحلیل قیمت و بهترین فرصت‌های خرید ملک در منطقه.",
    description:
      "با شناخت کامل از بازار دهدشت و شهرهای اطراف، به شما کمک می‌کنیم بهترین زمان و مکان خرید را انتخاب کنید. گزارش تحلیلی قیمت‌ها و پتانسیل رشد هر محله را پیش از تصمیم نهایی در اختیارتان می‌گذاریم.",
    points: ["تحلیل قیمت محله‌ها", "معرفی فرصت‌های سودده", "ارزیابی ریسک معامله", "مشاوره خرید ویلایی و زمین"],
  },
  {
    slug: "valuation",
    icon: "calculator",
    title: "کارشناسی و ارزش‌گذاری",
    short: "تعیین قیمت منصفانه ملک بر اساس داده‌های واقعی بازار.",
    description:
      "قیمت‌گذاری درست، معامله را سریع‌تر و سودآورتر می‌کند. کارشناسان ما ملک شما را به‌صورت حضوری بررسی می‌کنند و بر اساس موقعیت، متراژ، کیفیت ساخت و معاملات مشابه، ارزش واقعی آن را اعلام می‌کنند.",
    points: ["بازدید حضوری کارشناس", "گزارش قیمت مکتوب", "مقایسه با معاملات مشابه", "مشاوره قیمت فروش و اجاره"],
  },
];

export const whyPoints = [
  { icon: "shield", text: "قرارداد مطمئن و بررسی سند" },
  { icon: "award", text: "۱۲ سال تجربه در بازار دهدشت" },
  { icon: "clock", text: "پاسخگویی سریع و پشتیبانی کامل" },
  { icon: "chart", text: "قیمت‌گذاری واقعی بر اساس بازار" },
];

export const steps = [
  {
    icon: "search",
    title: "جستجوی هوشمند",
    text: "شهر، نوع معامله و بودجه خود را انتخاب کنید و فهرست ملک‌های مناسب را ببینید.",
  },
  {
    icon: "phone",
    title: "تماس و هماهنگی بازدید",
    text: "با مشاور ما تماس بگیرید تا زمان بازدید حضوری را هماهنگ کنیم.",
  },
  {
    icon: "users",
    title: "مذاکره و توافق",
    text: "با کمک کارشناس ما شرایط و قیمت را بررسی و به توافق نهایی برسید.",
  },
  {
    icon: "doc",
    title: "قرارداد و تحویل",
    text: "قرارداد را با خیال راحت امضا کنید و ملک را تحویل بگیرید.",
  },
];

export const testimonials = [
  {
    name: "مریم احمدی",
    role: "خریدار آپارتمان در دهدشت",
    initials: "م",
    text: "برای خرید اولین خانه‌مان خیلی نگران بودم. تیم املاک دهدشت همه گزینه‌ها را با حوصله نشان دادند و تا لحظه انتقال سند کنارمان بودند. قیمت هم واقعاً منصفانه بود.",
  },
  {
    name: "رضا کاظمی",
    role: "فروشنده خانه ویلایی",
    initials: "ر",
    text: "خانه‌ام را کمتر از یک ماه فروختند. کارشناسی قیمت دقیق بود و هیچ دردسری در مدارک و قرارداد نداشتم. برخورد حرفه‌ای و صادقانه‌شان را خیلی پسندیدم.",
  },
  {
    name: "زهرا مرادی",
    role: "مستأجر در شهرک فرهنگیان",
    initials: "ز",
    text: "برای اجاره خانه خیلی سریع چند گزینه خوب معرفی کردند. قرارداد شفاف بود و همه چیز از قبل توضیح داده شد. واقعاً تجربه راحت و بی‌استرسی بود.",
  },
  {
    name: "علی پورمحمدی",
    role: "سرمایه‌گذار زمین",
    initials: "ع",
    text: "در خرید زمین به مشاوره تخصصی نیاز داشتم. تحلیل بازارشان باعث شد بهترین انتخاب را داشته باشم. خرید زمین در بلوار امام نتیجه همین مشاوره بود.",
  },
];

export const faqs = [
  {
    q: "برای بازدید از ملک باید هزینه‌ای پرداخت کنم؟",
    a: "خیر، هماهنگی بازدید و مشاوره اولیه در املاک دهدشت کاملاً رایگان است. فقط در صورت انجام معامله، هزینه کمیسیون طبق تعرفه رایج دریافت می‌شود.",
  },
  {
    q: "کمیسیون معامله چقدر است؟",
    a: "کمیسیون بر اساس تعرفه قانونی و نوع معامله (خرید، فروش یا اجاره) محاسبه می‌شود و پیش از شروع کار به‌صورت شفاف به شما اعلام می‌گردد.",
  },
  {
    q: "چطور می‌توانم آگهی ملک خودم را ثبت کنم؟",
    a: "روی دکمه «ثبت آگهی ملک» در بالای سایت بزنید و فرم را کامل کنید. پس از بررسی توسط کارشناسان ما، آگهی شما در سایت منتشر می‌شود.",
  },
  {
    q: "آیا در شهرهای اطراف دهدشت هم فعالیت می‌کنید؟",
    a: "بله، علاوه بر دهدشت در یاسوج، گچساران و بهبهان نیز فایل‌های ملکی داریم و خدمات مشاوره ارائه می‌دهیم.",
  },
  {
    q: "برای فروش سریع‌تر ملک چه کنم؟",
    a: "قیمت‌گذاری درست مهم‌ترین عامل است. کارشناسان ما ارزش واقعی ملک شما را تعیین می‌کنند و با عکاسی مناسب و بازاریابی هدفمند، فروش را سریع‌تر می‌کنند.",
  },
  {
    q: "آیا در تنظیم قرارداد هم کمک می‌کنید؟",
    a: "بله، تمام قراردادها با نظارت مشاوران ما و با شرایط روشن و به‌روز تنظیم می‌شوند تا حقوق طرفین به‌طور کامل حفظ شود.",
  },
];

export const stats = [
  { value: "+۱۲", label: "سال تجربه" },
  { value: "+۲۵۰۰", label: "معامله موفق" },
  { value: "+۱۲۰۰", label: "مشتری راضی" },
  { value: "۴.۹", label: "امتیاز رضایت" },
];

export const values = [
  {
    icon: "shield",
    title: "صداقت و شفافیت",
    text: "همه هزینه‌ها و شرایط ملک را پیش از معامله شفاف بیان می‌کنیم.",
  },
  {
    icon: "award",
    title: "تخصص و تجربه",
    text: "۱۲ سال شناخت بازار املاک دهدشت و شهرهای اطراف، پشتوانه مشاوره ما است.",
  },
  {
    icon: "clock",
    title: "سرعت و نظم",
    text: "به تماس‌ها و درخواست‌های شما در سریع‌ترین زمان پاسخ می‌دهیم.",
  },
  {
    icon: "users",
    title: "پیگیری تا پایان",
    text: "از اولین بازدید تا تحویل کلید و امور پس از قرارداد همراه شما هستیم.",
  },
];

export function findProperty(slug) {
  return properties.find((p) => p.slug === slug);
}

export function cityCount(slug) {
  return properties.filter((p) => p.citySlug === slug).length;
}
