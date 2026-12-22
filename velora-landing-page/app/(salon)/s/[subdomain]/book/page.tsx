import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Booking from "@/components/salon-site/Booking";
import { look } from "@/components/salon-site/look";
import { siteView } from "@/components/salon-site/view";
import { loadSite } from "@/lib/salon-site";
import "@/components/salon-site/site.css";
import "@/components/salon-site/booking.css";

type Props = {
  params: Promise<{ subdomain: string }>;
  searchParams: Promise<{ preview?: string | string[]; services?: string | string[] }>;
};

export const metadata: Metadata = { title: "Randevu", robots: { index: false } };

export default async function SalonBookingPage({ params, searchParams }: Props) {
  const [{ subdomain }, { preview, services }] = await Promise.all([params, searchParams]);
  const token = typeof preview === "string" ? preview : undefined;
  const data = await loadSite(subdomain, token);
  if (!data) notFound();
  const { site, salon } = data;
  const { t, homeHref, telHref, mapHref, area } = siteView(data, token);
  return (
    <div {...look(site)}>
      <Booking
        data={{ site, salon }}
        initialServiceIds={typeof services === "string" ? services.split(",").slice(0, 20) : undefined}
        {...{ t, homeHref, telHref, mapHref, area }}
      />
    </div>
  );
}
