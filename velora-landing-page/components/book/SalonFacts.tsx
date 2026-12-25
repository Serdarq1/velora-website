import { money } from "@/components/salon-site/money";
import { siteDescription } from "@/components/salon-site/title";
import { groupServices, offerCatalog, schemaType } from "@/components/salon-site/view";
import type { SalonListing } from "@/lib/salon-site";

const COPY = {
  tr: { services: "Hizmetler ve fiyatlar", noPrices: "Hizmetler", other: "Diğer hizmetler", minutes: "dk" },
  en: { services: "Services and prices", noPrices: "Services", other: "Other services", minutes: "min" },
};

/** The salon in plain text under the booking steps, which only appear once the browser has loaded them. */
export default function SalonFacts({ slug, salon }: { slug: string; salon: SalonListing }) {
  const t = COPY[salon.language];
  const heading = salon.services.some((service) => service.price) ? t.services : t.noPrices;
  const url = `https://www.veloraappy.com/book/${slug}`;
  const data = {
    "@context": "https://schema.org",
    "@type": schemaType(salon.business_type),
    "@id": `${url}#salon`,
    name: salon.name,
    url,
    logo: salon.logo_url || undefined,
    image: salon.logo_url || undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: salon.district || salon.city || undefined,
      addressRegion: salon.city || undefined,
      addressCountry: salon.country || undefined,
    },
    hasOfferCatalog: offerCatalog(salon.services, heading),
    potentialAction: { "@type": "ReserveAction", target: url },
  };
  return (
    <section lang={salon.language} aria-labelledby="salon-facts" className="border-t border-zinc-200 bg-white px-6 py-12 md:px-12 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-5xl">
        <h2 id="salon-facts" className="text-2xl font-semibold tracking-tight text-zinc-950">{salon.name}</h2>
        <p className="mt-2 text-zinc-600">{siteDescription(salon, salon.language, [])}</p>
        <h3 className="mt-10 text-lg font-semibold text-zinc-950">{heading}</h3>
        <div className="mt-6 gap-x-12 md:columns-2">
          {groupServices(salon.services, t.other).map((group) => (
            <div key={group.name} className="mb-8 break-inside-avoid">
              <h4 className="font-semibold text-zinc-950">{group.name}</h4>
              <ul className="mt-2 divide-y divide-zinc-100">
                {group.items.map((service) => (
                  <li key={service.id} className="flex items-baseline justify-between gap-6 py-2 text-sm text-zinc-700">
                    <span>
                      {service.name}
                      {service.duration_min ? <span className="text-zinc-500">{` · ${service.duration_min} ${t.minutes}`}</span> : null}
                    </span>
                    {service.price ? <span className="shrink-0 font-medium text-zinc-950">{money(service.price, service.currency, salon.language)}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
