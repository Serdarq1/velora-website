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
  title: "Kuaför ve Güzellik Salonu Randevu Programı | Velora",
  description:
    "Randevu, müşteri iletişimi, ekip, stok ve finans yönetimini tek platformda birleştirin. Yapay zekâ resepsiyonistiniz talepleri 7/24 randevuya dönüştürsün.",
  alternates: {
    canonical: "https://www.veloraappy.com",
    languages: {
      "tr-TR": "https://www.veloraappy.com",
      en: "https://www.veloraappy.com/en",
      "x-default": "https://www.veloraappy.com",
    },
  },
  openGraph: {
    title: "Kuaför ve Güzellik Salonu Randevu Programı | Velora",
    description:
      "Randevu, müşteri iletişimi, ekip, stok ve finans yönetimini tek platformda birleştirin. Yapay zekâ resepsiyonistiniz talepleri 7/24 randevuya dönüştürsün.",
    url: "https://www.veloraappy.com",
  },
};

export default function Home() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema("tr")) }}
      />
      <Hero />
      <AppStore className="mt-0 pb-16 sm:pb-20" />
      <div id="features" className="scroll-mt-8">
        <Section />
      </div>
      <FeatureSlides />
      <CompareAlternatives />
      <OneSubscription />
      <WhySwitch />
      <ProductLayout />
      <Referrals />
      <div id="pricing" className="scroll-mt-8">
        <Pricing />
      </div>
      <div id="faq" className="scroll-mt-8">
        <Faq />
      </div>
      <div id="contact" className="scroll-mt-8">
        <HelpCenter />
      </div>
      <CallToAction />
      <Footer />
    </div>
  );
}
