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

/** "Studio Nur · Kuaför, Bornova": what searchers type, without repeating what the name already says. */
export function siteTitle(salon: Salon, language: string) {
  const kind = KINDS[businessKind(salon.business_type)];
  const said = kind && (kind[2].test(salon.name.toLocaleLowerCase("tr")) || kind[2].test(salon.name.toLowerCase()));
  const rest = [kind && !said ? kind[language === "tr" ? 0 : 1] : null, salon.district || salon.city].filter(Boolean).join(", ");
  return rest ? `${salon.name} · ${rest}` : salon.name;
}
