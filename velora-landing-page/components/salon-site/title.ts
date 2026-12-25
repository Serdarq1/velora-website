// [Turkish, English, what a salon name may already say]
const KINDS: Record<string, [string, string, RegExp]> = {
  beauty_salon: ["Güzellik Salonu", "Beauty Salon", /güzellik|beauty/],
  nail_studio: ["Tırnak Stüdyosu", "Nail Studio", /tırnak|nail/],
  barber: ["Berber ve Kuaför", "Barber & Hair Salon", /berber|kuaför|barber|hair/],
  hair_salon: ["Kuaför", "Hair Salon", /kuaför|hair/],
  brow_lash: ["Kaş ve Kirpik Stüdyosu", "Brow & Lash Studio", /kaş|kirpik|brow|lash/],
};

/** Older salons have the Turkish label stored instead of the key. */
export const businessKind = (type: string | null) => (type === "Güzellik Salonu" ? "beauty_salon" : (type ?? ""));

type Salon = { name: string; business_type: string | null; district?: string | null; city?: string | null };

const named = (salon: Salon, kind: (typeof KINDS)[string] | undefined) =>
  Boolean(kind && (kind[2].test(salon.name.toLocaleLowerCase("tr")) || kind[2].test(salon.name.toLowerCase())));

const area = (salon: Salon) => [...new Set([salon.district, salon.city])].filter(Boolean).join(", ");

/** The grey text under a search result: who, where, what they do, as many services as fit. */
export function siteDescription(salon: Salon, language: string, services: { name: string }[], tagline?: string | null) {
  const turkish = language === "tr";
  const kind = KINDS[businessKind(salon.business_type)];
  const lead = tagline?.trim() || [salon.name, kind && !named(salon, kind) ? kind[turkish ? 0 : 1] : null, area(salon)].filter(Boolean).join(", ");
  const start = /[.!?]$/.test(lead) ? lead : `${lead}.`;
  const end = turkish ? "Online randevu alın." : "Book online.";
  let list = "";
  for (const name of new Set(services.map((service) => service.name.trim()))) {
    const longer = list ? `${list}, ${name}` : name;
    if (`${start} ${longer}. ${end}`.length > 158) break;
    list = longer;
  }
  return [start, list && `${list}.`, end].filter(Boolean).join(" ");
}

/** What a photo shows, for people and search engines that cannot see it. */
export function photoAlt(salon: Salon, language: string) {
  const kind = KINDS[businessKind(salon.business_type)];
  return [salon.name, kind && !named(salon, kind) ? kind[language === "tr" ? 0 : 1] : null, salon.district || salon.city].filter(Boolean).join(", ");
}

/** "Studio Nur · Kuaför, Bornova": what searchers type, without repeating what the name already says. */
export function siteTitle(salon: Salon, language: string) {
  const kind = KINDS[businessKind(salon.business_type)];
  const rest = [kind && !named(salon, kind) ? kind[language === "tr" ? 0 : 1] : null, salon.district || salon.city].filter(Boolean).join(", ");
  return rest ? `${salon.name} · ${rest}` : salon.name;
}
