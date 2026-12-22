import type { Metadata } from "next";
import "../globals.css";
import { Plus_Jakarta_Sans } from 'next/font/google';
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext']
});

export const metadata: Metadata = {
  title: {
    default: "Velora | Profesyonel Salon Yönetim Platformu",
    template: "%s | Velora",
  },
  description:
    "Randevu, müşteri iletişimi, ekip, stok ve finans yönetimini tek platformda birleştiren profesyonel salon yönetim çözümü.",
  keywords: [
    "salon yönetim yazılımı",
    "randevu programı",
    "kuaför programı",
    "güzellik salonu yazılımı",
    "online randevu sistemi",
    "berber programı",
    "spa yazılımı",
    "salon uygulaması",
    "personel yönetimi",
    "müşteri takip sistemi",
    "randevu yazılımı",
  ],
  authors: [{ name: "Velora" }],
  creator: "Velora",
  metadataBase: new URL("https://www.veloraappy.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.veloraappy.com",
    siteName: "Velora",
    title: "Velora | Profesyonel Salon Yönetim Platformu",
    description:
      "Randevu, müşteri iletişimi, ekip, stok ve finans yönetimini tek platformda birleştiren profesyonel salon yönetim çözümü.",
    images: [
      {
        url: "/Velora.png",
        width: 1200,
        height: 630,
        alt: "Velora Salon Yönetim Yazılımı",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Velora.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.veloraappy.com/#organization",
  name: "Velora",
  url: "https://www.veloraappy.com",
  logo: "https://www.veloraappy.com/Velora.png",
  description:
    "Velora; kuaför, güzellik salonu, berber ve spa işletmeleri için geliştirilmiş profesyonel salon yönetim platformudur.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: "https://www.veloraappy.com/contact",
    availableLanguage: ["Turkish", "English"],
  },
  sameAs: [
    "https://www.instagram.com/appvelora",
    "https://apps.apple.com/tr/app/velora/id6762641928",
    "https://play.google.com/store/apps/details?id=com.veloraappy.dashboard.twa",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Velora",
  url: "https://www.veloraappy.com",
  description: "Randevu, müşteri, ekip, stok ve finans yönetimi tek platformda.",
  inLanguage: "tr-TR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1473996924499831');
fbq('track', 'PageView');`,
          }}
        />
        <script
          id="schema-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body
        className={`${plusJakartaSans.className} antialiased`}
      >
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1473996924499831&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
        <Analytics />
      </body>
      <GoogleAnalytics gaId="G-QMM7KHB33F" />
    </html>
  );
}
