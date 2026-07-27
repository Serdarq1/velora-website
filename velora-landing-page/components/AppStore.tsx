import Image from 'next/image'
import React from 'react'
import { cn } from '@/lib/utils'

export const AppStore = ({
  locale = "tr",
  className,
}: {
  locale?: "tr" | "en";
  className?: string;
}) => {
  const isEnglish = locale === "en";

  return (
    <div className={cn("mt-16 flex w-full flex-wrap items-center justify-center gap-3", className)}>
        {/* Both badges are 6000×6000 squares but the Apple pill has more internal padding,
            so it renders ~20% larger to match the Google Play pill's on-screen size. */}
        <a href="https://apps.apple.com/tr/app/velora/id6762641928" target="_blank" rel="noreferrer">
          <Image
            src={isEnglish ? "/appstoredownload_english.png" : "/appstoredownload_turkish.png"}
            alt={isEnglish ? "Download on the App Store" : "App Store'dan indir"}
            width={210}
            height={210}
          />
        </a>
        <a href="https://play.google.com/store/apps/details?id=com.veloraappy.dashboard.twa" target="_blank" rel="noreferrer">
          <Image
            src={isEnglish ? "/googleplaydownload_english.png" : "/googleplaydownload_turkish.png"}
            alt={isEnglish ? "Get it on Google Play" : "Google Play'den indirin"}
            width={175}
            height={175}
          />
        </a>
    </div>
  )
}
