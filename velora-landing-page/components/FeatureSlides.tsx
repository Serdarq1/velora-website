"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

type Slide = {
  title: string;
  description: string;
  image: string;
  imageEn: string;
  alt: string;
  /** Each panel carries its own tint so the slides read as distinct screens. */
  tone: string;
};

const slides: Record<"tr" | "en", { title: string; items: Slide[] }> = {
  tr: {
    title: "Velora'yı yakından inceleyin",
    items: [
      {
        title: "Her talebe zamanında yanıt",
        description:
          "Yapay zekâ resepsiyonist, WhatsApp ve Instagram üzerinden gelen talepleri 7/24 yanıtlar; uygun saati belirler ve randevuyu takvime işler.",
        image: "/dashboard.png",
        imageEn: "/dashboard_english.png",
        alt: "Velora paneli",
        tone: "bg-violet-100",
      },
      {
        title: "Tüm ekip için ortak takvim",
        description:
          "Ekibinizin tüm randevularını tek ekranda görüntüleyin. Müsaitliği kontrol edin, çakışma olmadan saniyeler içinde yeni randevu oluşturun.",
        image: "/calendar.png",
        imageEn: "/calendar_english.png",
        alt: "Velora takvim ekranı",
        tone: "bg-sky-100",
      },
      {
        title: "Güncel ve şeffaf finansal görünüm",
        description:
          "Gelirinizi şube, hizmet ve ekip üyesi bazında anlık izleyin; komisyonları otomatik hesaplayın.",
        image: "/gross_income.png",
        imageEn: "/sales_payments_english.png",
        alt: "Velora kasa ekranı",
        tone: "bg-amber-100",
      },
      {
        title: "Kesintisiz stok kontrolü",
        description:
          "Ürün hareketlerini düzenli olarak takip edin, kritik seviyeye ulaşan stoklar için anında bildirim alın.",
        image: "/products.png",
        imageEn: "/products_english.png",
        alt: "Velora ürünler ekranı",
        tone: "bg-emerald-100",
      },
    ],
  },
  en: {
    title: "A closer look at the screens",
    items: [
      {
        title: "Every message answered",
        description:
          "The AI receptionist handles booking requests from WhatsApp and Instagram around the clock, finds a free slot and writes it into the calendar.",
        image: "/dashboard.png",
        imageEn: "/dashboard_english.png",
        alt: "Velora dashboard",
        tone: "bg-violet-100",
      },
      {
        title: "One calendar for the whole team",
        description:
          "Every team member's appointments on a single screen. Add a new one in seconds without double booking.",
        image: "/calendar.png",
        imageEn: "/calendar_english.png",
        alt: "Velora calendar screen",
        tone: "bg-sky-100",
      },
      {
        title: "Revenue you can see daily",
        description:
          "Track income by location, service and team member, and let commissions calculate themselves.",
        image: "/gross_income.png",
        imageEn: "/sales_payments_english.png",
        alt: "Velora register screen",
        tone: "bg-amber-100",
      },
      {
        title: "Know before stock runs out",
        description:
          "Track products in and out, and get warned before anything drops below its critical level.",
        image: "/products.png",
        imageEn: "/products_english.png",
        alt: "Velora products screen",
        tone: "bg-emerald-100",
      },
    ],
  },
};

const FeatureSlides = ({
  className,
  locale = "tr",
}: {
  className?: string;
  locale?: "tr" | "en";
}) => {
  const isEnglish = locale === "en";
  const { title, items } = isEnglish ? slides.en : slides.tr;
  const [active, setActive] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const dragStartTime = useRef(0);

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartX.current = event.clientX;
    dragStartTime.current = performance.now();
    setDragOffset(0);
    setDragging(true);
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;

    let distance = event.clientX - dragStartX.current;
    const pullingPastStart = active === 0 && distance > 0;
    const pullingPastEnd = active === items.length - 1 && distance < 0;

    // A little resistance at either end keeps the track feeling physical.
    if (pullingPastStart || pullingPastEnd) distance *= 0.28;
    setDragOffset(distance);
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;

    const distance = event.clientX - dragStartX.current;
    const elapsed = Math.max(performance.now() - dragStartTime.current, 16);
    const velocity = Math.abs(distance) / elapsed;
    const width = viewport.current?.clientWidth ?? 1;
    const passedThreshold = Math.abs(distance) > Math.min(width * 0.16, 110);
    const wasFlicked = Math.abs(distance) > 24 && velocity > 0.45;

    if (passedThreshold || wasFlicked) {
      setActive((current) =>
        distance < 0
          ? Math.min(current + 1, items.length - 1)
          : Math.max(current - 1, 0),
      );
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
    setDragOffset(0);
  };

  const cancelDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
    setDragOffset(0);
  };

  return (
    <section className={cn("overflow-hidden bg-white py-16 sm:py-20", className)}>
      <div className="container">
        <Reveal className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2 className="text-pretty text-3xl font-bold text-slate-950 sm:text-4xl">{title}</h2>
        </Reveal>

        <div
          ref={viewport}
          role="region"
          aria-roledescription="carousel"
          aria-label={title}
          tabIndex={0}
          className={cn(
            "relative touch-pan-y overflow-hidden rounded-2xl select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500",
            dragging ? "cursor-grabbing" : "cursor-grab",
          )}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={finishDrag}
          onPointerCancel={cancelDrag}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              setActive((current) => Math.max(current - 1, 0));
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              setActive((current) => Math.min(current + 1, items.length - 1));
            }
          }}
        >
          <div
            className={cn(
              "flex will-change-transform",
              !dragging &&
                "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            )}
            style={{
              transform: `translate3d(calc(-${active * 100}% + ${dragOffset}px), 0, 0)`,
            }}
          >
            {items.map((slide, index) => (
              <div key={slide.title} className="w-full shrink-0 px-0.5" aria-hidden={index !== active}>
                {/* Text above the screenshot, panel at full container width — that gives the image
                    the whole width to work with, so it is as large as it can get while staying
                    uncropped, with no dead margins beside the panel. */}
                <div
                  className={cn(
                    "flex h-full flex-col gap-6 rounded-2xl p-6 sm:p-8",
                    slide.tone,
                  )}
                >
                  <div className="max-w-2xl">
                    <h3 className="text-lg font-bold text-slate-950 sm:text-xl lg:text-[1.4rem]">
                      {slide.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {slide.description}
                    </p>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <Image
                      src={isEnglish ? slide.imageEn : slide.image}
                      alt={slide.alt}
                      width={2880}
                      height={1422}
                      className="h-auto w-full"
                      sizes="(min-width: 1280px) 1040px, 100vw"
                      priority={index === 0}
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {items.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setActive(index)}
              aria-label={slide.title}
              aria-current={index === active}
              className={cn(
                "h-1.5 rounded-full transition-all",
                index === active ? "w-8 bg-slate-900" : "w-4 bg-slate-300 hover:bg-slate-400",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { FeatureSlides };
