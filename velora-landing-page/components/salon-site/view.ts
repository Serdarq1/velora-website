import { businessKind, photoAlt } from "./title";
import type { DayHours, SalonSite, SectionKey, SiteService } from "@/lib/salon-site";

export const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

const COPY = {
  tr: {
    book: "Randevu al", call: "Salonu ara", services: "Hizmetler ve fiyatlar", photos: "Fotoğraflar", reviews: "Yorumlar",
    visit: "Adres ve saatler", about: "Hakkımızda", pick: "İstediğiniz hizmetleri seçin, toplam süre ve fiyatı görün",
    today: "Bugün", closedToday: "Bugün kapalı", closed: "Kapalı", map: "Yol tarifi al", phone: "Telefon", hours: "Çalışma saatleri",
    other: "Diğer hizmetler", chooseTime: "Saat seç", clear: "Seçimi temizle", from: "Fiyat için arayın", made: "ile yapıldı", chat: "WhatsApp’tan yazın",
    team: "Ekibimiz", faq: "Sıkça sorulan sorular",
    review: {
      open: "Değerlendirin", title: "Ziyaretinizi değerlendirin", rating: "Puanınız", comment: "Yorumunuz (isteğe bağlı)", phone: "Telefon numaranız",
      phoneHint: "Yalnızca ziyaretinizi doğrulamak için kullanılır, sayfada görünmez.", send: "Yorumu gönder", sending: "Gönderiliyor",
      thanks: "Teşekkür ederiz", after: "Numaranız salondaki bir ziyaretinizle eşleştiğinde yorumunuz salona iletilir. Salon onayladığında bu sayfada yayınlanır.",
      google: "Google’da değerlendirin", needRating: "Lütfen bir puan seçin.", needPhone: "Lütfen geçerli bir telefon numarası girin.",
      failed: "Yorumunuz gönderilemedi. Lütfen daha sonra tekrar deneyin.",
    },
    stars: "5 üzerinden", menu: "Sayfa bölümleri", close: "Kapat", next: "Sonraki", previous: "Önceki", openPhoto: "Fotoğrafı büyüt",
    selected: "hizmet seçildi", minutes: "dk", hour: "sa", preview: "Önizleme. Bu sayfa henüz yayında değil.",
    days: ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"],
  },
  en: {
    book: "Book now", call: "Call the salon", services: "Services and prices", photos: "Photos", reviews: "Reviews",
    visit: "Address and hours", about: "About us", pick: "Pick what you’d like and see the total time and price",
    today: "Today", closedToday: "Closed today", closed: "Closed", map: "Get directions", phone: "Phone", hours: "Opening hours",
    other: "Other services", chooseTime: "Choose a time", clear: "Clear selection", from: "Call for price", made: "Made with", chat: "Message us on WhatsApp",
    team: "Our team", faq: "Frequently asked questions",
    review: {
      open: "Leave a review", title: "Review your visit", rating: "Your rating", comment: "Your review (optional)", phone: "Your phone number",
      phoneHint: "Used only to confirm your visit. It is never shown on this page.", send: "Send review", sending: "Sending",
      thanks: "Thank you", after: "Your review reaches the salon once your number matches a visit. It is published here after the salon approves it.",
      google: "Review on Google", needRating: "Please choose a rating.", needPhone: "Please enter a valid phone number.",
      failed: "Your review could not be sent. Please try again later.",
    },
    stars: "out of 5", menu: "Page sections", close: "Close", next: "Next", previous: "Previous", openPhoto: "Enlarge photo",
    selected: "selected", minutes: "min", hour: "hr", preview: "Preview. This page isn’t live yet.",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
} as const;

/** What a salon that hides its prices says instead. */
const NO_PRICES = {
  tr: { services: "Hizmetler", pick: "İstediğiniz hizmetleri seçin, toplam süreyi görün", from: "" },
  en: { services: "Services", pick: "Pick what you’d like and see the total time", from: "" },
};

type PriceWords = keyof (typeof NO_PRICES)["tr"];
export type SiteCopy = Omit<(typeof COPY)["tr"] | (typeof COPY)["en"], PriceWords> & Record<PriceWords, string>;

const ORDER: SectionKey[] = ["about", "services", "gallery", "team", "reviews", "faq", "visit"];
const MENU_ORDER: SectionKey[] = ["services", "about", ...ORDER.slice(2)];

/** The owner's order, then whatever it leaves out, without what they hid. */
export function sectionOrder({ template, section_order, hidden_sections }: SalonSite["site"]): SectionKey[] {
  const own = template === "menu" ? MENU_ORDER : ORDER;
  return [...new Set([...section_order, ...own])].filter((key) => own.includes(key) && !hidden_sections.includes(key));
}

const hoursLabel = (day: DayHours | undefined) => (day?.open && day.close ? `${day.open} – ${day.close}` : null);

/** Services in their categories, in the order the salon's list already has. */
export function groupServices(services: SiteService[], other: string) {
  const groups = new Map<string, SiteService[]>();
  for (const service of services) {
    const name = service.category?.trim() || other;
    groups.set(name, [...(groups.get(name) ?? []), service]);
  }
  return [...groups].map(([name, items]) => ({ name, items }));
}

/** Rows of two or three photos with no gap and never one left alone: 7 → [3, 2, 2]. */
export function photoRows(count: number): number[] {
  if (count < 2) return count ? [1] : [];
  const threes = count % 2;
  const rows = [...Array<number>(threes).fill(3), ...Array<number>((count - threes * 3) / 2).fill(2)];
  return count === 6 ? [3, 3] : count === 9 ? [3, 3, 3] : count >= 10 ? [3, 3, ...photoRows(count - 6)] : rows;
}

export const instagramHref = (site: { instagram_handle: string | null }) =>
  site.instagram_handle ? `https://www.instagram.com/${site.instagram_handle}/` : null;

export function siteView({ site, salon, services }: SalonSite, preview?: string) {
  const t: SiteCopy = { ...COPY[site.language], ...(site.hide_prices ? NO_PRICES[site.language] : {}) };
  // A preview always opens on Velora's own address; a live page uses the salon's.
  const homeHref = preview ? `/s/${site.subdomain}?preview=${encodeURIComponent(preview)}` : site.url;
  const bookHref = preview
    ? `/s/${site.subdomain}/book?preview=${encodeURIComponent(preview)}`
    : `${site.url}/book`;
  const todayIndex = (() => {
    try {
      const short = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: salon.timezone }).format(new Date());
      return DAYS.indexOf(short.toLowerCase() as (typeof DAYS)[number]);
    } catch {
      return -1;
    }
  })();
  const week = salon.hours
    ? DAYS.map((day, index) => ({ day: t.days[index], label: hoursLabel(salon.hours?.[day]) ?? t.closed, today: index === todayIndex }))
    : [];
  const todayHours = todayIndex >= 0 ? hoursLabel(salon.hours?.[DAYS[todayIndex]]) : null;
  const area = [salon.district, salon.city].filter(Boolean).join(", ");
  const address = [salon.address, area].filter(Boolean).join(", ");
  return {
    t,
    homeHref,
    bookHref,
    canBook: salon.accepts_bookings && services.length > 0,
    telHref: salon.phone ? `tel:${salon.phone.replace(/[^+\d]/g, "")}` : null,
    mapHref: address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${salon.name}, ${address}`)}`
      : null,
    instagramHref: instagramHref(site),
    chatHref: site.whatsapp_number ? `https://wa.me/${site.whatsapp_number.replace(/\D/g, "")}` : null,
    madeHref: `https://www.veloraappy.com/${site.language === "en" ? "en" : ""}?utm_source=salon-site&utm_medium=footer`,
    area,
    photoAlt: photoAlt(salon, site.language),
    week,
    todayLine: week.length && todayIndex >= 0 ? (todayHours ? `${t.today} ${todayHours}` : t.closedToday) : null,
    groups: groupServices(services, t.other),
    isPreview: Boolean(preview) && !site.published,
  };
}

