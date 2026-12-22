import type { SalonSite } from "@/lib/salon-site";
import { fieldIsDark } from "./palette";

/** The salon's logo where it uploaded one, its name in type otherwise. */
export default function SalonName({ data, on, children }: {
  data: Pick<SalonSite, "site" | "salon">;
  /** What the logo stands on: the salon's colour, the light page or the dark ink. */
  on: "field" | "page" | "ink";
  children?: React.ReactNode;
}) {
  const { logo_url, logo_tone } = data.site;
  if (!logo_url) return children ?? data.salon.name;
  const ground = on === "ink" || (on === "field" && fieldIsDark(data.site)) ? "dark" : "light";
  // A logo with parts that would vanish here is shown with light and dark swapped, its colours kept. Never a box behind it.
  return <img className="logo" src={logo_url} alt={data.salon.name} data-tint={logo_tone === ground ? (ground === "dark" ? "white" : "black") : undefined} />;
}
