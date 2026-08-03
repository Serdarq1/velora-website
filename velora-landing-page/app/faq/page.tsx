import type { Metadata } from 'next'
import Script from 'next/script'
import { CallToAction } from '@/components/CallToAction'
import { Faq } from '@/components/Faq'
import { Footer } from '@/components/Footer'
import { HelpCenter } from '@/components/HelpCenter'
import Navigation from '@/components/Navigation'
import { SectionIntro } from '@/components/SectionIntro'
import React from 'react'

export const metadata: Metadata = {
  title: "Sık Sorulan Sorular",
  description:
    "Velora'nın randevu yönetimi, fiyatlandırma, veri güvenliği ve entegrasyon özellikleri hakkında sık sorulan soruların yanıtlarını inceleyin.",
  alternates: {
    canonical: "https://veloraappy.com/faq",
    languages: {
      "tr-TR": "https://veloraappy.com/faq",
      en: "https://veloraappy.com/en/faq",
      "x-default": "https://veloraappy.com/faq",
    },
  },
  openGraph: {
    title: "Sık Sorulan Sorular | Velora",
    description:
      "Velora'nın randevu yönetimi, fiyatlandırma, veri güvenliği ve entegrasyon özellikleri hakkında bilgi alın.",
    url: "https://veloraappy.com/faq",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Velora işletmemin büyümesine nasıl yardımcı olur?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Velora, günlük operasyonunuzu düzenlemenin yanı sıra işletmenizi verilerle yönetmenizi sağlar. Gelir, müşteri ve ekip performansını tek ekranda izleyebilirsiniz.",
      },
    },
    {
      "@type": "Question",
      name: "Gizli veya ek bir ücret var mı?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Hayır. Starter ve Pro planlarına dâhil olan tüm özellikler üyelik öncesinde açıkça belirtilir; gizli maliyet bulunmaz.",
      },
    },
    {
      "@type": "Question",
      name: "Velora hangi işletmeler için uygundur?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Velora; kuaförler, berberler, kaş ve kirpik stüdyoları, tırnak salonları, spa merkezleri ve benzeri güzellik işletmeleri için geliştirilmiştir.",
      },
    },
    {
      "@type": "Question",
      name: "Velora randevuya gelmeme oranını azaltır mı?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Evet. Otomatik randevu hatırlatmaları, unutulan randevuların ve son dakika iptallerinin azaltılmasına yardımcı olur.",
      },
    },
    {
      "@type": "Question",
      name: "Salonda değilken bilgilerime erişebilir miyim?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Evet. İnternet bağlantınız olduğu sürece telefon, tablet veya bilgisayarınızdan Velora'ya erişebilirsiniz.",
      },
    },
    {
      "@type": "Question",
      name: "Müşterilerim çevrim içi randevu oluşturabilir mi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Evet. İşletmenize özel randevu bağlantısını paylaşarak müşterilerinizin uygun saatleri görmesini ve doğrudan randevu oluşturmasını sağlayabilirsiniz.",
      },
    },
    {
      "@type": "Question",
      name: "WhatsApp ve Instagram üzerinden randevu alabilir miyim?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Evet. WhatsApp ve Instagram entegrasyonları sayesinde müşteri mesajlarını tek panelden yönetebilir, talepleri hızla randevuya dönüştürebilirsiniz.",
      },
    },
    {
      "@type": "Question",
      name: "Verilerim güvende mi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Evet. Verileriniz güvenli sunucularda saklanır. Sistem, veri güvenliğini ve hizmet sürekliliğini koruyacak şekilde yapılandırılmıştır.",
      },
    },
    {
      "@type": "Question",
      name: "Velora'yı kullanmak kolay mı?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Evet. Velora, teknik bilgi gerektirmeyen sade ve anlaşılır bir arayüze sahiptir.",
      },
    },
    {
      "@type": "Question",
      name: "Velora'yı kullanmadan önce deneyebilir miyim?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Evet. Ücretsiz başlayarak Velora'nın iş akışınıza ve işletmenizin ihtiyaçlarına uygunluğunu değerlendirebilirsiniz.",
      },
    },
  ],
};

const page = () => {
  return (
   <div className='overflow-x-hidden bg-background'>
    <Script
      id="schema-faq"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
