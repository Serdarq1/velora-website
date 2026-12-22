import type { Metadata } from "next";

import { About } from "@/components/About";
import { CallToAction } from "@/components/CallToAction";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { HelpCenter } from "@/components/HelpCenter";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "About Velora",
  description:
    "Learn how Velora helps beauty salons simplify daily operations, serve clients better, and grow with confidence.",
  alternates: {
    canonical: "https://www.veloraappy.com/en/about",
    languages: {
      "tr-TR": "https://www.veloraappy.com/about",
      en: "https://www.veloraappy.com/en/about",
      "x-default": "https://www.veloraappy.com/about",
    },
  },
  openGraph: {
    locale: "en_US",
    title: "About Velora",
    description: "Learn how Velora helps beauty salons simplify daily operations, serve clients better, and grow with confidence.",
    url: "https://www.veloraappy.com/en/about",
  },
};

const appSignUpURL = "https://dashboard.veloraappy.com/sign-up";

export default function EnglishAboutPage() {
  return (
    <main lang="en" className="overflow-x-hidden bg-background">
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navigation locale="en" />
      </div>
      <About
        containerClassName="px-4 sm:px-6"
        achievementsFullBleed
        title="About Velora"
        description="Salon management should feel simple, clear, and connected."
        story="Velora was created to give beauty businesses a modern way to manage appointments, clients, teams, inventory, payments, and growth from one place."
        mainImage={{ src: "/dashboard_english.png", alt: "Velora dashboard overview" }}
        breakout={{
          title: "Get started in just a few clicks.",
          description: "Set up your workspace, invite your team, and bring your existing data with you.",
          buttonText: "Create an account",
          buttonUrl: appSignUpURL,
        }}
        achievementsTitle="Velora in numbers"
        achievementsDescription="Real-time booking, inventory, and revenue tools help salons operate efficiently and deliver a better client experience."
        achievements={[
          { label: "Appointments managed", value: "1K+" },
          { label: "No-show reduction", value: "95%" },
          { label: "Active salons", value: "35+" },
          { label: "Support", value: "24/7" },
        ]}
      />
      <CallToAction locale="en" title="Ready to get started?" buttonText="Get started" />
      <HelpCenter locale="en" />
      <Faq locale="en" />
      <Footer locale="en" />
    </main>
  );
}
