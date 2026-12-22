import type { Metadata } from "next";

import { BlogIndexPage } from "@/components/BlogIndexPage";

const canonical = "https://www.veloraappy.com/en/blog";

export const metadata: Metadata = {
  title: "Salon Business Blog",
  description:
    "Practical guidance for salons and beauty businesses on bookings, staff planning, client loyalty, and growth.",
  alternates: {
    canonical,
    languages: {
      "tr-TR": "https://www.veloraappy.com/blog",
      en: canonical,
      "x-default": "https://www.veloraappy.com/blog",
    },
  },
  openGraph: {
    locale: "en_US",
    title: "Salon Business Blog | Velora",
    description: "Practical guidance for salons and beauty businesses on bookings, staff planning, client loyalty, and growth.",
    url: canonical,
  },
};

export default function EnglishBlogPage() {
  return <BlogIndexPage locale="en" />;
}
