export type CategoryId =
  | "ai"
  | "news"
  | "movies"
  | "entertainment"
  | "sports"
  | "kids"
  | "documentary"
  | "music"
  | "religious"
  | "health";

export interface Category {
  id: CategoryId;
  label: string;
  color: string;
}

export const categories: Category[] = [
  { id: "ai", label: "هوش مصنوعی", color: "#38bdf8" },
  { id: "news", label: "خبر", color: "#f87171" },
  { id: "movies", label: "فیلم و سریال", color: "#fbbf24" },
  { id: "entertainment", label: "سرگرمی", color: "#c084fc" },
  { id: "sports", label: "ورزش", color: "#34d399" },
  { id: "kids", label: "کودکان", color: "#38bdf8" },
  { id: "documentary", label: "مستند", color: "#2dd4bf" },
  { id: "music", label: "موسیقی", color: "#f472b6" },
  { id: "religious", label: "مذهبی", color: "#a3e635" },
  { id: "health", label: "سلامت و آموزش", color: "#fb923c" },
];

export const categoryMap = Object.fromEntries(
  categories.map((category) => [category.id, category])
) as Record<CategoryId, Category>;

export interface Channel {
  id: string;
  name: string;
  category: CategoryId;
  url: string;
  logo?: string;
  description: string;
  /** This channel is blocked without a VPN and plays only when the VPN is on. */
  needsVpn?: boolean;
}

