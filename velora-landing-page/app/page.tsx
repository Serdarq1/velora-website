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

export const metadata: Metadata = {
  title: "Velora | Akıllı Salon Yönetim Yazılımı",
  description:
    "Yapay zekâ resepsiyonist WhatsApp ve Instagram mesajlarınızı 7/24 yanıtlar, uygun saati bulur ve randevuyu takviminize yazar. Randevu, personel, ciro ve stok tek uygulamada.",
  alternates: {
    canonical: "https://veloraappy.com",
  },
  openGraph: {
    title: "Velora | Akıllı Salon Yönetim Yazılımı",
    description:
      "Yapay zekâ resepsiyonist WhatsApp ve Instagram mesajlarınızı 7/24 yanıtlar, uygun saati bulur ve randevuyu takviminize yazar. Randevu, personel, ciro ve stok tek uygulamada.",
    url: "https://veloraappy.com",
  },
};

export default function Home() {
  return (
    <div>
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
