import type { CSSProperties } from "react";

import type { SalonSite } from "@/lib/salon-site";
import { fontClass } from "./fonts";
import { customPalette } from "./palette";

/** Colour, typeface and language of a salon's pages, for the element that holds everything. */
export const look = (site: SalonSite["site"]) => ({
  lang: site.language,
  className: `site ${fontClass(site)}`,
  "data-color": site.color,
  "data-font": site.font === "design" ? undefined : site.font,
  style: site.custom_color ? (customPalette(site.custom_color).vars as CSSProperties) : undefined,
});