const W = "https://upload.wikimedia.org/wikipedia";
export const channels: Channel[] = [
  // ── AI channel ─────────────────────────────────────────────────────────────
  {
    id: "mahdiyar",
    name: "Mahdiyar TV",
    category: "ai",
    url: "",
    logo: "/ai-logo.webp",
    description:
      "کانال خودکار هوش مصنوعی؛ خودش فیلم بعدی را انتخاب می‌کند و با «پسند» سلیقه‌ات را یاد می‌گیرد",
  },

  // ── News (Persian) ─────────────────────────────────────────────────────────
  {
    id: "bbcpersian",
    name: "بی‌بی‌سی فارسی",
    category: "news",
    url: "https://vs-hls-pushb-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_persian_tv/pc_hd_abr_v2.m3u8",
    logo: "https://i.imgur.com/4k7kKxU.png",
    description: "اخبار و برنامه‌های تحلیلی فارسی‌زبان بی‌بی‌سی",
    needsVpn: true,
  },
  {
    id: "iranintl",
    name: "ایران اینترنشنال",
    category: "news",
    url: "https://hlspackager.akamaized.net/live/DB/IRAN_INTERNATIONAL/HLS/IRAN_INTERNATIONAL.m3u8",
    logo: "https://i.imgur.com/55RpaF3.png",
    description: "اخبار سیاسی، اقتصادی و اجتماعی ایران و جهان",
    needsVpn: true,
  },
  {
    id: "mihan",
    name: "میهن",
    category: "news",
    url: "https://iptv.mihantv.com/mihantv/playlist.m3u8",
    logo: "https://i.imgur.com/XEMsM7w.png",
    description: "شبکه خبری فارسی‌زبان",
  },
  {
    id: "presstv",
    name: "پرس تی‌وی",
    category: "news",
    url: "https://cloud.odysee.live/content/26bcbcc342a5b143578f27dbfaf000201f06e417/master.m3u8",
    logo: `${W}/commons/thumb/f/fb/Press_TV_logo.svg/960px-Press_TV_logo.svg.png`,
    description: "شبکه خبری انگلیسی‌زبان",
  },

  // ── Movies & series ────────────────────────────────────────────────────────
  {
    id: "cinema",
    name: "پرشین سینما",
    category: "movies",
    url: `https://cinehls.persiana.live/hls/stream.m3u8`,
    description: "جدیدترین فیلم‌های سینمایی جهان",
  },
  {
    id: "series",
    name: "پرشین سریال",
    category: "movies",
    url: `https://onehls.persiana.live/hls/stream.m3u8`,
    description: "سریال‌های محبوب و روز دنیا",
  },
  {
    id: "plus",
    name: "پرشین پلاس",
    category: "movies",
    url: `https://euhls.persiana.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/0xttibX.png",
    description: "فیلم و سریال‌های منتخب",
  },
  {
    id: "korea",
    name: "پرشین کره",
    category: "movies",
    url: `https://korhls.persiana.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/si2ZnIA.png",
    description: "سریال‌ها و فیلم‌های کره‌ای",
  },
  {
    id: "iranian",
    name: "پرشین ایرانی",
    category: "movies",
    url: `https://irhls.persiana.live/hls/stream.m3u8`,
    description: "فیلم و سریال ایرانی",
  },
  {
    id: "ifilm2",
    name: "آی‌فیلم ۲",
    category: "movies",
    url: "https://live.presstv.co.uk/hls/ifilm2.m3u8",
    logo: `${W}/fa/c/ce/Ifilm2logo.png`,
    description: "سریال و فیلم ایرانی",
  },
  {
    id: "ifilmen",
    name: "آی‌فیلم انگلیسی",
    category: "movies",
    url: "https://live.presstv.co.uk/hls/ifilmen.m3u8",
    logo: `${W}/commons/b/b9/IFILM.png`,
    description: "فیلم و سریال ایرانی با زیرنویس انگلیسی",
  },
  {
    id: "ifilmar",
    name: "آی‌فیلم عربی",
    category: "movies",
    url: "https://live.presstv.co.uk/hls/ifilmar.m3u8",
    logo: `${W}/commons/b/b9/IFILM.png`,
    description: "فیلم و سریال ایرانی با زیرنویس عربی",
  },
  {
    id: "sl1",
    name: "SL ۱",
    category: "movies",
    url: `https://slonehls.wns.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/n9cuM2W.jpg",
    description: "سریال‌های روز",
  },
  {
    id: "sl2",
    name: "SL ۲",
    category: "movies",
    url: `https://sltwohls.wns.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/BVuUx5R.jpg",
    description: "سریال‌های روز",
  },
  {
    id: "goldstar",
    name: "گلد استار",
    category: "movies",
    url: `https://moviehls.wns.live/hls/stream.m3u8`,
    description: "فیلم‌های سینمایی منتخب",
  },
  {
    id: "cafefilm",
    name: "کافه فیلم",
    category: "movies",
    url: `https://cafefhls.wns.live/hls/stream.m3u8`,
    description: "فیلم‌های سینمایی",
  },
  {
    id: "metafilm",
    name: "متا فیلم",
    category: "movies",
    url: `https://metafilmhls.wns.live/hls/stream.m3u8`,
    description: "فیلم و سریال",
  },
  {
    id: "maah",
    name: "ماه",
    category: "movies",
    url: "https://hls.maahtv.live/hls/stream.m3u8",
    logo: "https://i.imgur.com/FkyueH6.png",
    description: "فیلم‌های سینمایی",
  },
  {
    id: "classic",
    name: "کلاسیک",
    category: "movies",
    url: `https://clshls.wns.live/hls/stream.m3u8`,
    description: "فیلم‌های کلاسیک و خاطره‌انگیز",
  },
  {
    id: "grandcinema",
    name: "گرند سینما",
    category: "movies",
    url: `https://gcinemahls.wns.live/hls/stream.m3u8`,
    description: "فیلم‌های سینمایی",
  },
  {
    id: "afrafilm",
    name: "افرا فیلم",
    category: "movies",
    url: `https://afrafhls.wns.live/hls/stream.m3u8`,
    description: "فیلم و سریال",
  },

  // ── Entertainment ──────────────────────────────────────────────────────────
  {
    id: "4utv",
    name: "۴یو تی‌وی",
    category: "entertainment",
    url: "https://hls.4utv.live/hls/stream.m3u8",
    logo: "https://i.imgur.com/PexhKwp.png",
    description: "برنامه‌های سرگرمی",
  },
  {
    id: "box247",
    name: "۲۴۷ باکس",
    category: "entertainment",
    url: "https://hls.247box.live/hls/stream.m3u8",
    logo: "https://i.imgur.com/t5AUthL.png",
    description: "سرگرمی و فیلم",
  },
  {
    id: "oxir",
    name: "اوکسیر",
    category: "entertainment",
    url: "https://hls.oxir.live/hls/stream.m3u8",
    logo: "https://i.imgur.com/MGMhUDx.png",
    description: "سرگرمی و موسیقی",
  },
  {
    id: "tvitn",
    name: "تی‌وی آیتین",
    category: "entertainment",
    url: `https://itnhls.wns.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/U4sKHWy.png",
    description: "برنامه‌های سرگرمی",
  },
  {
    id: "yourtime",
    name: "یور تایم",
    category: "entertainment",
    url: "https://live.yourtime.tv/hls/stream.m3u8",
    logo: "https://i.imgur.com/X38vWJ1.png",
    description: "سرگرمی و موسیقی",
  },
  {
    id: "comedy",
    name: "پرشین کمدی",
    category: "entertainment",
    url: `https://comedyhls.persiana.live/hls/stream.m3u8`,
    description: "طنز و کمدی",
  },
  {
    id: "turkiye",
    name: "پرشین ترکیه",
    category: "entertainment",
    url: `https://turkhls.persiana.live/hls/stream.m3u8`,
    description: "سریال و برنامه‌های ترکی",
  },
  {
    id: "kanaljadid",
    name: "کانال جدید",
    category: "entertainment",
    url: `https://kjhls.wns.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/7oGGgfD.png",
    description: "برنامه‌های سرگرمی",
  },
  {
    id: "setareh",
    name: "ستاره",
    category: "entertainment",
    url: `https://setarehhls.wns.live/hls/stream.m3u8`,
    logo: "https://www.setareh.tv/images/logo/logo.webp",
    description: "برنامه‌های سرگرمی و خانوادگی",
  },

  {
    id: "persianasports1",
    name: "پرشیانا اسپورت ۱",
    category: "sports",
    url: "https://spstr.abntv.live/hls/psstream.m3u8",
    description: "پخش زنده ورزشی پرشیانا اسپورت ۱",
  },
  {
    id: "persianasports2",
    name: "پرشیانا اسپورت ۲",
    category: "sports",
    url: "https://pepsi.abntv.live/hls/4spstream.m3u8",
    description: "پخش زنده ورزشی پرشیانا اسپورت ۲",
  },
  {
    id: "persianasports3",
    name: "پرشیانا اسپورت ۳",
    category: "sports",
    url: "https://pepsi3.abntv.live/hls/psp3.m3u8",
    description: "پخش زنده ورزشی پرشیانا اسپورت ۳",
  },
  {
    id: "persianasports4",
    name: "پرشیانا اسپورت ۴",
    category: "sports",
    url: "https://pepsi4.abntv.live/hls/psp4.m3u8",
    description: "پخش زنده ورزشی پرشیانا اسپورت ۴ (ورزش زنان)",
  },
  // ── Sports ─────────────────────────────────────────────────────────────────
  {
    id: "fight",
    name: "پرشین فایت",
    category: "sports",
    url: `https://fighthls.persiana.live/hls/stream.m3u8`,
    description: "مبارزات ورزشی و رزمی",
  },

  // ── Kids ───────────────────────────────────────────────────────────────────
  {
    id: "junior",
    name: "پرشین جونیور",
    category: "kids",
    url: `https://junhls.persiana.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/zeKHZYG.png",
    description: "کارتون و برنامه‌های کودکان",
  },
  {
    id: "fx2",
    name: "اف‌ایکس ۲",
    category: "kids",
    url: `https://toonixhls.wns.live/hls/stream.m3u8`,
    description: "کارتون و انیمیشن",
  },

  // ── Documentary ────────────────────────────────────────────────────────────
  {
    id: "docs",
    name: "پرشین داکس",
    category: "documentary",
    url: `https://scihls.persiana.live/hls/stream.m3u8`,
    description: "مستندهای علمی و طبیعی",
  },
  {
    id: "travel",
    name: "پرشین تراول",
    category: "documentary",
    url: `https://ptravelhls.persiana.live/hls/stream.m3u8`,
    description: "مستندهای سفر و گردشگری",
  },

  // ── Music ──────────────────────────────────────────────────────────────────
  {
    id: "vibe",
    name: "پرشین وایب",
    category: "music",
    url: `https://raphls.persiana.live/hls/stream.m3u8`,
    description: "موزیک‌های روز",
  },
  {
    id: "folk",
    name: "پرشین فولک",
    category: "music",
    url: `https://sonhls.persiana.live/hls/stream.m3u8`,
    description: "موسیقی محلی و فولک",
  },
  {
    id: "nostalgia",
    name: "پرشین نوستالژی",
    category: "music",
    url: `https://noshls.persiana.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/SWO9CKA.png",
    description: "ترانه‌های خاطره‌انگیز",
  },
  {
    id: "avang",
    name: "آونگ",
    category: "music",
    url: "https://hls.avang.live/hls/stream.m3u8",
    logo: "https://i.imgur.com/3I1n7fO.png",
    description: "موزیک ویدیو و اجرای زنده",
  },

  // ── Religious ──────────────────────────────────────────────────────────────
  {
    id: "kalemeh",
    name: "کلمه",
    category: "religious",
    url: `https://klmhls.wns.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/RsKKULI.png",
    description: "برنامه‌های معارفی و مذهبی",
  },
  {
    id: "erfan",
    name: "عرفان حلقه",
    category: "religious",
    url: "https://hls.erfanhalgheh.live/hls/stream.m3u8",
    logo: "https://i.ibb.co/mGC5BMR/erfan-halgheh-tv-au.png",
    description: "سخنرانی و برنامه‌های عرفانی",
  },
  {
    id: "icnet2",
    name: "آی‌سی‌نت ۲",
    category: "religious",
    url: `https://icnet2hls.wns.live/hls/stream.m3u8`,
    logo: "https://i.imgur.com/Ke5xn4E.png",
    description: "برنامه‌های مذهبی",
  },

  // ── Health & education ─────────────────────────────────────────────────────
  {
    id: "medical",
    name: "پرشین مدیکال",
    category: "health",
    url: `https://phd2hls.persiana.live/hls/stream.m3u8`,
    description: "برنامه‌های سلامت و آموزش پزشکی",
  },
];

