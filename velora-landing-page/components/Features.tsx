"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, Megaphone } from "lucide-react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

import { Button } from "@/components/ui/button";

/* ── Card illustrations ───────────────────────────────────────────────────────
   Built from markup rather than image assets, so they stay crisp, weigh nothing
   and keep to the violet + slate palette. */

const ChatVisual = ({ incoming, reply }: { incoming: string; reply: string }) => (
  <div className="feature-chat min-h-[8.75rem] space-y-2.5" aria-label={`${incoming} ${reply}`}>
    <div className="feature-message feature-message-in max-w-[85%] rounded-2xl rounded-bl-md bg-slate-100 px-3.5 py-2.5 text-xs leading-snug text-slate-600">
      {incoming}
    </div>
    <div className="feature-typing flex w-fit items-center gap-1 rounded-2xl rounded-br-md bg-violet-600 px-3.5 py-3 shadow-lg shadow-violet-600/15" aria-hidden="true">
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          className="size-1.5 rounded-full bg-violet-200"
          style={{ "--dot-delay": `${dot * 150}ms` } as CSSProperties}
        />
      ))}
    </div>
    <div className="feature-message feature-message-out ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-violet-600 px-3.5 py-2.5 text-xs leading-snug text-white shadow-lg shadow-violet-600/15">
      {reply}
      <span className="mt-1 flex items-center justify-end gap-1 text-[9px] text-violet-100">
        <Check className="size-2.5" strokeWidth={2.5} />
        <Check className="-ml-1.5 size-2.5" strokeWidth={2.5} />
      </span>
    </div>
  </div>
);

const CalendarVisual = ({
  days,
  month,
  bookedLabel,
}: {
  days: string[];
  month: string;
  bookedLabel: string;
}) => {
  const booked = new Set([3, 5, 9, 12, 16, 17, 23, 25]);
  const bookingOrder = [12, 5, 17, 3, 23, 9, 25, 16];
  return (
    <div className="mx-auto w-full max-w-[236px]">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase text-slate-500">
          {month}
        </span>
        <span className="feature-calendar-status flex items-center gap-1 rounded-full bg-violet-50 px-2 py-1 text-[9px] font-semibold text-violet-700">
          <Check className="size-2.5" strokeWidth={2.5} />
          {bookedLabel}
        </span>
      </div>
      <div className="mb-2 grid grid-cols-7 gap-1.5">
        {days.map((day, index) => (
          <span key={`${day}-${index}`} className="text-center text-[9px] font-medium uppercase text-slate-400">
            {day}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 28 }, (_, index) => (
          <span
            key={index}
            aria-label={booked.has(index) ? `Day ${index + 1}, booked` : `Day ${index + 1}, available`}
            style={
              booked.has(index)
                ? ({
                    "--slot-delay": `${bookingOrder.indexOf(index) * 230 + 250}ms`,
                  } as CSSProperties)
                : undefined
            }
            className={cn(
              "feature-calendar-slot flex aspect-square items-center justify-center rounded-[5px] text-[8px] font-medium",
              booked.has(index)
                ? "feature-calendar-booked bg-violet-600 text-white shadow-sm shadow-violet-600/20"
                : "bg-slate-100 text-slate-400",
            )}
          >
            {index + 1}
          </span>
        ))}
      </div>
    </div>
  );
};

const MarketingVisual = ({
  label,
  message,
  stats,
}: {
  label: string;
  message: string;
  stats: { value: string; label: string }[];
}) => (
  <div className="space-y-3">
    <div className="feature-campaign p-3.5">
      <div className="flex items-center gap-2">
        <span className="feature-megaphone flex size-6 items-center justify-center rounded-full bg-white shadow-sm">
          <Megaphone className="size-3.5 text-violet-600" />
        </span>
        <span className="text-[10px] font-semibold uppercase text-violet-700">
          {label}
        </span>
      </div>
      <p className="mt-2 text-xs leading-snug text-slate-700">{message}</p>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-violet-200/70" aria-hidden="true">
        <div className="feature-campaign-progress h-full rounded-full bg-violet-600" />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="feature-campaign-stat rounded-xl bg-slate-50 px-3 py-2.5"
          style={{ "--stat-delay": `${index * 240 + 900}ms` } as CSSProperties}
        >
          <p className="text-sm font-bold text-slate-950">{stat.value}</p>
          <p className="mt-0.5 text-[10px] leading-tight text-slate-500">{stat.label}</p>
        </div>
      ))}
    </div>
  </div>
);

