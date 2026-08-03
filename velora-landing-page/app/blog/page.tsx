import type { Metadata } from "next";

import { BlogIndexPage } from "@/components/BlogIndexPage";

const canonical = "https://veloraappy.com/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Salon ve güzellik işletmeleri için randevu yönetimi, ekip planlaması, müşteri sadakati ve büyüme üzerine pratik yazılar.",
  alternates: {
    canonical,
    languages: {
      "tr-TR": canonical,
      en: "https://veloraappy.com/en/blog",
      "x-default": canonical,
    },
  },
  openGraph: {
    title: "Blog | Velora",
    description:
      "Salon ve güzellik işletmeleri için randevu yönetimi, ekip planlaması, müşteri sadakati ve büyüme üzerine pratik yazılar.",
    url: canonical,
  },
};

export default function BlogPage() {
  return <BlogIndexPage locale="tr" />;
}