// ── Program guide (sample schedule) ──────────────────────────────────────────

const programTitles: Record<CategoryId, string[]> = {
  ai: [
    "پخش هوشمند فیلم",
    "انتخاب فیلم با هوش مصنوعی",
    "فیلم خانوادگی",
    "فیلم کمدی",
    "فیلم اکشن",
    "انیمیشن خانوادگی",
    "فیلم ترسناک",
    "سریال روز",
    "مستند منتخب",
    "فیلم عاشقانه",
    "علمی تخیلی",
    "پیشنهاد مهدیار",
  ],
  news: [
    "بولتن خبری",
    "تحلیل سیاسی روز",
    "گفت‌وگوی ویژه",
    "اقتصاد امروز",
    "جهان در یک نگاه",
    "میزگرد خبری",
    "گزارش هفتگی",
    "بازار و بورس",
    "اخبار فناوری",
    "نبض شهر",
    "رویدادهای بین‌المللی",
    "چشم‌انداز",
  ],
  movies: [
    "فیلم سینمایی «شب‌های تهران»",
    "سریال «سایه‌های شهر»",
    "فیلم سینمایی «مسیر باد»",
    "سریال «قلب پاییز»",
    "فیلم سینمایی «آخرین قطار»",
    "سریال «خانواده بزرگ»",
    "فیلم کمدی «همسایه‌ها»",
    "فیلم سینمایی «دریا»",
    "سریال تاریخی «دوران»",
    "فیلم اکشن «تعقیب»",
    "فیلم سینمایی «نامه‌های نرسیده»",
    "سریال «کوچه باغ‌ها»",
  ],
  entertainment: [
    "مسابقه «ستاره‌ها»",
    "برنامه ترکیبی «امشب»",
    "شوی شبانه",
    "مسابقه آشپزی",
    "گفت‌وگو با هنرمندان",
    "کنسرت زنده",
    "نمایش کمدی",
    "تور شهرگردی",
    "چالش خانوادگی",
    "شوی استعدادیابی",
    "برنامه موسیقی",
    "مهمانی شبانه",
  ],
  sports: [
    "لیگ برتر فوتبال",
    "دیدار دوستانه",
    "مسابقات کشتی",
    "والیبال قهرمانی",
    "برنامه تحلیلی ورزشی",
    "بوکس حرفه‌ای",
    "هنرهای رزمی",
    "وزنه‌برداری",
    "بسکتبال لیگ",
    "گزارش ورزشی",
    "مصاحبه با قهرمانان",
    "تمرین و تناسب اندام",
  ],
  kids: [
    "کارتون «ماجراهای جنگل»",
    "انیمیشن «پری کوچولو»",
    "قصه‌های شب",
    "برنامه آموزشی کودکان",
    "کارتون «ربات‌ها»",
    "شعر و ترانه کودکانه",
    "بازی و سرگرمی",
    "نقاشی با کودکان",
    "کارتون «سفر به فضا»",
    "زبان‌آموز خردسالان",
    "کارگاه کاردستی",
    "سریال عروسکی",
  ],
  documentary: [
    "مستند «حیات وحش آفریقا»",
    "مستند «اعماق اقیانوس»",
    "مستند «تمدن‌های گمشده»",
    "مستند علمی «کیهان»",
    "مستند «سفر به ژاپن»",
    "مستند تاریخی «راه ابریشم»",
    "مستند «زندگی گیاهان»",
    "مستند «پرندگان مهاجر»",
    "مستند فناوری «آینده»",
    "مستند «کوه‌های البرز»",
    "مستند «شهرهای باستانی»",
    "مستند «اقلیم و طبیعت»",
  ],
  music: [
    "موزیک ویدیوهای منتخب",
    "کنسرت پاپ",
    "موسیقی سنتی ایرانی",
    "موزیک‌های نوستالژی",
    "آهنگ‌های محلی",
    "کنسرت زنده",
    "معرفی آلبوم",
    "موزیک‌های ملایم",
    "ترانه‌های خاطره‌انگیز",
    "اجرای زنده هنرمندان",
    "موسیقی بی‌کلام",
    "میکس هفته",
  ],
  religious: [
    "سخنرانی مذهبی",
    "مراسم دعای کمیل",
    "قرائت قرآن کریم",
    "برنامه معارفی",
    "نوحه و مداحی",
    "حلقه‌های معرفت",
    "زیارت اهل بیت",
    "پرسش و پاسخ دینی",
    "مراسم شب جمعه",
    "تفسیر قرآن",
    "سخنرانی اخلاق",
    "برنامه خانواده مسلمان",
  ],
  health: [
    "برنامه پزشکی",
    "مشاوره سلامت",
    "آموزش زبان انگلیسی",
    "کلاس ریاضی",
    "تغذیه سالم",
    "پرستاری در خانه",
    "آموزش رایانه",
    "سلامت روان",
    "ورزش و سلامت",
    "کمک‌های اولیه",
    "آموزش مهارت‌های زندگی",
    "پزشکی از راه دور",
  ],
};

export interface Program {
  title: string;
  start: Date;
  end: Date;
}

export function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

/** A deterministic sample schedule for the given day (12 two-hour blocks). */
export function getSchedule(channel: Channel, now: Date): Program[] {
  const titles = programTitles[channel.category];
  const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const seed =
    hashString(channel.id) + (now.getMonth() + 1) * 31 + now.getDate();
  const programs: Program[] = [];
  for (let slot = 0; slot < 12; slot++) {
    const start = new Date(dayStart + slot * 2 * 3600 * 1000);
    const end = new Date(start.getTime() + 2 * 3600 * 1000);
    programs.push({
      title: titles[(seed + slot) % titles.length],
      start,
      end,
    });
  }
  return programs;
}

/** A deterministic sample viewer count that changes every minute. */
export function channelViewers(channel: Channel, now: Date = new Date()): number {
  const base = 480 + (hashString(channel.id) % 5200);
  const minute = Math.floor(now.getTime() / 60000);
  const wobble = (hashString(`${channel.id}:${minute}`) % 121) - 60;
  return Math.max(120, base + wobble);
}
