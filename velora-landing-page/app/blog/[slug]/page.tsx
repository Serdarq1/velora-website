import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostLayout } from "@/components/BlogPostLayout";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog-posts";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.tr.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug("tr", slug);

  if (!post) {
    return {};
  }

  const canonical = `https://www.veloraappy.com/blog/${post.tr.slug}`;

  return {
    title: post.tr.seoTitle,
    description: post.tr.metaDescription,
    alternates: {
      canonical,
      languages: {
        "tr-TR": canonical,
        en: `https://www.veloraappy.com/en/blog/${post.en.slug}`,
        "x-default": canonical,
      },
    },
    openGraph: {
      type: "article",
      title: `${post.tr.seoTitle} | Velora`,
      description: post.tr.metaDescription,
      url: canonical,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug("tr", slug);

  if (!post) {
    notFound();
  }

  return <BlogPostLayout post={post} locale="tr" canonicalUrl={`https://www.veloraappy.com/blog/${post.tr.slug}`} />;
}
