import type { Metadata } from 'next'
import { About } from '@/components/About'
import { CallToAction } from '@/components/CallToAction'
import { Faq } from '@/components/Faq'
import { Footer } from '@/components/Footer'
import { HelpCenter } from '@/components/HelpCenter'
import Navigation from '@/components/Navigation'
import React from 'react'

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Velora'nın güzellik işletmelerinin operasyonlarını sadeleştirme hedefini, yaklaşımını ve sunduğu çözümleri keşfedin.",
  alternates: {
    canonical: "https://www.veloraappy.com/about",
    languages: {
      "tr-TR": "https://www.veloraappy.com/about",
      en: "https://www.veloraappy.com/en/about",
      "x-default": "https://www.veloraappy.com/about",
    },
  },
  openGraph: {
    title: "Hakkımızda | Velora",
    description:
      "Velora'nın güzellik işletmelerinin operasyonlarını sadeleştiren yaklaşımını ve sunduğu çözümleri keşfedin.",
    url: "https://www.veloraappy.com/about",
  },
};

const appSignUpURL = "https://dashboard.veloraappy.com/sign-up"

const page = () => {
  return (
    <div className="overflow-x-hidden bg-background">
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navigation />
      </div>
      <div className="w-full">
        <About
          containerClassName="px-4 sm:px-6"
          achievementsFullBleed
          title="Hakkımızda"
          mainImage={{
            src: "/dashboard.png",
            alt: "Velora özet paneli.",
          }}
          breakout={{
            title: "Birkaç adımda kullanmaya başlayın.",
            description:
              "Kurulumunuzu tamamlayın, ekibinizi davet edin ve mevcut verilerinizi aktararak panelinizi kısa sürede kullanıma hazır hâle getirin.",
            buttonText: "Ücretsiz başlayın",
            buttonUrl: appSignUpURL,
          }}
        />
      </div>
      <CallToAction />
      <HelpCenter />
      <Faq />
      <Footer className="ml-0" />
    </div>
  )
}

export default page