const StaffVisual = ({ rows }: { rows: { initials: string; name: string; share: string }[] }) => (
  <div className="space-y-2.5">
    {rows.map((row, index) => (
      <div
        key={row.name}
        className="feature-staff-row flex items-center gap-3 rounded-xl bg-slate-50/80 p-2"
        style={{ "--row-delay": `${index * 320 + 150}ms` } as CSSProperties}
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[10px] font-semibold text-violet-700">
          {row.initials}
        </span>
        <span className="min-w-0 flex-1 text-xs text-slate-600">
          {row.name}
          <span className="mt-1 block h-1 overflow-hidden rounded-full bg-slate-200">
            <span
              className="feature-staff-progress block h-full rounded-full bg-violet-500"
              style={{ "--staff-width": `${70 - index * 12}%` } as CSSProperties}
            />
          </span>
        </span>
        <span className="ml-auto rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-600">
          {row.share}
        </span>
      </div>
    ))}
  </div>
);

const useCountUp = (end: number, duration = 3200) => {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setValue(end);
        return;
      }

      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(end * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [duration, end]);

  return { ref, value };
};

const GaugeVisual = ({
  amount,
  label,
  locale,
}: {
  amount: number;
  label: string;
  locale: "tr" | "en";
}) => {
  const radius = 76;
  const centre = 92;
  const arc = `M ${centre - radius} ${centre} A ${radius} ${radius} 0 0 1 ${centre + radius} ${centre}`;
  const length = Math.PI * radius;
  const { ref, value } = useCountUp(amount);
  const formattedValue = new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-GB").format(value);

  return (
    <div ref={ref} className="relative mx-auto w-[184px]">
      <svg viewBox="0 0 184 104" className="w-full" aria-hidden="true">
        {/* Fine ticks inside the track, as in the reference. */}
        {Array.from({ length: 25 }, (_, index) => {
          const angle = Math.PI - (index / 24) * Math.PI;
          const inner = radius - 17;
          const outer = radius - 11;
          return (
            <line
              key={index}
              x1={centre + Math.cos(angle) * inner}
              y1={centre - Math.sin(angle) * inner}
              x2={centre + Math.cos(angle) * outer}
              y2={centre - Math.sin(angle) * outer}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          );
        })}
        <path d={arc} fill="none" stroke="#eef2f6" strokeWidth="11" strokeLinecap="round" />
        <path
          d={arc}
          className="feature-gauge-path"
          fill="none"
          stroke="#7c3aed"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={length}
          style={
            {
              "--gauge-start": length,
              "--gauge-end": length * 0.32,
            } as CSSProperties
          }
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="feature-revenue-value tabular-nums text-2xl font-bold text-slate-950">
          ₺{formattedValue}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500">{label}</p>
      </div>
    </div>
  );
};

const CoachVisual = ({ insights }: { insights: string[] }) => (
  <div className="space-y-3">
    <svg viewBox="0 0 220 58" className="w-full" aria-hidden="true">
      <polygon
        className="feature-chart-area"
        points="6,46 36,39 66,42 96,27 126,31 156,19 186,23 214,9 214,54 6,54"
        fill="#7c3aed"
        opacity="0.09"
      />
      <polyline
        className="feature-chart-line"
        points="6,46 36,39 66,42 96,27 126,31 156,19 186,23 214,9"
        fill="none"
        stroke="#7c3aed"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="feature-chart-point" cx="214" cy="9" r="3.5" fill="#7c3aed" />
    </svg>
    {insights.map((insight, index) => (
      <div
        key={insight}
        className="feature-insight flex items-start gap-2.5"
        style={{ "--insight-delay": `${index * 300 + 1550}ms` } as CSSProperties}
      >
        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-violet-600" aria-hidden="true" />
        <p className="text-xs leading-snug text-slate-600">{insight}</p>
      </div>
    ))}
  </div>
);

