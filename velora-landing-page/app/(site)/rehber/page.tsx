import { redirect } from "next/navigation";

// Renamed to /blog. Kept as a safety-net redirect alongside the permanent
// redirect in next.config.ts — this route should be deleted once deployed.
export default function DeprecatedRehberIndex() {
  redirect("/blog");
}
