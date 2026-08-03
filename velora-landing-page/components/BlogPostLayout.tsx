import Link from "next/link";
import Script from "next/script";
import { ArrowRight, Clock } from "lucide-react";

import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { HelpCenter } from "@/components/HelpCenter";
import Navigation from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { aiReceptionist } from "@/lib/ai-receptionist";
import { blogPosts, getReadingTime, type BlogPost } from "@/lib/blog-posts";
import { verticals } from "@/lib/verticals";

interface BlogPostLayoutProps {
  post: BlogPost;
  locale: "tr" | "en";
  canonicalUrl: string;
}

const copy = {
  tr: {
    byline: "Velora Ekibi",
    readingTimeSuffix: (minutes: number) => `${minutes} dk okuma`,
    dateLocale: "tr-TR",
    related: "İlginizi çekebilir",
    blogPath: "blog",
    ctaTitle: "Salonunuzu daha verimli yönetmeye bugün başlayın.",
    ctaSubtitle: "Velora ile operasyonunuzu sadeleştirin, ekibinizin verimliliğini ve müşteri deneyimini güçlendirin.",
    ctaButton: "Ücretsiz başlayın",
  },
  en: {
    byline: "Velora Team",
    readingTimeSuffix: (minutes: number) => `${minutes} min read`,
    dateLocale: "en-US",
    related: "You might also like",
    blogPath: "en/blog",
    ctaTitle: "Start running your salon more efficiently today.",
    ctaSubtitle: "Simplify your operations and strengthen your team's efficiency and client experience with Velora.",
    ctaButton: "Get started",
  },
} as const;

const BlogPostLayout = ({ post, locale, canonicalUrl }: BlogPostLayoutProps) => {
  const t = copy[locale];
  const item = post[locale];

  const formatDate = (isoDate: string) =>
    new Date(isoDate).toLocaleDateString(t.dateLocale, { day: "numeric", month: "long", year: "numeric" });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.metaDescription,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { "@type": "Organization", name: "Velora" },
    publisher: {
      "@type": "Organization",
      name: "Velora",
      logo: { "@type": "ImageObject", url: "https://veloraappy.com/Velora.png" },
    },
    mainEntityOfPage: canonicalUrl,
  };

  const relatedPosts = (item.relatedSlugs ?? [])
    .map((id) => blogPosts.find((related) => related.id === id))
    .filter((related): related is BlogPost => Boolean(related));

  const relatedVerticals = (item.relatedVerticalIds ?? [])
    .map((id) => verticals.find((vertical) => vertical.id === id))
    .filter((vertical): vertical is NonNullable<typeof vertical> => Boolean(vertical));

  const hasRelated = item.relatedAiReceptionist || relatedPosts.length > 0 || relatedVerticals.length > 0;

  return (
    <div className="overflow-x-hidden bg-background" lang={locale}>
      <Script
        id={`schema-article-${item.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navigation locale={locale} />
      </div>

      <main className="px-4 py-16 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl">
          <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">
            {item.category}
          </Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{item.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{t.byline}</span>
            <span>{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {t.readingTimeSuffix(getReadingTime(item))}
            </span>
          </div>

          <p className="mt-8 text-lg leading-8 text-foreground">{item.intro}</p>

          <div className="mt-10 space-y-10">
            {item.sections.map((section) => (
              <section key={section.heading} className="space-y-4 border-l-2 border-violet-100 pl-6">
                <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-base leading-8 text-foreground">
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="list-disc space-y-2 pl-6 text-base leading-8 text-foreground">
                    {section.list.map((listItem, index) => (
                      <li key={index}>{listItem}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          {hasRelated ? (
            <div className="mt-16 space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">{t.related}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {item.relatedAiReceptionist ? (
                  <Link href={locale === "en" ? `/en/${aiReceptionist.en.slug}` : `/${aiReceptionist.tr.slug}`}>
                    <Card className="h-full rounded-2xl border border-black/5 bg-secondary/40 shadow-sm transition hover:shadow-md">
                      <CardContent className="flex h-full items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-gray-900">{aiReceptionist[locale].h1}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-violet-600" />
                      </CardContent>
                    </Card>
                  </Link>
                ) : null}
                {relatedVerticals.map((vertical) => (
                  <Link
                    key={vertical.id}
                    href={locale === "en" ? `/en/${vertical.en.slug}` : `/${vertical.tr.slug}`}
                  >
                    <Card className="h-full rounded-2xl border border-black/5 bg-secondary/40 shadow-sm transition hover:shadow-md">
                      <CardContent className="flex h-full items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-gray-900">{vertical[locale].h1}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-violet-600" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.id} href={`/${t.blogPath}/${relatedPost[locale].slug}`}>
                    <Card className="h-full rounded-2xl border border-black/5 bg-white shadow-sm transition hover:shadow-md hover:bg-secondary">
                      <CardContent className="flex h-full items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-gray-900">{relatedPost[locale].title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-violet-600" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </article>
      </main>

      <CallToAction locale={locale} title={t.ctaTitle} subtitle={t.ctaSubtitle} buttonText={t.ctaButton} />
      <HelpCenter locale={locale} />
      <Footer locale={locale} />
    </div>
  );
};

export { BlogPostLayout };
