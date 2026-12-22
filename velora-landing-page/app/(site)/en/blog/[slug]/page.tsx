import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostLayout } from "@/components/BlogPostLayout";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog-posts";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.en.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug("en", slug);

  if (!post) {
    return {};
  }

  const canonical = `https://www.veloraappy.com/en/blog/${post.en.slug}`;

  return {
    title: post.en.seoTitle,
    description: post.en.metaDescription,
    alternates: {
      canonical,
      languages: {
        "tr-TR": `https://www.veloraappy.com/blog/${post.tr.slug}`,
        en: canonical,
        "x-default": `https://www.veloraappy.com/blog/${post.tr.slug}`,
      },
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      title: `${post.en.seoTitle} | Velora`,
      description: post.en.metaDescription,
      url: canonical,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function EnglishBlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug("en", slug);

  if (!post) {
    notFound();
  }

  return <BlogPostLayout post={post} locale="en" canonicalUrl={`https://www.veloraappy.com/en/blog/${post.en.slug}`} />;
}
