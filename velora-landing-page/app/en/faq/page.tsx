import type { Metadata } from "next";

import { CallToAction } from "@/components/CallToAction";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { HelpCenter } from "@/components/HelpCenter";
import Navigation from "@/components/Navigation";
import { SectionIntro } from "@/components/SectionIntro";
import { faqSchema } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about Velora appointments, payments, security, integrations, and salon management.",
  alternates: {
    canonical: "https://www.veloraappy.com/en/faq",
    languages: {
      "tr-TR": "https://www.veloraappy.com/faq",
      en: "https://www.veloraappy.com/en/faq",
      "x-default": "https://www.veloraappy.com/faq",
    },
  },
  openGraph: {
    locale: "en_US",
    title: "Frequently Asked Questions | Velora",
    description: "Answers about Velora appointments, payments, security, integrations, and salon management.",
    url: "https://www.veloraappy.com/en/faq",
  },
};

export default function EnglishFaqPage() {
  return (
    <main lang="en" className="overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema("en")) }}
      />
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navigation locale="en" />
      </div>
      <section className="px-4 pb-6 pt-20 sm:px-6 lg:px-8">
        <SectionIntro
          title="Frequently asked questions"
          description="Find answers about Velora, or contact our team whenever you need more help."
        />
      </section>
      <Faq locale="en" />
      <CallToAction locale="en" title="Ready to get started?" buttonText="Get started" />
      <HelpCenter locale="en" />
      <Footer locale="en" />
    </main>
  );
}
