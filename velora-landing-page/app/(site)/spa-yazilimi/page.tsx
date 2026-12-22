import type { Metadata } from "next";

import { VerticalPage } from "@/components/VerticalPage";
import { verticals } from "@/lib/verticals";

const vertical = verticals[4];
const copy = vertical.tr;
const canonical = `https://www.veloraappy.com/${copy.slug}`;

export const metadata: Metadata = {
  title: copy.seoTitle,
  description: copy.metaDescription,
  alternates: {
    canonical,
    languages: {
      "tr-TR": canonical,
      en: `https://www.veloraappy.com/en/${vertical.en.slug}`,
      "x-default": canonical,
    },
  },
  openGraph: {
    title: `${copy.seoTitle} | Velora`,
    description: copy.ogDescription,
    url: canonical,
  },
};

export default function Page() {
  return <VerticalPage copy={copy} locale="tr" canonicalUrl={canonical} />;
}
