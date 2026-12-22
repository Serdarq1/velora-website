import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import ContactPage from "@/components/ContactPage";
import { Referrals } from "@/components/Referrals";
import { Footer } from "@/components/Footer";
import { Faq } from "@/components/Faq";
import { CallToAction } from "@/components/CallToAction";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Ürün, fiyatlandırma veya teknik destekle ilgili sorularınız için Velora ekibine ulaşın. Size yardımcı olmaya hazırız.",
  alternates: {
    canonical: "https://www.veloraappy.com/contact",
    languages: {
      "tr-TR": "https://www.veloraappy.com/contact",
      en: "https://www.veloraappy.com/en/contact",
      "x-default": "https://www.veloraappy.com/contact",
    },
  },
  openGraph: {
    title: "İletişim | Velora",
    description:
      "Ürün, fiyatlandırma veya teknik destekle ilgili sorularınız için Velora ekibine ulaşın.",
    url: "https://www.veloraappy.com/contact",
  },
};

const page = () => {
  return (
    <div className="overflow-x-hidden bg-background">
      <div className="p-3">
        <Navigation />
      </div>
      <div className="mt-16 space-y-16">
        <ContactPage />
        <div className="w-full">
          <div className="mb-20">
            <Referrals />
            <Faq />
            <CallToAction />
          </div>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default page;
