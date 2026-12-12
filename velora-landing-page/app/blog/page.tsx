import type { Metadata } from "next";

import { BlogIndexPage } from "@/components/BlogIndexPage";

const canonical = "https://www.veloraappy.com/blog";

export const metadata: Metadata = {
  title: "Kuaför ve Güzellik Salonu İşletme Rehberi",
  description:
    "Salon ve güzellik işletmeleri için randevu yönetimi, ekip planlaması, müşteri sadakati ve büyüme üzerine pratik yazılar.",
  alternates: {
    canonical,
    languages: {
      "tr-TR": canonical,
      en: "https://www.veloraappy.com/en/blog",
      "x-default": canonical,
    },
  },
  openGraph: {
    title: "Kuaför ve Güzellik Salonu İşletme Rehberi | Velora",
    description:
      "Salon ve güzellik işletmeleri için randevu yönetimi, ekip planlaması, müşteri sadakati ve büyüme üzerine pratik yazılar.",
    url: canonical,
  },
};

export default function BlogPage() {
  return <BlogIndexPage locale="tr" />;
}
