import type { Metadata } from 'next'
import { CallToAction } from '@/components/CallToAction';
import { Compare } from '@/components/Compare';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';
import { HelpCenter } from '@/components/HelpCenter';
import Navigation from '@/components/Navigation';
import { Pricing } from '@/components/Pricing';
import { SectionIntro } from '@/components/SectionIntro';
import React from 'react'

export const metadata: Metadata = {
  title: "Fiyatlandırma",
  description:
    "Salonunuza uygun şeffaf fiyatlandırma: Starter ve Pro paketleri | gizli ücret yok. İlk 3 ay aylık sadece 1₺. Hemen inceleyin.",
  alternates: {
    canonical: "https://veloraappy.com/pricing",
  },
  openGraph: {
    title: "Fiyatlandırma | Velora",
    description:
      "Salonunuza uygun şeffaf fiyatlandırma: Starter ve Pro paketleri | gizli ücret yok. İlk 3 ay aylık sadece 1₺.",
    url: "https://veloraappy.com/pricing",
  },
};

const page = () => {
  return (
    <div className="overflow-x-hidden bg-background">
      <div className="p-3">
        <Navigation />
      </div>
      <div>
        <section className="px-4 pt-20 pb-6 sm:px-6 lg:px-8">
          <SectionIntro
            title="Salonunuza uygun iki paket: Starter ve Pro. İlk 3 ay aylık sadece 1₺."
            description={
              <>
                Hangi paketi seçerseniz seçin ilk 3 ay boyunca aylık sadece 1₺ ödersiniz. Davet ettiğiniz kişi başına 1 aylık ücretsiz üyelik kazanırsınız.{" "}
                <br />
                <span className='text-zinc-600 text-sm'>*Abonelik fiyatına KDV dahildir.</span>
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