interface Feature {
  title: string;
  description: string;
  visual: React.ReactNode;
}

interface FeaturesProps {
  className?: string;
  locale?: "tr" | "en";
}

const copy = {
  tr: {
    eyebrow: "Salon yönetiminin tüm temel süreçleri",
    title: "Zaman alan işleri otomatikleştirin, salonunuza odaklanın.",
    description:
      "Velora günlük operasyonunuzu tek merkezde toplar; ekibiniz daha düzenli çalışır, siz işletmenizi verilerle yönetirsiniz.",
    buttonText: "Tüm özellikleri inceleyin",
    buttonUrl: "/pricing",
    features: [
      {
        title: "Yapay zekâ resepsiyonist",
        description:
          "Mesai dışında gelen talepler beklemez. Yapay zekâ resepsiyonistiniz WhatsApp ve Instagram mesajlarını 7/24 yanıtlar, uygun saati bulur ve randevuyu takvime işler.",
        visual: (
          <ChatVisual incoming="Yarın 14:00 müsait mi?" reply="14:00 uygun, randevunuzu oluşturdum." />
        ),
      },
      {
        title: "Randevu ve takvim",
        description:
          "Defter, Excel ve mesajlar arasında dağılan randevuları tek takvimde toplayın. Müsaitliği anında görün, çakışmaları önleyin.",
        visual: (
          <CalendarVisual
            days={["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pz"]}
            month="Temmuz"
            bookedLabel="8 randevu"
          />
        ),
      },
      {
        title: "Pazarlama ve kampanyalar",
        description:
          "Doluluk oranınızı artırmak için WhatsApp, SMS ve e-posta kampanyaları oluşturun. Hatırlatma, doğum günü ve müşteri geri kazanım mesajlarını otomatik gönderin.",
        visual: (
          <MarketingVisual
            label="Kampanya"
            message="Bu hafta kaş silmede %20 indirim. Randevu için yazmanız yeterli."
            stats={[
              { value: "142", label: "kişiye gönderildi" },
              { value: "18", label: "yeni randevu" },
            ]}
          />
        ),
      },
      {
        title: "Ekip ve komisyon yönetimi",
        description:
          "Ekip performansını, primleri ve komisyonları tek yerden takip edin. Her işlem ilgili ekip üyesine kaydedilsin, hesaplamalar otomatik tamamlansın.",
        visual: (
          <StaffVisual
            rows={[
              { initials: "ZK", name: "Zeynep K.", share: "%40" },
              { initials: "AY", name: "Ayşe Y.", share: "%35" },
              { initials: "MD", name: "Merve D.", share: "%25" },
            ]}
          />
        ),
      },
      {
        title: "Gelir ve gider yönetimi",
        description:
          "Finansal durumunuzu ay sonunu beklemeden görün. Gelir, gider ve cironuzu güncel verilerle izleyin.",
        visual: <GaugeVisual amount={4850} label="Bugünkü ciro" locale="tr" />,
      },
      {
        title: "Velora yapay zekâ iş koçu",
        description:
          "Karmaşık raporlarla uğraşmadan işletmenizin performansını anlayın. Müşterileriniz, doluluk oranınız ve geliriniz hakkında sorular sorun; veriye dayalı yanıtlar alın.",
        visual: (
          <CoachVisual
            insights={[
              "Salı günleri doluluk %68. Bu gün için kampanya önerilir.",
              "Kaş silme bu ay ciroyu en çok artıran hizmet.",
            ]}
          />
        ),
      },
    ] satisfies Feature[],
  },
  en: {
    eyebrow: "Everything you need to run your business",
    title: "The six jobs that eat your day, handled for you.",
    description:
      "Velora isn't a feature list. It takes the work off your hands, one task at a time.",
    buttonText: "Explore every feature",
    buttonUrl: "/en/#pricing",
    features: [
      {
        title: "AI receptionist",
        description:
          "Messages sent after hours no longer wait until morning. It answers WhatsApp and Instagram 24/7, finds a slot and books it.",
        visual: (
          <ChatVisual incoming="Any space tomorrow at 2pm?" reply="2pm works — you're booked in." />
        ),
      },
      {
        title: "Appointments and calendar",
        description:
          "Bookings scattered across a diary, a spreadsheet and your DMs come together in one calendar, with no double booking.",
        visual: (
          <CalendarVisual
            days={["M", "T", "W", "T", "F", "S", "S"]}
            month="July"
            bookedLabel="8 booked"
          />
        ),
      },
      {
        title: "Marketing and campaigns",
        description:
          "Quiet days don't have to stay quiet. Send WhatsApp, SMS and email campaigns, and let reminders, birthday and win-back messages go out on their own.",
        visual: (
          <MarketingVisual
            label="Campaign"
            message="20% off brow shaping this week. Just message us to book."
            stats={[
              { value: "142", label: "recipients" },
              { value: "18", label: "new bookings" },
            ]}
          />
        ),
      },
      {
        title: "Team and commissions",
        description:
          "No more working out month-end commission on a calculator. Every service is credited to whoever performed it.",
        visual: (
          <StaffVisual
            rows={[
              { initials: "EW", name: "Emma W.", share: "40%" },
              { initials: "OB", name: "Olivia B.", share: "35%" },
              { initials: "SC", name: "Sophie C.", share: "25%" },
            ]}
          />
        ),
      },
      {
        title: "Revenue and register",
        description:
          "Don't find out how the month went once it's over. Track income and expenses day by day.",
        visual: <GaugeVisual amount={4850} label="Revenue today" locale="en" />,
      },
      {
        title: "Velora AI coach",
        description:
          "Stop digging through reports. Ask about your salon's performance, your clients and your empty slots, and get an answer with the reasoning.",
        visual: (
          <CoachVisual
            insights={[
              "Tuesdays run 32% empty — worth a campaign.",
              "Brow shaping is this month's biggest revenue driver.",
            ]}
          />
        ),
      },
    ] satisfies Feature[],
  },
};

