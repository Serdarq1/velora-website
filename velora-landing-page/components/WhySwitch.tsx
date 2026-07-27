import {
  ArrowRight,
  Calculator,
  CalendarX,
  Files,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

type Issue = {
  title: string;
  description: string;
};

const issueMeta: {
  icon: LucideIcon;
  iconClass: string;
  iconShell: string;
}[] = [
  {
    icon: MessageCircle,
    iconClass: "text-violet-700",
    iconShell: "bg-violet-100",
  },
  {
    icon: Files,
    iconClass: "text-sky-700",
    iconShell: "bg-sky-100",
  },
  {
    icon: CalendarX,
    iconClass: "text-amber-700",
    iconShell: "bg-amber-100",
  },
  {
    icon: Calculator,
    iconClass: "text-emerald-700",
    iconShell: "bg-emerald-100",
  },
];

const copy = {
  tr: {
    eyebrow: "Salonların her gün yaşadığı sorunlar",
    title: "Bunlar size tanıdık geliyorsa, sorun sizde değil sisteminizde.",
    description:
      "Bunlar küçük idari aksaklıklar değil. Her biri zaman, müşteri veya gelir kaybettiren yapısal sorunlar.",
    issues: [
      {
        title: "Mesaj geliyor ama cevap verecek kimse yok",
        description:
          "Gece ve yoğun saatlerde gelen randevu talepleri bekliyor. Siz mesajı gördüğünüzde müşteri çoğu zaman başka bir salondan randevu almış oluyor.",
      },
      {
        title: "Aynı randevunun bilgisi üç farklı yerde",
        description:
          "Saat defterde, müşteri notu DM'de, ödeme başka bir listede kalıyor. Bilgiler uyuşmadığında zaman aramakla geçiyor ve çakışmalar başlıyor.",
      },
      {
        title: "Gelmeyen müşteri, koltuk boş kaldığında fark ediliyor",
        description:
          "İptal haberi çok geç geldiğinde o saati yeniden doldurmak mümkün olmuyor. Her boş koltuk, geri alınamayan doğrudan gelir kaybına dönüşüyor.",
      },
      {
        title: "Ay sonu rakamları hafızaya ve hesap makinesine bağlı",
        description:
          "Personel primi, kasa ve giderler farklı kayıtlardan yeniden çıkarılıyor. Saatler süren hesap sonunda bile gerçek kazancınızdan emin olmak zorlaşıyor.",
      },
    ] satisfies Issue[],
    footer: "Kurulumu biz yapıyoruz, mevcut randevularınızı taşıyoruz.",
    cta: "Ücretsiz başlayın",
    ctaUrl: "https://dashboard.veloraappy.com/sign-up",
  },
  en: {
    title: "If any of this sounds familiar, the problem isn't you — it's your setup.",
    description:
      "These are not small admin annoyances. Each one quietly costs the salon time, clients or revenue.",
    issues: [
      {
        title: "Messages arrive when nobody can answer",
        description:
          "Booking requests sit unread overnight and during busy hours. By the time you see them, the client has often already booked with another salon.",
      },
      {
        title: "The same appointment lives in three different places",
        description:
          "The time is in a diary, the client note is in a DM and the payment is somewhere else. When those records disagree, time disappears and double bookings begin.",
      },
      {
        title: "A no-show is discovered when the chair is already empty",
        description:
          "When a cancellation arrives too late, there is no time to refill the appointment. Every empty chair becomes revenue the salon cannot recover.",
      },
      {
        title: "Month-end numbers depend on memory and a calculator",
        description:
          "Commission, cash and expenses have to be reconstructed from separate records. It takes hours, and the final profit is still difficult to trust.",
      },
    ] satisfies Issue[],
    cta: "Start for free",
    ctaUrl: "https://dashboard.veloraappy.com/sign-up",
  },
};

const WhySwitch = ({
  className,
  locale = "tr",
}: {
  className?: string;
  locale?: "tr" | "en";
}) => {
  const t = locale === "en" ? copy.en : copy.tr;

  return (
    <section className={cn("bg-white py-20 text-slate-950 sm:py-24 lg:py-28", className)}>
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 xl:gap-28">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="mt-4 max-w-xl text-pretty text-3xl font-bold sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              {t.title}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.description}
            </p>
          </Reveal>

          <div>
            <ol className="border-t border-slate-300/80">
              {t.issues.map((issue, index) => {
                const { icon: Icon, iconClass, iconShell } = issueMeta[index];

                return (
                  <li key={issue.title} className="border-b border-slate-300/80">
                    <Reveal delay={index * 80}>
                      <div className="group grid grid-cols-[2.25rem_1fr] gap-x-3 py-8 sm:grid-cols-[3rem_3.25rem_1fr] sm:items-start sm:gap-x-4 sm:py-10">
                        <span className="pt-2 text-xs font-medium tabular-nums text-slate-400">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={cn(
                            "flex size-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 max-sm:col-start-2 max-sm:row-start-1",
                            iconShell,
                          )}
                        >
                          <Icon className={cn("size-5", iconClass)} strokeWidth={1.8} />
                        </span>

                        <div className="col-start-2 mt-5 sm:col-start-3 sm:mt-0">
                          <h3 className="text-xl font-semibold leading-snug text-slate-950 sm:text-2xl">
                            {issue.title}
                          </h3>
                          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                            {issue.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>

            <Reveal className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={t.ctaUrl}
                className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-lg bg-slate-950 px-7 text-base font-semibold text-white transition hover:bg-slate-800"
              >
                {t.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export { WhySwitch };
