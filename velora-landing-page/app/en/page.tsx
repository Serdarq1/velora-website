import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Pricing } from "@/components/Pricing";
import { ProductLayout } from "@/components/ProductLayout";
import { ProductMain } from "@/components/ProductMain";
import { ProductSection } from "@/components/ProductSection";
import { Referrals } from "@/components/Referrals";
import Section from "@/components/Section";
import { HelpCenter } from "@/components/HelpCenter";
import { Footer } from "@/components/Footer";
import { CallToAction } from "@/components/CallToAction";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = {
  title: "Velora | Smart Salon Management Software",
  description: "Manage appointments, your team, and revenue in one place with salon software built for beauty businesses.",
  alternates: { canonical: "https://veloraappy.com/en", languages: { "tr-TR": "https://veloraappy.com", "en": "https://veloraappy.com/en" } },
  openGraph: {
    locale: "en_US",
    title: "Velora | Smart Salon Management Software",
    description: "Manage appointments, your team, and revenue in one place.",
    url: "https://veloraappy.com/en",
  },
};

export default function EnglishHome() {
  return (
    <main lang="en">
      <Hero
        locale="en"
        heading="The next-generation management app for beauty salons."
        description="Bring every tool you need to run your salon together in one place. Save time, stay organized, and grow your revenue."
        button={{ text: "Discover Velora", url: "https://dashboard.veloraappy.com/sign-up" }}
      />
      <div id="features"><Section locale="en" /></div>
      <ProductSection locale="en" />
      <ProductMain locale="en" heading="The easiest way to manage your salon operations." />
      <Referrals title="Trusted by salons" subtitle="Businesses that choose Velora with confidence" />
      <ProductLayout
        locale="en"
        title="One app for everything your salon needs."
        description="Manage your entire salon in a few clicks and unlock more growth."
      />
      <div id="pricing"><Pricing locale="en" /></div>
      <CallToAction
        locale="en"
        title="Ready to get started?"
        subtitle="Get support tailored to your salon and start growing today."
        buttonText="Get started"
      />
      <HelpCenter locale="en" />
      <div id="faq"><Faq locale="en" /></div>
      <Footer locale="en" />
    </main>
  );
}
