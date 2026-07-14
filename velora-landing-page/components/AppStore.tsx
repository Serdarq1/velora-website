import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export const AppStore = ({ locale = "tr" }: { locale?: "tr" | "en" }) => {
  const isEnglish = locale === "en";

  return (
    <div className="w-full flex justify-center mt-16">
        <Link href="https://apps.apple.com/tr/app/velora/id6762641928">
            <Image
              src={isEnglish ? "/appstoredownload_english.png" : "/appstoredownload_turkish.png"}
              alt={isEnglish ? "Download on the App Store" : "App Store'dan indir"}
              className="justify-center"
              width={175}
              height={175}
            />
        </Link>
    </div>
  )
}
