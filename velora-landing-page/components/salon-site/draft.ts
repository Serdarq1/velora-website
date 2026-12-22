import { useEffect, useRef, useState } from "react";

import type { SalonSite } from "@/lib/salon-site";

type Site = SalonSite["site"];
type Draft = Pick<Site, "tagline" | "about" | "instagram_handle" | "announcement" | "faq">;

const text = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : null);

/** What the owner has typed so far, as the page would show it. The same clean up as the API's for the Instagram name. */
function read(message: Record<string, unknown>): Draft {
  const handle = (text(message.instagram_handle) ?? "").replace(/^(?:https?:\/\/)?(?:www\.)?instagram\.com\//i, "").split("?")[0].replace(/^@+|^\/+|\/+$/g, "");
  return {
    tagline: text(message.tagline),
    about: text(message.about),
    announcement: text(message.announcement),
    instagram_handle: /^[A-Za-z0-9._]{1,30}$/.test(handle) ? handle : null,
    faq: (Array.isArray(message.faq) ? message.faq : [])
      .map((row) => ({ question: text(row?.question) ?? "", answer: text(row?.answer) ?? "" }))
      .filter((row) => row.question || row.answer),
  };
}

/** Shows the part of the page that was just edited. Never scrollIntoView: it would move the dashboard around the frame too. */
function reveal(before: Draft, after: Draft) {
  const changed = (Object.keys(after) as (keyof Draft)[]).find((key) => JSON.stringify(before[key]) !== JSON.stringify(after[key]));
  if (!changed) return;
  let target: Element | null = null;
  if (changed === "faq") {
    const index = after.faq.findIndex((row, i) => JSON.stringify(row) !== JSON.stringify(before.faq[i]));
    const row = document.querySelectorAll<HTMLDetailsElement>("#sss details")[index];
    if (row) row.open = true;
    target = row ?? document.querySelector("#sss");
  } else if (changed === "about" || changed === "instagram_handle") {
    target = document.querySelector(changed === "about" ? "#hakkimizda" : ".visit-links");
  } else {
    scrollTo({ top: 0, behavior: "instant" });
  }
  if (!target) return;
  const { top, bottom, height } = target.getBoundingClientRect();
  if (top < 60 || bottom > innerHeight - 60) scrollTo({ top: scrollY + top - Math.max(80, (innerHeight - height) / 2), behavior: "instant" });
}

/** Inside the dashboard's preview the page follows the owner's typing before anything is saved. Elsewhere it does nothing. */
export function useDraft(data: SalonSite, on: boolean): SalonSite {
  const [draft, setDraft] = useState<Draft | null>(null);
  const shown = useRef<Draft | null>(null);

  useEffect(() => {
    if (!on || parent === window) return;
    const listen = (event: MessageEvent) => {
      if (event.source === parent && event.data?.type === "velora-draft") setDraft(read(event.data));
    };
    addEventListener("message", listen);
    parent.postMessage({ type: "velora-preview-ready" }, "*");
    return () => removeEventListener("message", listen);
  }, [on]);

  useEffect(() => {
    if (!draft) return;
    if (shown.current) reveal(shown.current, draft);
    shown.current = draft;
  }, [draft]);

  return draft ? { ...data, site: { ...data.site, ...draft } } : data;
}
