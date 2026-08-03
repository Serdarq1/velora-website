import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { blogPosts, getReadingTime } from "@/lib/blog-posts";

interface BlogIndexPageProps {
  locale: "tr" | "en";
}

const copy = {
  tr: {
    title: "Blog",
    description:
      "Salon ve güzellik işletmeleri için randevu yönetimi, ekip planlaması, müşteri sadakati ve büyüme üzerine pratik yazılar.",
    readMore: "Devamını okuyun",
    readingTimeSuffix: (minutes: number) => `${minutes} dk okuma`,
    dateLocale: "tr-TR",
    ctaTitle: "Salonunuzu daha verimli yönetmeye bugün başlayın.",
    ctaSubtitle: "Velora ile operasyonunuzu sadeleştirin, ekibinizin verimliliğini ve müşteri deneyimini güçlendirin.",
    ctaButton: "Ücretsiz başlayın",
  },
  en: {
    title: "Blog",
    description:
      "Practical guidance for salons and beauty businesses on bookings, staff planning, client loyalty, and growth.",
    readMore: "Read more",
    readingTimeSuffix: (minutes: number) => `${minutes} min read`,
    dateLocale: "en-US",
    ctaTitle: "Start running your salon more efficiently today.",
    ctaSubtitle: "Simplify your operations and strengthen your team's efficiency and client experience with Velora.",
    ctaButton: "Get started",
  },
} as const;

const BlogIndexPage = ({ locale }: BlogIndexPageProps) => {
  const t = copy[locale];
  const posts = [...blogPosts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  const [featured, ...rest] = posts;

  const formatDate = (isoDate: string) =>
    new Date(isoDate).toLocaleDateString(t.dateLocale, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="overflow-x-hidden bg-background" lang={locale}>
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navigation locale={locale} />
      </div>

      <section className="px-4 pb-6 pt-20 sm:px-6 lg:px-8">
        <SectionIntro title={t.title} description={t.description} />
      </section>

      {featured ? (
        <section className="px-4 pb-10 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-5xl">
            <Link href={`/${locale === "en" ? "en/blog" : "blog"}/${featured[locale].slug}`}>
              <Card className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition hover:shadow-lg">
                <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-violet-400 to-violet-200" />
                <CardContent className="space-y-4 py-8 sm:py-10">
                  <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">
                    {featured[locale].category}
                  </Badge>
                  <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                    {featured[locale].title}
                  </h2>
                  <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
                    {featured[locale].excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-muted-foreground">
                    <span>{formatDate(featured.publishedAt)}</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {t.readingTimeSuffix(getReadingTime(featured[locale]))}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-violet-600">
                      {t.readMore}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </Reveal>
        </section>
      ) : null}

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, index) => (
            <Reveal key={post.id} delay={index * 60}>
              <Link href={`/${locale === "en" ? "en/blog" : "blog"}/${post[locale].slug}`} className="block h-full">
                <Card className="h-full rounded-2xl border border-black/5 bg-white shadow-sm transition hover:shadow-md hover:bg-secondary">
                  <CardContent className="flex h-full flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <Badge variant="outline" className="rounded-full px-2.5 py-0.5 text-xs font-medium">
                        {post[locale].category}
                      </Badge>
                      <h3 className="text-lg font-semibold text-gray-900">{post[locale].title}</h3>
                      <p className="text-sm text-muted-foreground">{post[locale].excerpt}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 text-xs font-medium text-muted-foreground">
                      <span>{formatDate(post.publishedAt)}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {t.readingTimeSuffix(getReadingTime(post[locale]))}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CallToAction locale={locale} title={t.ctaTitle} subtitle={t.ctaSubtitle} buttonText={t.ctaButton} />
      <Footer locale={locale} />
    </div>
  );
};

export { BlogIndexPage };
