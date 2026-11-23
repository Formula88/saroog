import se400Img from '../assets/images/product-se400.png'

export const NAV_LINKS = [
  { id: 'home', label: 'صفحه اصلی', href: '#' },
  { id: 'products', label: 'محصولات', href: '#products' },
  { id: 'why-us', label: 'مزایای رقابتی', href: '#why-us' },
  { id: 'about', label: 'درباره ما', href: '#intro' },
  { id: 'contact', label: 'تماس با ما', href: '#contact' },
]

export const STATS = [
  { id: 'exp', value: 15, suffix: '+', label: 'سال سابقه صنعتی و تخصصی' },
  { id: 'products', value: 40, suffix: '+', label: 'فرمولاسیون متنوع و اختصاصی' },
  { id: 'projects', value: 500, suffix: '+', label: 'پروژه عمرانی و بیمارستانی' },
  { id: 'satisfaction', value: 99.4, suffix: '٪', label: 'پاسخ موفق آزمایشگاه کنترل کیفی' },
]

export const FEATURED_PRODUCTS = [
  {
    id: 'se-100',
    code: 'SE-100',
    title: 'چسب کاشی پودری استاندارد SE-100',
    category: 'پودری استاندارد C1T',
    tag: 'پرفروش‌ترین',
    packaging: 'کیسه ۲۵ کیلوگرم',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrD3sCEAODAu_IUCTjWy6CE8Oma1tHSvzDmp5wqkw0DblfDia2sPqPn4uLWIy_PhknFKi4V7kgs2gwAWQkO8g8hkIojxQPIR-PZoBfrNrz79c59ft5Et1SbXJEVRzqlgsr3tBcp_eH81fJPp4_kq-BBgIg6u7Cj6N0cFKOvBtdpPPg03fvbyZEfkgbkASAZurALwpNfrxwNB24iZkHMb6-OiesWI7--BVU5F3HCLtfuhlKVZSUJFEzaaTjoGnXqEsn4YRA',
    features: [
      'استاندارد ملی ایران و EN 12004',
      'چسبندگی کششی حداقل ۰.۵ نیوتن بر میلی‌متر مربع',
      'زمان گیرش باز مناسب و لغزش کاهش‌یافته',
    ],
    application: 'مناسب کاشی و سرامیک معمولی روی کف و دیوارهای داخلی',
  },
  {
    id: 'se-200',
    code: 'SE-200',
    title: 'چسب کاشی پرسلان و اسلب SE-200',
    category: 'پرسلان و اسلب C2TE-S1',
    tag: 'ویژه پروژه‌ای',
    packaging: 'کیسه ۲۵ کیلوگرم',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrBPFPiZy6eiYxWw_03-dVSdMixzLukUdd8tj_ClzJkR4eloPeoHGGVwTdaV42bB4tstFsXg8esIKuq9k9lI5VGv5hoFIwku2GcqxVCceO0_06vBWSejzED3aRlgb0JnQEvRbnCz4lqqsVzzP_UbjzRDVn5twJrbVkqcQQYAA8xOrettMyoqz2qH1LLRYmm6Il9XGOl5Qd_dIgt9PxbE7fysYXp_rzjxyEIzq6JMQhLusLnK9_94S7mpWFNCpbKTEC1thLsCFA',
    features: [
      'خاصیت انعطاف‌پذیری فوق‌العاده S1',
      'چسبندگی تقویت‌شده بالای ۱.۰ نیوتن',
      'مقاومت کامل در برابر سیکل‌های یخبندان و حرارت',
    ],
    application: 'نصب پرسلان در ابعاد بزرگ، اسلب، نماهای بیرونی و استخر',
  },
  {
    id: 'se-300',
    code: 'SE-300',
    title: 'چسب کاشی خمیری آماده مصرف SE-300',
    category: 'خمیری ضدآب D2T',
    tag: 'آماده مصرف',
    packaging: 'سطل ۱۲ کیلوگرم',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrBKkEc0jb5mmhe34HhbSVjvE1lwMS55zLUcl4k4aNHsGMc4zKv4HOQ0xCC6qaNwm0wafpflNBW1mdVQ2zmJuOQfiItCqJyHz-Soxt6Wt70p60juEAw7mPv7UFDSiSrodKhDyyNEGdabcv4CTZz6BxWKHr990zZI4c-ScMVPQrO2pxH0PPr0_-rCr9CxVJweBQ7iVAM_yqyhwyR1032IlVEdqk6uCEOagXhuIDPO7dS-ByP9v01QCrVUVjVKqmpvCVRK',
    features: [
      'بدون نیاز به آب و آماده استفاده فوری',
      'پلیمریزاسیون قوی با مقاومت در برابر رطوبت دائمی',
      'انعطاف‌پذیری بالا و گیرش الاستیک',
    ],
    application: 'بازسازی روی کاشی قدیمی، سطوح گچی و سرویس‌های بهداشتی',
  },
  {
    id: 'se-400',
    code: 'SE-400',
    title: 'پودر بندکشی و عایق رطوبتی SE-400',
    category: 'عایق و بندکشی CG2WA',
    tag: 'آنتی‌باکتریال',
    packaging: 'کیسه ۵ کیلوگرم',
    image: se400Img,
    features: [
      'نفوذناپذیری کامل آب و جذب بسیار پایین (W)',
      'مقاومت سایشی فوق‌العاده بالا (A)',
      'فرموله شده با افزودنی‌های آنتی‌باکتریال ضد قارچ',
    ],
    application: 'بندکشی بندهای ۱ تا ۸ میلی‌متری سرامیک، پرسلان و سنگ در استخر و نما',
  },
]

export const ADVANTAGES = [
  {
    id: 1,
    title: 'فرمولاسیون پیشرفته اروپایی',
    desc: 'استفاده از کوپلیمرها و ادتیوهای استاندارد پلیمری جهت تضمین حداکثر انعطاف‌پذیری و طول عمر بالا.',
    icon: 'science',
  },
  {
    id: 2,
    title: 'مقاومت مکانیکی و چسبندگی فراتر از استاندارد',
    desc: 'نتایج آزمون‌های مقاومت کششی و برشی محصولات ساروج استپادا همواره بالاتر از الزامات استاندارد EN 12004 ثبت می‌شود.',
    icon: 'verified_user',
  },
  {
    id: 3,
    title: 'کنترل کیفیت آزمایشگاهی پیوسته',
    desc: 'تست مداوم ویسکوزیته، زمان گیرش، اسلامپ و مقاومت چسبندگی هر محموله تولیدی در آزمایشگاه تخصصی.',
    icon: 'biotech',
  },
  {
    id: 4,
    title: 'پایداری کامل در شرایط اقلیمی سخت',
    desc: 'سازگار با بازه دمایی منفی ۳۰ تا مثبت ۸۰ درجه سانتی‌گراد، مقاوم در برابر چرخه‌های یخبندان و رطوبت پایدار.',
    icon: 'thermostat',
  },
  {
    id: 5,
    title: 'مشاوره فنی و نظارت بر اجرا',
    desc: 'ارائه دستورالعمل‌های فنی دقیق، اعزام کارشناس جهت تست چسبندگی در پروژه‌های عمرانی کلان و ملی.',
    icon: 'support_agent',
  },
]
