// Keep prices in sync with PRICES in components/Pricing.tsx.
export const softwareSchema = (locale: "tr" | "en") => {
  const isEnglish = locale === "en";
  const currency = isEnglish ? "USD" : "TRY";
  const [starter, pro] = isEnglish ? ["25", "65"] : ["1250", "3000"];
  const url = isEnglish ? "https://www.veloraappy.com/en" : "https://www.veloraappy.com";
  const offer = (name: string, price: string) => ({
    "@type": "Offer",
    name,
    price,
    priceCurrency: currency,
    url: `${url}/pricing`,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: currency,
      unitText: isEnglish ? "month" : "ay",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
    },
  });

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: "Velora",
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    inLanguage: ["tr", "en"],
    publisher: { "@id": "https://www.veloraappy.com/#organization" },
    description: isEnglish
      ? "Booking and salon management software for hair salons, barbers, beauty salons, brow and lash studios, nail salons, and spas, with an AI receptionist that books from WhatsApp and Instagram."
      : "Kuaför, berber, güzellik salonu, kaş ve kirpik stüdyosu, tırnak salonu ve spa işletmeleri için randevu ve salon yönetim programı. Yapay zekâ resepsiyonisti WhatsApp ve Instagram üzerinden randevu oluşturur.",
    installUrl: [
      "https://apps.apple.com/tr/app/velora/id6762641928",
      "https://play.google.com/store/apps/details?id=com.veloraappy.dashboard.twa",
    ],
    offers: [offer("Starter", starter), offer("Pro", pro)],
  };
};
