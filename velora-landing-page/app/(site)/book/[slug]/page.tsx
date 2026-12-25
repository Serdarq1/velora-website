import type { Metadata } from "next";
import { redirect } from "next/navigation";

import BookingFlow from "@/components/book/BookingFlow";
import SalonFacts from "@/components/book/SalonFacts";
import { siteDescription, siteTitle } from "@/components/salon-site/title";
import { publishedSiteUrl, salonListing } from "@/lib/salon-site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const url = `https://www.veloraappy.com/book/${slug}`;
  const listing = await salonListing(slug);
  const title = listing ? siteTitle(listing, listing.language) : "Online Randevu";
  const description = listing
    ? siteDescription(listing, listing.language, listing.services)
    : "Velora ile online randevunuzu oluşturun.";
  return {
    title: listing ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: listing === null ? { index: false } : undefined,
    openGraph: {
      type: "website",
      title,
      description,
      url,
      siteName: listing ? listing.name : "Velora",
      locale: listing?.language === "en" ? "en_GB" : "tr_TR",
      images: listing?.logo_url ? [listing.logo_url] : undefined,
    },
    twitter: { card: listing ? "summary" : "summary_large_image", title, description },
  };
}

export default async function BookingPage({ params }: Props) {
  const { slug } = await params;
  const [url, listing] = await Promise.all([publishedSiteUrl(slug), salonListing(slug)]);
  if (url) redirect(`${url}/book`);
  return (
    <>
      <BookingFlow slug={slug} />
      {listing ? <SalonFacts slug={slug} salon={listing} /> : null}
    </>
  );
}
