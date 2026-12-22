import type { Metadata } from "next";

// Salon websites belong to the salon: no Velora tracking, branding or structured data here.
export const metadata: Metadata = { metadataBase: new URL("https://www.veloraappy.com") };

export default function SalonLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
