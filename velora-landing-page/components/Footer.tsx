import { cn } from "@/lib/utils";
import Image from "next/image";
import { verticals } from "@/lib/verticals";
import { searchPages } from "@/lib/search-pages";
import { aiReceptionist } from "@/lib/ai-receptionist";

interface MenuItem {
  title: string;
  links: {
    text: string;
    url: string;
  }[];
}

interface FooterProps {
  className?: string;
  tagline?: string;
  menuItems?: MenuItem[];
  copyright?: string;
  bottomLinks?: {
    text: string;
    url: string;
  }[];
  locale?: "tr" | "en";
}

const Footer = ({
  className,
  tagline = "Salonunuzun tüm operasyonunu tek platformdan güvenle yönetin.",
  menuItems = [
    {
      title: "Çözümler",
      links: [
        ...verticals.map((vertical) => ({ text: vertical.tr.name, url: `/${vertical.tr.slug}` })),
        ...searchPages.map((page) => ({ text: page.name, url: `/${page.slug}` })),
        { text: "Yapay Zekâ Resepsiyonist", url: `/${aiReceptionist.tr.slug}` },
      ],
    },
    {
      title: "Destek",
      links: [
        { text: "Blog", url: "/blog" },
        { text: "SSS", url: "/faq" },
        { text: "Destek ekibi", url: "/contact" },
      ],
    },
  ],
  copyright = "© 2026 Velora. Tüm hakları saklıdır.",
  bottomLinks = [
    { text: "KVKK & Gizlilik", url: "/legal/kvkk" },
    { text: "Kullanım Şartları", url: "/legal/kullanim-kosullari" },
    { text: "Mesafeli Satış Sözleşmesi", url: "/legal/mesafeli-satis-sozlesmesi" },
    { text: "İade / İptal Politikası", url: "/legal/iade-iptal-politikasi" },
  ],
  locale = "tr",
}: FooterProps) => {
  const isEnglish = locale === "en";
  const localizedTagline = isEnglish ? "Manage your entire salon easily from one dashboard." : tagline;
  const localizedMenuItems = isEnglish
    ? [
        {
          title: "Solutions",
          links: [
            ...verticals.map((vertical) => ({ text: vertical.en.name, url: `/en/${vertical.en.slug}` })),
            { text: "AI Receptionist", url: `/en/${aiReceptionist.en.slug}` },
          ],
        },
        {
          title: "Support",
          links: [
            { text: "Blog", url: "/en/blog" },
            { text: "FAQ", url: "/en/#faq" },
            { text: "Contact our team", url: "mailto:hello@veloraappy.com" },
          ],
        },
      ]
    : menuItems;
  const localizedCopyright = isEnglish ? "© 2026 Velora. All rights reserved." : copyright;
  const localizedBottomLinks = isEnglish
    ? [
        { text: "Privacy policy", url: "/en/legal/privacy-policy" },
        { text: "Terms of use", url: "/en/legal/terms-of-use" },
        { text: "Distance sales agreement", url: "/en/legal/distance-sales-agreement" },
        { text: "Refund and cancellation policy", url: "/en/legal/refund-cancellation-policy" },
      ]
    : bottomLinks;
  return (
    <section
      className={cn(
        "bg-stone-900 py-16 text-primary-foreground sm:py-20 md:py-24",
        className
      )}
    >
      <div className="container">
        <footer className="space-y-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-3 lg:justify-start">
                <Image src="/Velora_white.png" alt="Velora logo" width={85} height={85} />
              </div>
              <p className="max-w-md text-sm text-white/85">{localizedTagline}</p>
            </div>
            {localizedMenuItems.map((section, sectionIdx) => (
              <div key={sectionIdx} className="space-y-4">
                <h3 className="text-base font-semibold text-white">
                  {section.title}
                </h3>
                <ul className="space-y-3 text-sm text-white/70">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="font-medium transition hover:text-white"
                    >
                      <a href={link.url}>{link.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-white">{isEnglish ? "Contact" : "İletişim"}</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="font-medium transition hover:text-white">
                  <a href="mailto:hello@veloraappy.com">hello@veloraappy.com</a>
                </li>
                <li className="font-medium transition hover:text-white">
                  <a href="tel:+908508401762">+90 850 840 17 62</a>
                </li>
              </ul>
            </div>
            <Image src='/logo_band_colored@3x.png' alt={isEnglish ? "Payment provider logos" : "iyzico, Mastercard ve Visa logoları"} width={800} height={800} />
          </div>
          <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-sm font-medium text-white/70 md:flex-row md:items-center">
            <div>
              <p>{localizedCopyright}</p>
              <p>Serdar Ziya Akova</p>
            </div>
            <ul className="flex flex-wrap gap-4">
              {localizedBottomLinks.map((link, linkIdx) => (
                <li
                  key={linkIdx}
                  className="underline underline-offset-2 transition hover:text-white"
                >
                  <a href={link.url}>{link.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
};

export { Footer };
