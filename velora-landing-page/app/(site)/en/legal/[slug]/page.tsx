import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { englishLegalDocuments, type EnglishLegalDocumentSlug } from "@/lib/legal-en";
import { notFound } from "next/navigation";

type PageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return Object.keys(englishLegalDocuments).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const document = englishLegalDocuments[params.slug as EnglishLegalDocumentSlug];

  if (!document) {
    return {};
  }

  return {
    title: document.title,
    alternates: { canonical: `https://www.veloraappy.com/en/legal/${params.slug}` },
  };
}

export default function EnglishLegalDocumentPage({ params }: PageProps) {
  const document = englishLegalDocuments[params.slug as EnglishLegalDocumentSlug];

  if (!document) {
    notFound();
  }

  return <LegalPage title={document.title} content={document.content} locale="en" />;
}
