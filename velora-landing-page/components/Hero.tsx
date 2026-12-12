import React from "react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import Navigation from "@/components/Navigation";
import { HeroShowcase } from "@/components/HeroShowcase";

const appSignUpURL = "https://dashboard.veloraappy.com/sign-up";

const copy = {
  tr: {
    heading: (
      <>
        Salonunuzun tüm operasyonu.
        <br />
        <span className="text-violet-600">Velora ile kontrol sizde.</span>
      </>
    ),
    bullets: [
      "Çevrim içi randevu",
      "Otomatik hatırlatmalar",
      "Komisyon hesaplama",
      "7/24 yapay zekâ resepsiyonist",
    ],
    description:
      "Kuaför, berber ve güzellik salonları için randevu ve salon yönetim programı. Randevudan müşteri iletişimine, ekipten stok ve ciro takibine kadar tüm süreçlerinizi tek yerden yönetin. Operasyona daha az, müşterilerinize daha çok zaman ayırın.",
    primary: "Ücretsiz başlayın",
    secondary: "Fiyatları görün",
    screenshotAlt: "Velora randevu takvimi",
  },
  en: {
    heading: (
      <>
        Bookings, team, and admin.
        <br />
        <span className="text-violet-600">Handled.</span>
      </>
    ),
    bullets: [
      "Online booking page",
      "WhatsApp reminders",
      "Automatic commissions",
      "24/7 AI receptionist",
    ],
    description:
      "Velora takes on the admin behind your salon — bookings, reminders, stock and revenue all run themselves. Your day goes to your clients, not your paperwork.",
    primary: "Start for free",
    secondary: "See pricing",
    screenshotAlt: "Velora appointment calendar",
  },
} as const;

interface Hero {
  heading?: React.ReactNode;
  description?: string;
  button?: {
    text: string;
    url: string;
    className?: string;
  };
  className?: string;
  locale?: "tr" | "en";
}

const Hero = ({
  heading,
  description,
  button,
  className,
  locale = "tr",
}: Hero) => {
  const isEnglish = locale === "en";
  const t = isEnglish ? copy.en : copy.tr;
  const pricingHref = isEnglish ? "/en/pricing" : "/pricing";

  return (
    <div className="relative bg-white">
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navigation locale={locale} />
      </div>

      <section
        className={cn("relative pb-14 pt-8 sm:pb-16 sm:pt-12", className)}
      >
        <div className="container">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <h1
              className="velora-rise text-[2.4rem] font-bold leading-[1.05] text-slate-950 sm:text-[3.4rem] lg:text-[4rem]"
              style={{ animationDelay: "80ms" }}
            >
              {heading ?? t.heading}
            </h1>

            <p
              className="velora-rise max-w-2xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg"
              style={{ animationDelay: "220ms" }}
            >
              {description ?? t.description}
            </p>

            <ul
              className="velora-rise flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600"
              style={{ animationDelay: "340ms" }}
            >
              {t.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2">
                  <span
                    className="size-1.5 rounded-full bg-zinc-800"
                    aria-hidden="true"
                  />
                  {bullet}
                </li>
              ))}
            </ul>

            <div
              className="velora-rise mt-3 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
              style={{ animationDelay: "440ms" }}
            >
              <Button
                asChild
                className="h-12 w-full rounded-lg bg-violet-600 px-7 text-base font-semibold text-white transition hover:bg-violet-700 sm:w-auto"
              >
                <a href={button?.url ?? appSignUpURL}>
                  {button?.text ?? t.primary}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 w-full rounded-lg border-slate-300 bg-white px-7 text-base font-semibold text-slate-900 transition hover:bg-slate-50 sm:w-auto"
              >
                <a href={pricingHref}>{t.secondary}</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The product is the proof for a management tool, so the dashboard leads: full-bleed at
          rest, contracting into a bordered card as the page scrolls. */}
      <section className="relative overflow-hidden pb-16 sm:pb-20">
        <div className="velora-rise" style={{ animationDelay: "560ms" }}>
          <HeroShowcase
            src={isEnglish ? "/calendar-desktop-2026.png" : "/calendar-desktop-tr.png"}
            alt={t.screenshotAlt}
          />
        </div>
      </section>
    </div>
  );
};

export { Hero };
