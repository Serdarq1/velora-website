import type { Metadata } from 'next'
import { CallToAction } from '@/components/CallToAction'
import { Faq } from '@/components/Faq'
import { Footer } from '@/components/Footer'
import { HelpCenter } from '@/components/HelpCenter'
import Navigation from '@/components/Navigation'
import { SectionIntro } from '@/components/SectionIntro'
import { faqSchema } from '@/lib/faq'
import React from 'react'

export const metadata: Metadata = {
  title: "Sık Sorulan Sorular",
  description:
    "Velora'nın randevu yönetimi, fiyatlandırma, veri güvenliği ve entegrasyon özellikleri hakkında sık sorulan soruların yanıtlarını inceleyin.",
  alternates: {
    canonical: "https://www.veloraappy.com/faq",
    languages: {
      "tr-TR": "https://www.veloraappy.com/faq",
      en: "https://www.veloraappy.com/en/faq",
      "x-default": "https://www.veloraappy.com/faq",
    },
  },
  openGraph: {
    title: "Sık Sorulan Sorular | Velora",
    description:
      "Velora'nın randevu yönetimi, fiyatlandırma, veri güvenliği ve entegrasyon özellikleri hakkında bilgi alın.",
    url: "https://www.veloraappy.com/faq",
  },
};

const page = () => {
  return (
   <div className='overflow-x-hidden bg-background'>
    <script
      id="schema-faq"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema("tr")) }}
    />
    <div className='p-3'>
        <Navigation />
    </div>
    <div>
        <section className="px-4 pt-20 pb-6 sm:px-6 lg:px-8">
          <SectionIntro
            title="Sık Sorulan Sorular"
            description="Velora hakkında merak ettiğiniz konuların yanıtlarını inceleyin. Daha fazla desteğe ihtiyaç duyarsanız ekibimizle dilediğiniz zaman iletişime geçin."
          />
        </section>
        <Faq />
        <CallToAction />
        <HelpCenter />
        <Footer />
    </div>
   </div>
  )
}

export default page
