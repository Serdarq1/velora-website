import Image from 'next/image'
import React from 'react'

export const AppStore = ({ locale = "tr" }: { locale?: "tr" | "en" }) => {
  const isEnglish = locale === "en";

  return (
    <div className="mt-16 flex w-full flex-wrap justify-center gap-3">
        <a href="https://apps.apple.com/tr/app/velora/id6762641928" target="_blank" rel="noreferrer">
          <Image
            src={isEnglish ? "/appstoredownload_english.png" : "/appstoredownload_turkish.png"}
            alt={isEnglish ? "Download on the App Store" : "App Store'dan indir"}
            width={175}
            height={175}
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
