import Image from "next/image";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

interface ProductLayoutProps {
  title?: string;
  description?: string;
  className?: string;
  locale?: "tr" | "en";
}

type Cell = {
  title: string;
  description: string;
  image: string;
  alt: string;
  /** Landscape screenshots can span two columns or a complete grid row. */
  span?: string;
  mobile?: boolean;
};

const copy = {
  tr: {
    title: "Salonunuzu tek platformdan yönetin.",
    description:
      "Randevudan ekip planlamasına, finansal takipten stok yönetimine kadar tüm operasyonunuz tek bir yerde.",
    cells: [
      {
        title: "Randevu takvimi",
        description:
          "Günlük ve haftalık takvimlerde ekip müsaitliğini görüntüleyin; randevuları sürükleyip bırakarak kolayca düzenleyin.",
        image: "/calendar.png",
        alt: "Velora takvim ekranı",
        span: "lg:col-span-2",
      },
      {
        title: "Mobil yönetim",
        description: "Salonda olmasanız da takviminize ve randevularınıza dilediğiniz yerden erişin.",
        image: "/calendar_mobile.png",
        alt: "Velora mobil takvim",
        mobile: true,
      },
      {
        title: "Finansal takip",
        description:
          "Gelir ve giderleri, hizmet ve ekip üyesi bazında ciroyu izleyin; komisyonları otomatik hesaplayın.",
        image: "/gross_income.png",
        alt: "Velora kasa ekranı",
        span: "lg:col-span-3",
      },
      {
        title: "Ürün ve stok yönetimi",
        description: "Ürün hareketlerini takip edin, kritik stok seviyelerinde otomatik uyarı alın.",
        image: "/products.png",
        alt: "Velora ürünler ekranı",
        span: "lg:col-span-2",
      },
      {
        title: "Mobil stok yönetimi",
        description: "Ürün ve stok bilgilerinizi mobil cihazınızdan görüntüleyin ve güncelleyin.",
        image: "/product_detail_mobile.png",
        alt: "Velora mobil ürün detayı ekranı",
        mobile: true,
      },
    ] satisfies Cell[],
  },
  en: {
    title: "One app for everything your salon needs.",
    description:
      "From bookings to the register, team to stock — every moving part in the same place.",
    cells: [
      {
        title: "Appointment calendar",
        description:
          "Day, week and team views. Spot the gaps and rearrange with a drag and drop.",
        image: "/calendar_english.png",
        alt: "Velora calendar screen",
        span: "lg:col-span-2",
      },
      {
        title: "Manage from mobile",
        description: "Your calendar stays in your pocket when you're away from the salon.",
        image: "/calendar_mobile_english.png",
        alt: "Velora mobile calendar",
        mobile: true,
      },
      {
        title: "Register and revenue",
        description:
          "Daily income and expenses, revenue by service and stylist, automatic commission.",
        image: "/sales_payments_english.png",
        alt: "Velora register screen",
        span: "lg:col-span-3",
      },
      {
        title: "Products and stock",
        description: "Track stock in and out, with alerts before you run low.",
        image: "/products_english.png",
        alt: "Velora products screen",
        span: "lg:col-span-2",
      },
      {
        title: "Mobile product management",
        description: "Manage product details and stock information from your phone.",
        image: "/product_detail_mobile_english.png",
        alt: "Velora mobile product details screen",
        mobile: true,
      },
    ] satisfies Cell[],
  },
};

const ProductLayout = ({ title, description, className, locale = "tr" }: ProductLayoutProps) => {
  const t = locale === "en" ? copy.en : copy.tr;

  return (
    <section className={cn("bg-slate-50 py-20 sm:py-24 lg:py-28", className)}>
      <div className="container max-w-6xl">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center sm:mb-16 lg:mb-12">
          <h2 className="text-pretty text-3xl font-bold text-slate-950 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
            {title ?? t.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">{description ?? t.description}</p>
        </Reveal>

        {/* Reveal is the grid item, so each cell's column span lives on it, not on the article. */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.cells.map((cell, index) => (
            <Reveal key={cell.title} delay={index * 70} className={cn("h-full", cell.span)}>
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300">
                <div className="p-6 sm:p-7">
                <h3 className="text-lg font-semibold text-slate-950">{cell.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cell.description}</p>
              </div>

              <div className="mt-auto px-6 sm:px-7">
                <div
                  className={cn(
                    "overflow-hidden rounded-t-lg border border-b-0 border-slate-200 bg-white",
                    cell.mobile && "mx-auto w-40 sm:w-44 lg:w-48",
                  )}
                >
                  <Image
                    src={cell.image}
                    alt={cell.alt}
                    width={1440}
                    height={900}
                    className="h-auto w-full"
                    sizes="(min-width: 1024px) 640px, (min-width: 640px) 45vw, 90vw"
                  />
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export { ProductLayout };
