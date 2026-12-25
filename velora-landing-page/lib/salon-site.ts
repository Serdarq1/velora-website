export type SiteColor = "rose" | "cherry" | "pine" | "sea" | "pistachio" | "ink";

export type SiteFont = "design" | "klasik" | "zarif" | "sade" | "yumusak";

export type SectionKey = "about" | "services" | "gallery" | "team" | "reviews" | "faq" | "visit";

export type SiteTemplate = "vitrin" | "afis" | "dergi" | "duvar" | "menu";

export type SiteService = {
  id: string;
  name: string;
  category: string | null;
  description: string | null;
  duration_min: number | null;
  price: number | null;
  currency: string;
};

export type SiteReview = { name: string; rating: number; comment: string | null; date: string | null };
export type DayHours = { open: string | null; close: string | null } | null;

export type SalonSite = {
  site: {
    subdomain: string;
    url: string;
    published: boolean;
    template: SiteTemplate;
    color: SiteColor;
    /** "#rrggbb", used instead of the ready colour. */
    custom_color: string | null;
    font: SiteFont;
    /** Empty = the design's own order. */
    section_order: SectionKey[];
    hidden_sections: SectionKey[];
    /** The API already leaves the prices out; this drops the words about them. */
    hide_prices?: boolean;
    announcement: string | null;
    faq: { question: string; answer: string }[];
    language: "tr" | "en";
    tagline: string | null;
    about: string | null;
    /** Shown in place of the written name. The tone says whether it needs a light or a dark ground. */
    logo_url: string | null;
    logo_tone: "light" | "dark" | null;
    cover_url: string | null;
    gallery_urls: string[];
    instagram_handle: string | null;
    /** Pro salons only: opens a WhatsApp chat with the salon. */
    whatsapp_number: string | null;
    google_review_url: string | null;
    show_velora_link: boolean;
    updated_at: string | null;
  };
  salon: {
    name: string;
    slug: string;
    logo_url: string | null;
    business_type: string | null;
    phone: string | null;
    address: string | null;
    district: string | null;
    city: string | null;
    country: string | null;
    latitude: number | null;
    longitude: number | null;
    currency: string;
    timezone: string;
    accepts_bookings: boolean;
    hours: Record<string, DayHours> | null;
  };
  services: SiteService[];
  /** Empty until the owner turns the team section on. */
  team: { name: string; job_title: string | null; image_url: string | null }[];
  reviews: SiteReview[];
};

/** Saved changes reach the live page within this many seconds (spec 0003, AC-13). */
const FRESH_SECONDS = 30;
/** Next serves an expired answer once more while it refreshes. A new address every 30 seconds means a page that was just taken offline, or replaced, is never shown later than that. */
const now = () => `t=${Math.floor(Date.now() / (FRESH_SECONDS * 1000))}`;

async function api(path: string, cache: RequestInit) {
  const token = process.env.API_SERVICE_TOKEN;
  return fetch(`${process.env.API_BASE_URL ?? "http://localhost:8000"}/api/public/${path}`, {
    ...cache,
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
}

/** null = no such page. Throws when the API is down, so an outage never looks like a deleted page. */
export async function loadSite(subdomain: string, preview?: string): Promise<SalonSite | null> {
  if (!/^[a-z0-9-]{3,63}$/.test(subdomain)) return null;
  const query = preview ? `?preview=${encodeURIComponent(preview)}` : `?${now()}`;
  const response = await api(
    `sites/${subdomain}${query}`,
    preview ? { cache: "no-store" } : { next: { revalidate: FRESH_SECONDS } },
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Salon site ${subdomain}: API answered ${response.status}`);
  const data: SalonSite = await response.json();
  // Salons leave the price at 0 when they have not set one.
  return { ...data, services: data.services.map((service) => ({ ...service, price: service.price || null })) };
}

/** Next hands over "becca-g%C3%BCzellik" still encoded; encoding that again finds no salon. */
const encodeSlug = (slug: string) => encodeURIComponent(decodeURIComponent(slug));

/** Where a salon's booking link should go. Falls back to the plain booking page when anything is unclear. */
export async function publishedSiteUrl(slug: string): Promise<string | null> {
  try {
    const response = await api(`sites/by-slug/${encodeSlug(slug)}?${now()}`, { next: { revalidate: FRESH_SECONDS } });
    return response.ok ? (await response.json()).url ?? null : null;
  } catch {
    return null;
  }
}

export async function publishedSites(): Promise<{ url: string; updated_at: string | null }[]> {
  const all: { url: string; updated_at: string | null }[] = [];
  try {
    // ponytail: one sitemap file holds 50,000 addresses; split it when salons get near that.
    for (let page = 1; page <= 90; page += 1) {
      const response = await api(`sites?page=${page}`, { next: { revalidate: 3600 } });
      const rows = response.ok ? await response.json() : [];
      all.push(...rows);
      if (rows.length < 500) break;
    }
  } catch {
    // The sitemap still lists Velora's own pages when the API is down.
  }
  return all;
}

export type SalonListing = Pick<SalonSite["salon"], "name" | "logo_url" | "business_type" | "district" | "city" | "country"> & {
  listed: true;
  language: "tr" | "en";
  services: SiteService[];
};

/** What search engines may read on the plain booking page. null = keep it out of search; undefined = the API is down. */
export async function salonListing(slug: string): Promise<SalonListing | null | undefined> {
  try {
    const response = await api(`listings/${encodeSlug(slug)}`, { next: { revalidate: 300 } });
    if (response.status === 404) return null;
    if (!response.ok) return undefined;
    const listing = await response.json();
    return listing.listed ? listing : null;
  } catch {
    return undefined;
  }
}

/** Salons without a website of their own, by booking page. */
export async function listedSalons(): Promise<string[]> {
  try {
    const response = await api("listings", { next: { revalidate: 3600 } });
    return response.ok ? await response.json() : [];
  } catch {
    return [];
  }
}
