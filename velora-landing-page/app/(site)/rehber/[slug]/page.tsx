import { redirect } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Renamed to /blog/[slug]. Kept as a safety-net redirect alongside the
// permanent redirect in next.config.ts — this route should be deleted once deployed.
export default async function DeprecatedRehberPost({ params }: PageProps) {
  const { slug } = await params;
  redirect(`/blog/${slug}`);
}
