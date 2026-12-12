import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Calculator,
  Instagram,
  MessageCircle,
  NotebookPen,
  Package,
  Users,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

const icons: LucideIcon[] = [
  NotebookPen,
  MessageCircle,
  Instagram,
  Package,
  Calculator,
  Users,
];

const copy = {
  tr: {
    title: "Dağınık iş akışlarını tek platformda birleştirin.",
    description:
      "Randevu, müşteri iletişimi, stok, finans ve ekip yönetimi için ayrı araçlara ihtiyaç duymayın. Velora tüm süreçlerinizi tek abonelikte bir araya getirir.",
    today: [
      "Randevu defteri",
      "WhatsApp'tan manuel onay",
      "Instagram DM kutusu",
      "Excel'de stok listesi",
      "Kasa ve gider defteri",
      "Manuel prim hesabı",
    ],
    velora: "Tek abonelik",
    price: "Ayda 1.250 ₺'den başlayan fiyatlarla",
  },
  en: {
    title: "Stop running the salon from six different places.",
    description:
      "Bookings in a diary, confirmations in WhatsApp, stock in a spreadsheet, commission in your head. Velora puts all of it on one subscription.",
    today: [
      "Paper appointment diary",
      "Confirming each booking by WhatsApp",
      "Instagram DM inbox",
      "Stock list in a spreadsheet",
      "Till and expense book",
      "Working out commission by hand",
    ],
    velora: "One subscription",
    price: "From $25/month",
  },
};

const OneSubscription = ({
  className,
  locale = "tr",
}: {
  className?: string;
  locale?: "tr" | "en";
}) => {
  const t = locale === "en" ? copy.en : copy.tr;

  return (
    <section className={cn("bg-slate-50 py-20 sm:py-24 lg:py-28", className)}>
      <div className="container">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <h2 className="text-pretty text-3xl font-bold text-slate-950 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">{t.description}</p>
        </Reveal>

        <Reveal
          delay={90}
          className="grid items-center gap-6 lg:grid-cols-[1.35fr_auto_1fr] lg:gap-8"
        >
          <ul className="flex flex-col gap-3">
            {t.today.map((item, index) => {
              const Icon = icons[index];
              return (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5"
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-slate-300" />
                  <span className="text-sm text-slate-500 line-through">{item}</span>
                </li>
              );
            })}
          </ul>

          <ArrowRight aria-hidden="true" className="mx-auto hidden size-8 text-slate-300 lg:block" />
          <ArrowDown aria-hidden="true" className="mx-auto size-7 text-slate-300 lg:hidden" />

          <div className="rounded-2xl bg-violet-600 p-8 text-center">
            <Image
              src="/Velora_white.png"
              alt="Velora"
              width={120}
              height={120}
              className="mx-auto h-24 w-auto"
            />
            <p className="mt-1 text-sm font-medium text-violet-100">{t.velora}</p>
            <p className="mt-1 text-3xl font-bold text-white sm:text-4xl">{t.price}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export { OneSubscription };
