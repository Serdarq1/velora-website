import {
  Anybody, Besley, Bodoni_Moda, Cormorant_Garamond, Familjen_Grotesk, Gabarito, Hanken_Grotesk, Mulish, Nunito, Outfit, Playfair_Display, Source_Sans_3,
} from "next/font/google";

import type { SiteFont, SiteTemplate } from "@/lib/salon-site";

const familjen = Familjen_Grotesk({ subsets: ["latin", "latin-ext"], preload: false });
const anybody = Anybody({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--display", preload: false });
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], preload: false });
const bodoni = Bodoni_Moda({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], variable: "--display", preload: false });
const gabarito = Gabarito({ subsets: ["latin", "latin-ext"], preload: false });
const besley = Besley({ subsets: ["latin", "latin-ext"], preload: false });
const playfair = Playfair_Display({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], variable: "--display", preload: false });
const source = Source_Sans_3({ subsets: ["latin", "latin-ext"], preload: false });
const cormorant = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], variable: "--display", preload: false });
const mulish = Mulish({ subsets: ["latin", "latin-ext"], preload: false });
const outfit = Outfit({ subsets: ["latin", "latin-ext"], variable: "--display", preload: false });
const nunito = Nunito({ subsets: ["latin", "latin-ext"], variable: "--display", preload: false });

/** One voice per template, shared by its page and its booking. */
const DESIGN: Record<SiteTemplate, string> = {
  vitrin: familjen.className,
  afis: `${anybody.variable} ${hanken.className}`,
  dergi: bodoni.variable,
  duvar: gabarito.className,
  menu: besley.className,
};

/** The owner's own choice: --display sets the headings, the class itself the text. */
const PAIRS: Record<Exclude<SiteFont, "design">, string> = {
  klasik: `${playfair.variable} ${source.className}`,
  zarif: `${cormorant.variable} ${mulish.className}`,
  sade: `${outfit.variable} ${outfit.className}`,
  yumusak: `${nunito.variable} ${nunito.className}`,
};

export const fontClass = (site: { template: SiteTemplate; font: SiteFont }) =>
  site.font === "design" ? (DESIGN[site.template] ?? DESIGN.vitrin) : (PAIRS[site.font] ?? DESIGN.vitrin);

/** The poster fits the salon's name by this typeface's width axis, so the big name keeps it whatever the owner picks. */
export const POSTER_FONT = anybody.variable;
