import type { Metadata } from "next";

import { VerticalPage } from "@/components/VerticalPage";
import { verticals } from "@/lib/verticals";

const vertical = verticals[3];
const copy = vertical.en;
const canonical = `https://www.veloraappy.com/en/${copy.slug}`;
const trCanonical = `https://www.veloraappy.com/${vertical.tr.slug}`;

export const metadata: Metadata = {
  title: copy.seoTitle,
  description: copy.metaDescription,
  alternates: {
    canonical,
    languages: {
      "tr-TR": trCanonical,
      en: canonical,
      "x-default": trCanonical,
    },
  },
  openGraph: {
    locale: "en_US",
    title: `${copy.seoTitle} | Velora`,
    description: copy.ogDescription,
    url: canonical,
  },
};

export default function Page() {
  return <VerticalPage copy={copy} locale="en" canonicalUrl={canonical} />;
}
