"use client";

import { useState } from "react";
import { CircleCheck, CircleQuestionMark, Sparkles } from "lucide-react";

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
    starter: { monthly: "1250₺", yearly: "10000₺" },
    pro: { monthly: "2000₺", yearly: "16000₺" },
    ai: "1400₺",
  },
  en: {
    starter: { monthly: "$25", yearly: "$199" },
    pro: { monthly: "$39", yearly: "$319" },
    ai: "$29",
  },
} as const;

interface PricingFeature {
  text: string;
}

interface PricingPlan {
  id: "starter" | "pro";
  name: string;
  description: string;
  monthlyPrice: string;
  yearlyPrice: string;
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
  yearlyLabel: string;
  monthlyToggle: string;
  yearlyToggle: string;
  introductoryOffer: string;
  aiTitle: string;
  aiDescription: string;
  aiBadge: string;
  plans: PricingPlan[];
}> = {
  tr: {
    heading: "Fiyatlandırma",
    description: "Salonunuza uygun paketi seçin.",
    monthlyLabel: "/aylık",
    yearlyLabel: "/yıllık",
    monthlyToggle: "Aylık",
    yearlyToggle: "Yıllık",
    introductoryOffer: "İlk 3 ay boyunca aylık sadece 1₺.",
    aiTitle: "AI Resepsiyonist",
    aiDescription:
      "7/24 WhatsApp, Instagram DM ve SMS üzerinden yapay zekâ ile randevu alma ve tek gelen kutusu. Pro paketine ek olarak aylık " +
      PRICES.tr.ai + ".",
    aiBadge: "Yakında",
    plans: [
      {
        id: "starter",
        name: "Starter",
        description: "Salonunuzu uçtan uca yönetmek için gereken her şey.",
        monthlyPrice: PRICES.tr.starter.monthly,
        yearlyPrice: PRICES.tr.starter.yearly,
        features: [
          { text: "Sınırsız randevu, müşteri ve hizmet" },
          { text: "5 personele kadar ekip" },
          { text: "Tam takvim, panel ve online randevu" },
          { text: "Personel yönetimi, izin ve vardiyalar" },
          { text: "Tam raporlar, maaş ve prim takibi" },
          { text: "Stok, tedarikçi, satış ve gider yönetimi" },
          { text: "Müşteri içe/dışa aktarma, notlar, geçmiş" },
          { text: "Puan (ödül) sistemi ve danışmanlık formları" },
          { text: "WhatsApp + SMS + E-posta randevu hatırlatmaları" },
          { text: "Google Takvim senkronizasyonu" },
          { text: "Mesajlar için kredi cüzdanı" },
        ],
        button: {
          text: "Abone ol",
          url: appSignUpURL,
        },
      },
      {
        id: "pro",
        name: "Pro",
        description: "Starter'daki her şey ve büyümeniz için pazarlama araçları.",
        monthlyPrice: PRICES.tr.pro.monthly,
        yearlyPrice: PRICES.tr.pro.yearly,
        highlight: true,
        badge: "Popüler",
        features: [
          { text: "Starter'daki her şey" },
          { text: "Sınırsız personel" },
          { text: "Pazarlama kampanyaları: WhatsApp, SMS ve e-posta" },
          { text: "Pazarlama otomasyonları: geri kazanım, doğum günü" },
          { text: "Kampanya geçmişi ve analizler" },
          { text: "Otomatik kredi yükleme" },
          { text: "Instagram entegrasyonu: DM kutusu ve yorumlar" },
          { text: "Müşteri geri kazanım uyarıları" },
          { text: "No-show depozito sistemi (Yakında)" },
          { text: "Online ödeme (Yakında)" },
          { text: "Çoklu şube yönetimi (Yakında)" },
        ],
        button: {
          text: "Abone ol",
          url: appSignUpURL,
        },
      },
    ],
  },
  en: {
    heading: "Pricing",
    description: "Choose the plan that fits your salon.",
    monthlyLabel: "/mo",
    yearlyLabel: "/yr",
    monthlyToggle: "Monthly",
    yearlyToggle: "Yearly",
    introductoryOffer: "For your first 3 months, every plan is just $1 per month.",
    aiTitle: "AI Receptionist",
    aiDescription:
      "A 24/7 AI booking agent across WhatsApp, Instagram DM and SMS with a unified inbox. Add-on to Pro for " +
      PRICES.en.ai + "/month.",
    aiBadge: "Coming soon",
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
          { text: "Full calendar, dashboard and online booking" },
          { text: "Staff management, permissions, shifts and leave" },
          { text: "Full reports, payroll and staff commissions" },
          { text: "Inventory, suppliers, sales and expenses" },
          { text: "Client import/export, notes and history" },
          { text: "Reward points and consultation form uploads" },
          { text: "WhatsApp + SMS + Email appointment reminders" },
          { text: "Google Calendar sync" },
          { text: "Credit wallet for reminder messages" },
        ],
        button: { text: "Get started", url: appSignUpURL },
      },
      {
        id: "pro",
        name: "Pro",
        description: "Everything in Starter, plus marketing tools to grow.",
        monthlyPrice: PRICES.en.pro.monthly,
        yearlyPrice: PRICES.en.pro.yearly,
        highlight: true,
        badge: "Popular",
        features: [
          { text: "Everything in Starter" },
          { text: "Unlimited staff" },
          { text: "Marketing campaigns: WhatsApp, SMS and email blasts" },
          { text: "Marketing automations: re-engagement, birthdays" },
          { text: "Campaign history and analytics" },
          { text: "Credits auto top-up" },
          { text: "Instagram integration: DM inbox and comments" },
          { text: "Client retention alerts" },
          { text: "No-show deposit system (Coming soon)" },
          { text: "Online payments (Coming soon)" },
          { text: "Multi-branch management (Coming soon)" },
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
  const [period, setPeriod] = useState<"monthly" | "yearly">("monthly");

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
                      {period === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                    </span>
                    <span className="text-2xl font-semibold text-muted-foreground">
                      {period === "monthly" ? content.monthlyLabel : content.yearlyLabel}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="relative z-20">
                  <Separator className="mb-6" />
                  <ul className="space-y-4">
                    {plan.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm"
                      >
                        {feature.text.includes("Yakında") || feature.text.includes("Coming soon") ? <CircleQuestionMark className="size-4" /> : <CircleCheck className="size-4" />}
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

          {/* AI Receptionist teaser — no purchase flow until launch */}
          <div className="mx-auto mt-4 flex w-fit max-w-xl flex-col items-center gap-3 rounded-2xl border border-dashed border-primary/40 px-6 py-5 text-center sm:flex-row sm:text-left">
            <Sparkles className="size-6 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-semibold">
                {content.aiTitle}{" "}
                <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  {content.aiBadge}
                </span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{content.aiDescription}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export { Pricing };
