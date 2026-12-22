import type { Metadata } from "next";

import { AiReceptionistPage } from "@/components/AiReceptionistPage";
import { aiReceptionist } from "@/lib/ai-receptionist";

const copy = aiReceptionist.en;
const canonical = `https://www.veloraappy.com/en/${copy.slug}`;
const trCanonical = `https://www.veloraappy.com/${aiReceptionist.tr.slug}`;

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
  return <AiReceptionistPage copy={copy} locale="en" canonicalUrl={canonical} />;
}
