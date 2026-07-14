"use client";

import { CircleCheck, CircleQuestionMark } from "lucide-react";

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

interface PricingFeature {
  text: string;
}

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: string;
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
  introductoryOffer: string;
  plans: PricingPlan[];
}> = {
  tr: {
    heading: "Fiyatlandırma",
    description: "Tüm özellikleri kapsayan tek paket.",
    monthlyLabel: "/aylık",
    introductoryOffer: "İlk 3 ay boyunca aylık 1₺. Sonrasında aylık 1250₺.",
    plans: [
      {
        id: "velora",
        name: "Velora",
        description: "Salonunuzun tüm ihtiyaçlarını karşılayan kapsamlı plan",
        monthlyPrice: "1250₺",
        features: [
          { text: "Randevu yönetimi" },
          { text: "Online randevu alma" },
          { text: "Hatırlatma, onay ve iptal mesajları" },
          { text: "Ekip takvimi" },
          { text: "Google takvim entegrasyonu" },
          { text: "Hizmet ve kasa yönetimi" },
          { text: "Ekip ve komisyon takibi" },
          { text: "Ürün ve envanter yönetimi" },
          { text: "Whatsapp entegrasyonu (Yakında)" },
          { text: "Instagram entegrasyonu (Yakında)" },
          { text: "Detaylı personel ve müşteri analizi" },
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
    introductoryOffer: "For your first 3 months, every plan is just $1 per month.",
    plans: [
      {
        id: "starter",
        name: "Starter",
        description: "Everything you need to manage appointments with confidence.",
        monthlyPrice: "$19",
        features: [
          { text: "Appointment management" },
          { text: "Online booking" },
          { text: "Appointment reminders, confirmations and cancellations" },
          { text: "Service management" },
          { text: "Basic customer insights" },
        ],
        button: { text: "Get started", url: appSignUpURL },
      },
      {
        id: "professional",
        name: "Professional",
        description: "More control for growing teams and busy salons.",
        monthlyPrice: "$49",
        features: [
          { text: "Everything in Starter" },
          { text: "Team calendar and management" },
          { text: "Google Calendar integration" },
          { text: "Commission and payment tracking" },
          { text: "Product and inventory management" },
        ],
        button: { text: "Get started", url: appSignUpURL },
      },
      {
        id: "business",
        name: "Business",
        description: "Advanced tools for established, multi-team businesses.",
        monthlyPrice: "$99",
        features: [
          { text: "Everything in Professional" },
          { text: "Unlimited team members" },
          { text: "Advanced staff and customer analytics" },
          { text: "WhatsApp integration (Coming soon)" },
          { text: "Instagram integration (Coming soon)" },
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
          <div className="flex w-full flex-col items-start justify-center gap-6 md:flex-row md:items-start md:justify-center">
            {content.plans.map((plan) => (
              <Card
                key={plan.id}
                className="relative flex min-h-[560px] w-full max-w-md flex-col justify-between text-left shadow-lg"
              >
                <CardHeader className="relative z-20">
                  <CardTitle>
                    <p>{plan.name}</p>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  <div className="flex items-end">
                    <span className="text-4xl font-semibold">
                      {plan.monthlyPrice}
                    </span>
                    <span className="text-2xl font-semibold text-muted-foreground">
                      {content.monthlyLabel}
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
        </div>
      </div>
    </section>
    </>
  );
};

export { Pricing };
