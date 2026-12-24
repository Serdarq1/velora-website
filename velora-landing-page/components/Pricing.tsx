"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const appSignUpURL = "https://dashboard.veloraappy.com/sign-up"

// Keep in sync with TIER_PLANS in the dashboard API (billing.py).
const PRICES = {
  tr: {
    starter: { monthly: 1250, yearly: 10000 },
    pro: { monthly: 3000, yearly: 25000 },
  },
  en: {
    starter: { monthly: 25, yearly: 200 },
    pro: { monthly: 65, yearly: 540 },
  },
} as const;

const formatPrice = (value: number, locale: Locale) =>
  locale === "tr" ? `${value.toLocaleString("tr-TR")}₺` : `$${value.toLocaleString("en-US")}`;

interface PricingFeature {
  text: string;
}

interface PricingPlan {
  id: "starter" | "pro";
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  highlight?: boolean;
  badge?: string;
  features: PricingFeature[];
  button: {
    text: string;
    url: string;
  };
}

interface PricingProps {
  heading?: string;
  description?: string;
  className?: string;
  locale?: Locale;
}

type Locale = "tr" | "en";

const pricingContent: Record<Locale, {
  heading: string;
  description: string;
  monthlyLabel: string;
  billedMonthly: string;
  billedYearly: (total: string) => string;
  yearlySaving: (amount: string) => string;
  yearlyNudge: (price: string) => string;
  monthlyToggle: string;
  yearlyToggle: string;
  introductoryOffer: string;
  freeSwitch: string;
  featuresLabel: string;
  plans: PricingPlan[];
}> = {
  tr: {
    heading: "İhtiyacınıza uygun planı seçin",
    description: "Tüm özellikler ve ücretler açık; planınızı güvenle seçin.",
    monthlyLabel: "/ay",
    billedMonthly: "Aylık faturalandırılır",
    billedYearly: (total) => `Yıllık ${total} olarak faturalandırılır`,
    yearlySaving: (amount) => `Aylık ödemeye göre yılda ${amount} daha az`,
    yearlyNudge: (price) => `Yıllık ödemede ayda ${price}`,
    monthlyToggle: "Aylık",
    yearlyToggle: "Yıllık",
    introductoryOffer: "İlk 14 gün ücretsiz, kart gerekmez.",
    freeSwitch: "Başka bir program mı kullanıyorsunuz? Müşteri kayıtlarınızı ve temel işletme verilerinizi Velora'ya ücretsiz aktarıyoruz.",
    featuresLabel: "Plana dâhil özellikler",
    plans: [
      {
        id: "starter",
        name: "Starter",
        description: "Günlük salon operasyonunuzu eksiksiz yönetmek için ihtiyacınız olan her şey.",
        monthlyPrice: PRICES.tr.starter.monthly,
        yearlyPrice: PRICES.tr.starter.yearly,
        features: [
          { text: "Sınırsız randevu, müşteri ve hizmet" },
          { text: "5 ekip üyesine kadar kullanım" },
          { text: "Gelişmiş takvim ve yönetim paneli" },
          { text: "Salonunuza özel web sitesi ve çevrim içi randevu (salonunuz.veloraappy.com)" },
          { text: "Ekip yönetimi, yetkilendirme, izin ve vardiya takibi" },
          { text: "Maaş, ödeme, prim ve komisyon takibi" },
          { text: "Detaylı müşteri, ekip ve ciro analizleri" },
          { text: "Stok, tedarikçi, satış ve gider yönetimi" },
          { text: "Paket satışı, seans ve kalan ödeme takibi" },
          { text: "Ziyaret sonrası otomatik değerlendirme isteği ve Google yorum bağlantısı" },
          { text: "Müşteri verilerini içe ve dışa aktarma, notlar ve işlem geçmişi" },
          { text: "Sadakat puanı sistemi ve danışmanlık formları" },
          { text: "WhatsApp ve e-posta ile randevu hatırlatmaları" },
          { text: "Instagram randevu ve mesaj entegrasyonu" },
          { text: "Google Takvim ile senkronizasyon" },
          { text: "Mesaj kredisi cüzdanı" },
        ],
        button: {
          text: "Hemen başlayın",
          url: appSignUpURL,
        },
      },
      {
        id: "pro",
        name: "Pro",
        description: "Starter'ın tüm özelliklerine ek olarak yapay zekâ ve gelişmiş pazarlama araçları.",
        monthlyPrice: PRICES.tr.pro.monthly,
        yearlyPrice: PRICES.tr.pro.yearly,
        highlight: true,
        badge: "Popüler",
        features: [
          { text: "Starter planındaki tüm özellikler" },
          { text: "Sınırsız ekip üyesi; kullanıcı başına ek ücret yok" },
          { text: "Yapay zekâ resepsiyonist: WhatsApp, Instagram DM ve SMS üzerinden 7/24 randevu yönetimi" },
          { text: "Yapay zekâ iş koçu: performans, müşteriler ve boş saatler için veriye dayalı öneriler" },
          { text: "Tüm müşteri mesajları için tek gelen kutusu" },
          { text: "WhatsApp, SMS ve e-posta pazarlama kampanyaları" },
          { text: "Müşteri geri kazanımı ve doğum günü otomasyonları" },
          { text: "Kampanya geçmişi ve performans analizleri" },
          { text: "Kesintisiz mesajlaşma için otomatik kredi yükleme" },
          { text: "Web sitenizde WhatsApp düğmesi ve Velora bağlantısını gizleme seçeneği" },
          { text: "Müşteri geri kazanım uyarıları" },
        ],
        button: {
          text: "Hemen başlayın",
          url: appSignUpURL,
        },
      },
    ],
  },
  en: {
    heading: "Pricing",
    description: "Choose the plan that fits your salon.",
    monthlyLabel: "/mo",
    billedMonthly: "Billed monthly",
    billedYearly: (total) => `Billed yearly for ${total}`,
    yearlySaving: (amount) => `${amount} less a year than paying monthly`,
    yearlyNudge: (price) => `${price} a month when paid yearly`,
    monthlyToggle: "Monthly",
    yearlyToggle: "Yearly",
    introductoryOffer: "Free for the first 14 days, no card needed.",
    freeSwitch: "Using another system? We move your client records and essential business data to Velora for free.",
    featuresLabel: "All features included",
    plans: [
      {
        id: "starter",
        name: "Starter",
        description: "Everything you need to run your salon end to end.",
        monthlyPrice: PRICES.en.starter.monthly,
        yearlyPrice: PRICES.en.starter.yearly,
        features: [
          { text: "Unlimited appointments, clients and services" },
          { text: "Up to 5 staff members" },
          { text: "Full calendar and dashboard" },
          { text: "Your own salon website with online booking: your-salon.veloraappy.com" },
          { text: "Staff management, permissions, shifts and leave" },
          { text: "Staff payroll, payments and commission tracking" },
          { text: "Detailed client, staff and revenue analytics" },
          { text: "Inventory, suppliers, sales and expenses" },
          { text: "Package sales with session and balance tracking" },
          { text: "Automatic review requests after visits, with your Google review link" },
          { text: "Client import/export, notes and history" },
          { text: "Reward points and consultation form uploads" },
          { text: "WhatsApp and email appointment reminders" },
          { text: "Instagram booking and messaging integration" },
          { text: "Google Calendar sync" },
          { text: "Unlimited reminder, confirmation, update and cancellation messages" },
        ],
        button: { text: "Get started", url: appSignUpURL },
      },
      {
        id: "pro",
        name: "Pro",
        description: "Everything in Starter, plus AI and marketing that fill your calendar.",
        monthlyPrice: PRICES.en.pro.monthly,
        yearlyPrice: PRICES.en.pro.yearly,
        highlight: true,
        badge: "Popular",
        features: [
          { text: "Everything in Starter" },
          { text: "Unlimited staff — add your whole team, no per-seat fees" },
          { text: "AI receptionist: books 24/7 over WhatsApp, Instagram DM and SMS" },
          { text: "AI business coach: ask anything about performance, clients and openings" },
          { text: "One unified inbox for every client conversation" },
          { text: "Marketing campaigns: WhatsApp, SMS and email blasts" },
          { text: "Automations that win back clients and celebrate birthdays" },
          { text: "Campaign history and performance analytics" },
          { text: "WhatsApp button on your website, and the option to hide the Velora link" },
          { text: "Client retention alerts before regulars slip away" },
        ],
        button: { text: "Get started", url: appSignUpURL },
      },
    ],
  },
};

