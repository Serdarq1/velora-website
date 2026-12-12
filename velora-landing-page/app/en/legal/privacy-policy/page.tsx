import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { englishLegalDocuments } from "@/lib/legal-en";

const document = englishLegalDocuments["privacy-policy"];

export const metadata: Metadata = {
  title: document.title,
  alternates: { canonical: "https://www.veloraappy.com/en/legal/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <LegalPage title={document.title} content={document.content} locale="en" />;
}