const Features = ({ className, locale = "tr" }: FeaturesProps) => {
  const t = locale === "en" ? copy.en : copy.tr;

  return (
    <section className={cn("bg-slate-50 py-20 sm:py-24 lg:py-28", className)}>
      <div className="container">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="text-sm font-medium text-violet-600">{t.eyebrow}</p>
          <h2 className="mt-4 text-pretty text-3xl font-bold text-slate-950 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">{t.description}</p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 70} className="h-full">
              <article className="group flex h-full min-h-[23rem] flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-7 transition duration-500 ease-out hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_24px_60px_-32px_rgba(76,29,149,0.35)] sm:p-8">
                <h3 className="text-xl font-semibold text-slate-950 sm:text-[1.35rem]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                  {feature.description}
                </p>

                <div className="relative mt-8 flex flex-1 items-end justify-center">
                  {/* Soft bloom behind the illustration, echoing the reference's glow. */}
                  <div
                    className="pointer-events-none absolute inset-x-4 bottom-0 h-32 rounded-full bg-violet-200/35 blur-3xl"
                    aria-hidden="true"
                  />
                  <div className="relative w-full pb-1">{feature.visual}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <Button
            size="lg"
            asChild
            className="h-12 rounded-lg bg-slate-950 px-7 text-base font-semibold text-white hover:bg-slate-800"
          >
            <a href={t.buttonUrl}>{t.buttonText}</a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export { Features };
