import React from 'react'
import { Features } from './Features'

const Section = ({ locale = "tr" }: { locale?: "tr" | "en" }) => {
  return (
   <main>
        <Features locale={locale} />
    </main>
  )
}

export default Section