const Pricing = ({
  heading,
  description,
  className,
  locale = "tr",
}: PricingProps) => {
  const content = pricingContent[locale];
  const [period, setPeriod] = useState<"monthly" | "yearly">("yearly");

  return (
    <>
      <section className={cn("py-20 sm:py-24 lg:py-32", className)}>
      <div className="container">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-semibold text-pretty sm:text-4xl lg:text-6xl">
            {heading ?? content.heading}
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base lg:text-xl">{description ?? content.description}</p>
          <p className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            {content.introductoryOffer}
          </p>
          <p className="max-w-xl text-sm text-pretty text-foreground sm:text-base">{content.freeSwitch}</p>
          <div className="inline-flex rounded-full border p-1">
            {(["monthly", "yearly"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setPeriod(option)}
                className={cn(
                  "cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition",
                  period === option ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {option === "monthly" ? content.monthlyToggle : content.yearlyToggle}
              </button>
            ))}
          </div>
          <div className="flex w-full flex-col items-start justify-center gap-6 md:flex-row md:items-start md:justify-center">
            {content.plans.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "relative flex min-h-[560px] w-full max-w-md flex-col justify-between text-left shadow-lg",
                  plan.highlight && "border-primary",
                )}
              >
                {plan.badge ? (
                  <span className="absolute -top-3 right-6 z-30 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                    {plan.badge}
                  </span>
                ) : null}
                <CardHeader className="relative z-20">
                  <CardTitle>
                    <p>{plan.name}</p>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  <div className="flex items-end">
                    <span className="text-4xl font-semibold">
                      {formatPrice(period === "yearly" ? Math.round(plan.yearlyPrice / 12) : plan.monthlyPrice, locale)}
                    </span>
                    <span className="text-2xl font-semibold text-muted-foreground">{content.monthlyLabel}</span>
                  </div>
                  {period === "yearly" ? (
                    <>
                      <p className="text-sm text-foreground">{content.billedYearly(formatPrice(plan.yearlyPrice, locale))}</p>
                      <p className="text-sm font-medium text-primary">
                        {content.yearlySaving(formatPrice(plan.monthlyPrice * 12 - plan.yearlyPrice, locale))}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm text-foreground">{content.billedMonthly}</p>
                      <button
                        type="button"
                        onClick={() => setPeriod("yearly")}
                        className="cursor-pointer justify-self-start text-left text-sm font-medium text-primary underline underline-offset-2"
                      >
                        {content.yearlyNudge(formatPrice(Math.round(plan.yearlyPrice / 12), locale))}
                      </button>
                    </>
                  )}
                </CardHeader>
                <CardContent className="relative z-20">
                  <Separator className="mb-6" />
                  <p className="text-sm font-semibold text-foreground">{content.featuresLabel}</p>
                  <ul className="mt-4 space-y-3">
                    {plan.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm"
                      >
                        <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="relative z-20 mt-auto">
                  <Button
                    asChild
                    className="min-h-11 w-full border border-primary bg-white text-primary transition hover:bg-primary hover:text-white"
                  >
                    <a href={plan.button.url} target="_blank">
                      {plan.button.text}
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}

          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export { Pricing };