export type SiteView = ReturnType<typeof siteView>;

const SCHEMA_TYPES: Record<string, string> = {
  beauty_salon: "BeautySalon", brow_lash: "BeautySalon", nail_studio: "NailSalon", barber: "HairSalon", hair_salon: "HairSalon",
};

/** Questions a search engine or an assistant can quote, only while clients can see them on the page too. */
export function faqData({ site }: SalonSite) {
  return site.faq.length && !site.hidden_sections.includes("faq")
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: site.faq.map((row) => ({ "@type": "Question", name: row.question, acceptedAnswer: { "@type": "Answer", text: row.answer } })),
      }
    : null;
}

/** The services as search engines read them. A hidden or missing price is simply left out. */
export const offerCatalog = (services: SiteService[], name: string) =>
  services.length
    ? {
        "@type": "OfferCatalog",
        name,
        itemListElement: services.slice(0, 100).map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.name, description: service.description || undefined },
          ...(service.price ? { price: service.price, priceCurrency: service.currency } : {}),
        })),
      }
    : undefined;

export const schemaType = (type: string | null) => SCHEMA_TYPES[businessKind(type)] ?? "HealthAndBeautyBusiness";

/** Google takes the name it shows above a result from here, not "veloraappy.com". */
export const websiteData = ({ site, salon }: SalonSite) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: salon.name,
  url: `${site.url}/`,
  inLanguage: site.language,
});

export function structuredData({ site, salon, services }: SalonSite) {
  return {
    "@context": "https://schema.org",
    "@id": `${site.url}/#salon`,
    hasOfferCatalog: offerCatalog(services, COPY[site.language].services),
    potentialAction: salon.accepts_bookings && services.length ? { "@type": "ReserveAction", target: `${site.url}/book` } : undefined,
    "@type": schemaType(salon.business_type),
    name: salon.name,
    url: site.url,
    description: site.about || site.tagline || undefined,
    image: [site.cover_url, ...site.gallery_urls].filter(Boolean),
    logo: site.logo_url || salon.logo_url || undefined,
    telephone: salon.phone || undefined,
    address: salon.address || salon.city
      ? {
          "@type": "PostalAddress",
          streetAddress: salon.address || undefined,
          addressLocality: salon.district || salon.city || undefined,
          addressRegion: salon.city || undefined,
          addressCountry: salon.country || undefined,
        }
      : undefined,
    geo: salon.latitude != null && salon.longitude != null
      ? { "@type": "GeoCoordinates", latitude: salon.latitude, longitude: salon.longitude }
      : undefined,
    openingHoursSpecification: salon.hours
      ? DAYS.flatMap((day) => {
          const hours = salon.hours?.[day];
          return hours?.open && hours.close
            ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: day[0].toUpperCase() + day.slice(1), opens: hours.open, closes: hours.close }]
            : [];
        })
      : undefined,
    sameAs: site.instagram_handle ? [`https://www.instagram.com/${site.instagram_handle}/`] : undefined,
  };
}
