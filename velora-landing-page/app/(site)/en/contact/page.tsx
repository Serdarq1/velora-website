import type { Metadata } from "next";

import { CallToAction } from "@/components/CallToAction";
import ContactPage from "@/components/ContactPage";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Referrals } from "@/components/Referrals";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Velora team for product questions, pricing, onboarding, or support.",
  alternates: {
    canonical: "https://www.veloraappy.com/en/contact",
    languages: {
      "tr-TR": "https://www.veloraappy.com/contact",
      en: "https://www.veloraappy.com/en/contact",
      "x-default": "https://www.veloraappy.com/contact",
    },
  },
  openGraph: {
    locale: "en_US",
    title: "Contact | Velora",
    description: "Contact the Velora team for product questions, pricing, onboarding, or support.",
    url: "https://www.veloraappy.com/en/contact",
  },
};

export default function EnglishContactPage() {
  return (
    <main lang="en" className="overflow-x-hidden bg-background">
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navigation locale="en" />
      </div>
      <div className="mt-16 space-y-16">
        <ContactPage locale="en" />
        <Referrals title="Trusted by salons" subtitle="Businesses that choose Velora with confidence" />
        <Faq locale="en" />
        <CallToAction locale="en" title="Ready to get started?" buttonText="Get started" />
      </div>
      <Footer locale="en" />
    </main>
  );
}
