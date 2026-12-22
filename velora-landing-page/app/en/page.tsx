import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { FeatureSlides } from "@/components/FeatureSlides";
import { Pricing } from "@/components/Pricing";
import { ProductLayout } from "@/components/ProductLayout";
import { Referrals } from "@/components/Referrals";
import Section from "@/components/Section";
import { CompareAlternatives } from "@/components/CompareAlternatives";
import { OneSubscription } from "@/components/OneSubscription";
import { WhySwitch } from "@/components/WhySwitch";
import { HelpCenter } from "@/components/HelpCenter";
import { Footer } from "@/components/Footer";
import { CallToAction } from "@/components/CallToAction";
import { Faq } from "@/components/Faq";
import { AppStore } from "@/components/AppStore";
import { softwareSchema } from "@/lib/software-schema";

export const metadata: Metadata = {
  title: { absolute: "Salon Management & Booking Software | Velora" },
  description:
    "An AI receptionist answers your WhatsApp and Instagram messages 24/7 and books straight into your calendar. Appointments, team, revenue and stock in one app.",
  alternates: {
    canonical: "https://www.veloraappy.com/en",
    languages: {
      "tr-TR": "https://www.veloraappy.com",
      en: "https://www.veloraappy.com/en",
      "x-default": "https://www.veloraappy.com",
    },
  },
  openGraph: {
    locale: "en_US",
    title: "Salon Management & Booking Software | Velora",
    description:
      "An AI receptionist answers your WhatsApp and Instagram messages 24/7 and books straight into your calendar.",
    url: "https://www.veloraappy.com/en",
  },
};

export default function EnglishHome() {
  return (
    <main lang="en">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema("en")) }}
      />
      <Hero locale="en" />
      <AppStore locale="en" className="mt-0 pb-16 sm:pb-20" />
      <div id="features" className="scroll-mt-8">
        <Section locale="en" />
      </div>
      <FeatureSlides locale="en" />
      <CompareAlternatives locale="en" />
      <OneSubscription locale="en" />
      <WhySwitch locale="en" />
      <ProductLayout locale="en" />
      <Referrals title="Trusted by salons" subtitle="Businesses that choose Velora with confidence" />
      <div id="pricing" className="scroll-mt-8">
        <Pricing locale="en" />
      </div>
      <div id="faq" className="scroll-mt-8">
        <Faq locale="en" />
      </div>
      <div id="contact" className="scroll-mt-8">
        <HelpCenter locale="en" />
      </div>
      <CallToAction
        locale="en"
        title="Ready to get started?"
        subtitle="Get support tailored to your salon and start growing today."
        buttonText="Get started"
      />
      <Footer locale="en" />
    </main>
  );
}
