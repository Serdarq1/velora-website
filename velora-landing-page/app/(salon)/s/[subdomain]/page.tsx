import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import SitePage from "@/components/salon-site/SitePage";
import { look } from "@/components/salon-site/look";
import { siteDescription, siteTitle } from "@/components/salon-site/title";
import { faqData, siteView, structuredData, websiteData } from "@/components/salon-site/view";
import { loadSite, type SiteTemplate } from "@/lib/salon-site";
import "@/components/salon-site/site.css";

const DESIGNS: readonly string[] = ["vitrin", "afis", "dergi", "duvar", "menu"] satisfies SiteTemplate[];

// Previews only: marks where the salon's photos will stand until it adds them.
const PHOTO_SLOT = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><path fill="#b9b6b7" d="M0 0h800v800H0z"/><g fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"><rect x="310" y="325" width="180" height="150" rx="16"/><circle cx="360" cy="372" r="15"/><path d="m315 455 55-48 35 30 40-42 42 45"/></g></svg>',
)}`;

/** The dashboard reloads the preview after every save; this puts the owner back where they were looking. */
const keepPlace = (design: string) =>
  `(()=>{try{const k="place:${design}:"+(innerWidth>700),s=sessionStorage;scrollTo({top:+s.getItem(k)||0,behavior:"instant"});addEventListener("scroll",()=>s.setItem(k,scrollY),{passive:true})}catch{}})()`;

type Props = {
  params: Promise<{ subdomain: string }>;
  searchParams: Promise<{ preview?: string | string[]; design?: string | string[] }>;
};

async function load({ params, searchParams }: Props) {
  const [{ subdomain }, { preview }] = await Promise.all([params, searchParams]);
  const token = typeof preview === "string" ? preview : undefined;
  return { data: await loadSite(subdomain, token), token };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { data, token } = await load(props);
  if (!data) return { title: "404", robots: { index: false } };
  const { site, salon, services } = data;
  const title = siteTitle(salon, site.language);
  const description = siteDescription(salon, site.language, services, site.tagline);
  return {
    title,
    description,
    alternates: { canonical: site.url },
    robots: token || !site.published ? { index: false, follow: false } : undefined,
    icons: salon.logo_url ? { icon: salon.logo_url } : undefined,
    openGraph: {
      type: "website",
      title,
      description,
      url: site.url,
      siteName: salon.name,
      locale: site.language === "tr" ? "tr_TR" : "en_GB",
      images: site.cover_url ? [site.cover_url] : undefined,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function SalonSitePage(props: Props) {
  const { data, token } = await load(props);
  if (!data) notFound();
  let site = data.site;
  let framed = false;
  if (token) {
    const { design } = await props.searchParams;
    // "design" lets the dashboard show the same page in every design before one is chosen.
    const sample = typeof design === "string" && DESIGNS.includes(design);
    if (sample) site = { ...site, template: design as SiteTemplate };
    if (!site.cover_url) site = { ...site, cover_url: PHOTO_SLOT };
    // "#" keeps the repeated picture's React keys apart.
    if (sample && !site.gallery_urls.length) site = { ...site, gallery_urls: [1, 2, 3].map((n) => `${PHOTO_SLOT}#${n}`) };
    framed = (await headers()).get("sec-fetch-dest") === "iframe";
  }
  const shown = { ...data, site };
  const base = siteView(data, token);
  // Inside the dashboard the frame already says it is a preview.
  const view = framed ? { ...base, isPreview: false } : base;
  return (
    <div {...look(site)}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([structuredData(data), websiteData(data), faqData(data)].filter(Boolean)).replace(/</g, "\\u003c") }}
      />
      <SitePage data={shown} view={view} framed={framed} />
      {framed ? <script dangerouslySetInnerHTML={{ __html: keepPlace(site.template) }} /> : null}
    </div>
  );
}
