import type { Metadata } from "next";

import { CallToAction } from "@/components/CallToAction";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { HelpCenter } from "@/components/HelpCenter";
import Navigation from "@/components/Navigation";
import { Pricing } from "@/components/Pricing";
import { SectionIntro } from "@/components/SectionIntro";
import { softwareSchema } from "@/lib/software-schema";

export const metadata: Metadata = {
  title: "Salon Software Pricing",
  description: "Compare Velora Starter and Pro plans and choose the right tools for your salon.",
  alternates: {
    canonical: "https://www.veloraappy.com/en/pricing",
    languages: {
      "tr-TR": "https://www.veloraappy.com/pricing",
      en: "https://www.veloraappy.com/en/pricing",
      "x-default": "https://www.veloraappy.com/pricing",
    },
  },
  openGraph: {
    locale: "en_US",
    title: "Salon Software Pricing | Velora",
    description: "Compare Velora Starter and Pro plans and choose the right tools for your salon.",
    url: "https://www.veloraappy.com/en/pricing",
  },
};

export default function EnglishPricingPage() {
  return (
    <main lang="en" className="overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema("en")) }}
      />
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navigation locale="en" />
      </div>
      <section className="px-4 pb-6 pt-20 sm:px-6 lg:px-8">
        <SectionIntro
          title="Two plans built around your salon: Starter and Pro."
          description="Choose the plan that matches your team and growth goals. Upgrade whenever you need more automation."
        />
      </section>
      <Pricing locale="en" />
      <CallToAction locale="en" title="Ready to get started?" buttonText="Get started" />
      <HelpCenter locale="en" />
      <Faq locale="en" />
      <Footer locale="en" />
    </main>
  );
}
