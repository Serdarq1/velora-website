import { Check, Minus } from "lucide-react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

// true = included, false = not included, string = custom label
type Cell = boolean | string;
type Row = { feature: string; values: [Cell, Cell, Cell, Cell] };

const copy = {
  tr: {
    title: "Salon yönetiminde yeni standart",
    description:
      "Randevu, iletişim ve finans süreçlerini farklı araçlarda yürütmek yerine, tüm operasyonunuzu Velora ile tek merkezden yönetin.",
    columns: ["Velora", "Defter + WhatsApp", "Genel randevu uygulamaları", "Yabancı salon yazılımları"],
    rows: [
      { feature: "Randevu ve takvim yönetimi", values: [true, "Elle", true, true] },
      { feature: "Çevrim içi randevu sayfası", values: [true, false, true, true] },
      { feature: "WhatsApp randevu hatırlatmaları", values: [true, "Elle", false, "Ek ücret"] },
      { feature: "Randevu oluşturan yapay zekâ resepsiyonist", values: [true, false, false, false] },
      { feature: "Instagram DM ve yorum kutusu", values: [true, "Elle", false, false] },
      { feature: "Vardiya, prim ve maaş takibi", values: [true, false, false, true] },
      { feature: "Stok, tedarikçi ve ürün satışı", values: [true, false, false, true] },
      { feature: "Pazarlama kampanyaları ve otomasyonlar", values: [true, "Elle", false, true] },
      { feature: "Danışmanlık ve onam formları", values: [true, "Kâğıt üzerinde", false, true] },
      { feature: "Ciro, gider ve performans raporları", values: [true, false, "Temel", true] },
      { feature: "iOS ve Android uygulaması", values: [true, false, true, true] },
    ] satisfies Row[],
    yes: "Var",
    no: "Yok",
  },
  en: {
    title: "How Velora compares to how you work today",
    description:
      "Most salons keep bookings in one place, messages in another and the numbers in a notebook. Velora puts all of it on one screen.",
    columns: ["Velora", "Notebook + WhatsApp", "Generic booking apps", "Global salon software"],
    rows: [
      { feature: "Appointments and calendar", values: [true, "By hand", true, true] },
      { feature: "Online booking page", values: [true, false, true, true] },
      { feature: "WhatsApp appointment reminders", values: [true, "By hand", false, "Paid add-on"] },
      { feature: "AI receptionist that replies and books", values: [true, false, false, false] },
      { feature: "Instagram DM and comment inbox", values: [true, "By hand", false, false] },
      { feature: "Staff shifts, commissions and payroll", values: [true, false, false, true] },
      { feature: "Inventory, suppliers and product sales", values: [true, false, false, true] },
      { feature: "Marketing campaigns and automations", values: [true, "By hand", false, true] },
      { feature: "Consultation and consent forms", values: [true, "On paper", false, true] },
      { feature: "Revenue, expense and performance reports", values: [true, false, "Basic", true] },
      { feature: "iOS and Android app", values: [true, false, true, true] },
    ] satisfies Row[],
    yes: "Included",
    no: "Not included",
  },
};

const CompareAlternatives = ({
  className,
  locale = "tr",
}: {
  className?: string;
  locale?: "tr" | "en";
}) => {
  const t = locale === "en" ? copy.en : copy.tr;

  return (
    <section className={cn("bg-white py-20 sm:py-24 lg:py-28", className)}>
      <div className="container">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <h2 className="text-pretty text-3xl font-bold text-slate-950 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">{t.description}</p>
        </Reveal>

        {/* Wide table scrolls inside its own container so the page never scrolls sideways. */}
        <Reveal delay={90} className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[860px] border-collapse bg-white text-left">
            <thead>
              <tr className="bg-slate-50">
                <th scope="col" className="px-6 py-4 text-sm font-semibold text-slate-950">
                  {locale === "en" ? "Features" : "Özellikler"}
                </th>
                {t.columns.map((column, index) => (
                  <th
                    key={column}
                    scope="col"
                    className={cn(
                      "px-4 py-4 text-center text-sm font-semibold",
                      index === 0 ? "bg-violet-50 text-violet-700" : "text-slate-500"
                    )}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr key={row.feature} className="border-t border-slate-200 transition hover:bg-slate-50">
                  <th
                    scope="row"
                    className="px-6 py-4 text-left align-middle text-sm font-medium text-slate-950"
                  >
                    {row.feature}
                  </th>
                  {row.values.map((value, index) => (
                    <td
                      key={index}
                      className={cn(
                        "px-4 py-4 text-center align-middle",
                        index === 0 && "bg-violet-50/60"
                      )}
                    >
                      {value === true ? (
                        <>
                          <span className="sr-only">{t.yes}</span>
                          <Check
                            aria-hidden="true"
                            className={cn(
                              "mx-auto size-5",
                              index === 0 ? "text-violet-600" : "text-emerald-500"
                            )}
                          />
                        </>
                      ) : value === false ? (
                        <>
                          <span className="sr-only">{t.no}</span>
                          <Minus aria-hidden="true" className="mx-auto size-4 text-slate-300" />
                        </>
                      ) : (
                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {value}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
};

export { CompareAlternatives };
