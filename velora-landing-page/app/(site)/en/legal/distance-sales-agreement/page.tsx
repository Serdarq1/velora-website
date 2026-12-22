import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { englishLegalDocuments } from "@/lib/legal-en";

const document = englishLegalDocuments["distance-sales-agreement"];

export const metadata: Metadata = {
  title: document.title,
  alternates: { canonical: "https://www.veloraappy.com/en/legal/distance-sales-agreement" },
};

export default function DistanceSalesAgreementPage() {
  return <LegalPage title={document.title} content={document.content} locale="en" />;
}
