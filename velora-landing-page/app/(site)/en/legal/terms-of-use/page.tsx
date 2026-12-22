import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { englishLegalDocuments } from "@/lib/legal-en";

const document = englishLegalDocuments["terms-of-use"];

export const metadata: Metadata = {
  title: document.title,
  alternates: { canonical: "https://www.veloraappy.com/en/legal/terms-of-use" },
};

export default function TermsOfUsePage() {
  return <LegalPage title={document.title} content={document.content} locale="en" />;
}
