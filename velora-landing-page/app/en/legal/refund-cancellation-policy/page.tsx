import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { englishLegalDocuments } from "@/lib/legal-en";

const document = englishLegalDocuments["refund-cancellation-policy"];

export const metadata: Metadata = {
  title: document.title,
  alternates: { canonical: "https://www.veloraappy.com/en/legal/refund-cancellation-policy" },
};

export default function RefundCancellationPolicyPage() {
  return <LegalPage title={document.title} content={document.content} locale="en" />;
}
