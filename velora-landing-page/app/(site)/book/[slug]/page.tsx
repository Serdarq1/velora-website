import { redirect } from "next/navigation";

import BookingFlow from "@/components/book/BookingFlow";
import { publishedSiteUrl } from "@/lib/salon-site";

type Props = { params: Promise<{ slug: string }> };

export default async function BookingPage({ params }: Props) {
  const { slug } = await params;
  const url = await publishedSiteUrl(slug);
  if (url) redirect(`${url}/book`);
  return <BookingFlow slug={slug} />;
}
