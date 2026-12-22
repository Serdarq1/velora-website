import type { Metadata } from "next";

import { VerticalPage } from "@/components/VerticalPage";
import { beautySalonPage as copy } from "@/lib/search-pages";

const canonical = `https://www.veloraappy.com/${copy.slug}`;

export const metadata: Metadata = {
  title: copy.seoTitle,
  description: copy.metaDescription,
  alternates: { canonical },
  openGraph: {
    title: `${copy.seoTitle} | Velora`,
    description: copy.ogDescription,
    url: canonical,
  },
};

export default function Page() {
  return <VerticalPage copy={copy} locale="tr" canonicalUrl={canonical} />;
}
