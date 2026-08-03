import Script from "next/script";
import { Check, X } from "lucide-react";

import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { HelpCenter } from "@/components/HelpCenter";
import Navigation from "@/components/Navigation";
import { SectionIntro } from "@/components/SectionIntro";
import { Card, CardContent } from "@/components/ui/card";
import type { AiReceptionistCopy } from "@/lib/ai-receptionist";

interface AiReceptionistPageProps {
  copy: AiReceptionistCopy;
  locale: "tr" | "en";
  canonicalUrl: string;
}

const AiReceptionistPage = ({ copy, locale, canonicalUrl }: AiReceptionistPageProps) => {
  const isEnglish = locale === "en";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Velora AI Receptionist",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    url: canonicalUrl,
    description: copy.metaDescription,
    offers: {
      "@type": "Offer",
      priceCurrency: isEnglish ? "USD" : "TRY",
      price: isEnglish ? "65" : "2000",
    },
  };

  return (
    <div className="overflow-x-hidden bg-background" lang={locale}>
      <Script id="schema-faq-ai-receptionist" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Script id="schema-software-ai-receptionist" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />

      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navigation locale={locale} />
      </div>

      <section className="px-4 pb-6 pt-20 sm:px-6 lg:px-8">
        <SectionIntro title={copy.h1} description={copy.heroSubtitle} />
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-2xl font-semibold tracking-tight sm:text-3xl">
            {copy.howItWorksHeading}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.howItWorksSteps.map((step) => (
              <Card key={step.title} className="h-full rounded-2xl border border-black/5 bg-white shadow-sm">
                <CardContent className="space-y-2">
                  <h3 className="text-base font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-2xl font-semibold tracking-tight sm:text-3xl">
            {copy.beforeAfterHeading}
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">{isEnglish ? "Without it" : "Öncesinde"}</h3>
              {copy.before.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <X className="mt-1 h-4 w-4 shrink-0 text-red-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">{isEnglish ? "With Velora" : "Velora ile"}</h3>
              {copy.after.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-2xl font-semibold tracking-tight sm:text-3xl">
            {copy.featuresHeading}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {copy.features.map((feature) => (
              <Card key={feature.title} className="h-full rounded-2xl border border-black/5 bg-white shadow-sm">
                <CardContent className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        locale={locale}
        title={copy.ctaTitle}
        subtitle={copy.ctaSubtitle}
        buttonText={isEnglish ? "Get started" : "Ücretsiz başlayın"}
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">{copy.faqHeading}</h2>
          <div className="space-y-6">
            {copy.faq.map((item) => (
              <div key={item.question} className="border-b border-gray-200 pb-6">
                <h3 className="text-base font-medium sm:text-lg">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HelpCenter locale={locale} />
      <Footer locale={locale} />
    </div>
  );
};

export { AiReceptionistPage };
