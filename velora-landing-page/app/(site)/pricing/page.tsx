import type { Metadata } from 'next'
import { CallToAction } from '@/components/CallToAction';
import { Compare } from '@/components/Compare';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';
import { HelpCenter } from '@/components/HelpCenter';
import Navigation from '@/components/Navigation';
import { Pricing } from '@/components/Pricing';
import { SectionIntro } from '@/components/SectionIntro';
import { softwareSchema } from "@/lib/software-schema";
import React from 'react'

export const metadata: Metadata = {
  title: "Kuaför ve Salon Programı Fiyatları",
  description:
    "Starter ve Pro planlarını karşılaştırın. Şeffaf fiyatlandırma, gizli maliyet yok; ilk 14 gün ücretsiz, kart gerekmez.",
  alternates: {
    canonical: "https://www.veloraappy.com/pricing",
    languages: {
      "tr-TR": "https://www.veloraappy.com/pricing",
      en: "https://www.veloraappy.com/en/pricing",
      "x-default": "https://www.veloraappy.com/pricing",
    },
  },
  openGraph: {
    title: "Kuaför ve Salon Programı Fiyatları | Velora",
    description:
      "Starter ve Pro planlarını karşılaştırın. İlk 14 gün ücretsiz, kart gerekmez; gizli maliyet yok.",
    url: "https://www.veloraappy.com/pricing",
  },
};

const page = () => {
  return (
    <div className="overflow-x-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema("tr")) }}
      />
      <div className="p-3">
        <Navigation />
      </div>
      <div>
        <section className="px-4 pt-20 pb-6 sm:px-6 lg:px-8">
          <SectionIntro
            title="Salonunuz için iki güçlü plan: Starter ve Pro"
            description={
              <>
                Velora'yı 14 gün ücretsiz deneyin, kart bilgisi gerekmez. Davet ettiğiniz her kişi için 1 aylık ücretsiz üyelik kazanın.{" "}
                <br />
                <span className='text-zinc-600 text-sm'>*Abonelik fiyatlarına KDV dâhildir.</span>
              </>
            }
          />
        </section>
        <Pricing />
        <Compare />
        <CallToAction />
        <HelpCenter />
        <Faq />
        <Footer />
      </div>
    </div>
  )
}

export default page
