import type { Metadata } from "next";

import { AiReceptionistPage } from "@/components/AiReceptionistPage";
import { aiReceptionist } from "@/lib/ai-receptionist";

const copy = aiReceptionist.tr;
const canonical = `https://www.veloraappy.com/${copy.slug}`;

export const metadata: Metadata = {
  title: copy.seoTitle,
  description: copy.metaDescription,
  alternates: {
    canonical,
    languages: {
      "tr-TR": canonical,
      en: `https://www.veloraappy.com/en/${aiReceptionist.en.slug}`,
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
  return <AiReceptionistPage copy={copy} locale="tr" canonicalUrl={canonical} />;
}
