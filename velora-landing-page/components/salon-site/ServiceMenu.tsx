"use client";

import { useEffect, useRef, useState } from "react";

import type { SiteService } from "@/lib/salon-site";
import { duration, money } from "./money";
import type { SiteCopy } from "./view";

type Props = {
  groups: { name: string; items: SiteService[] }[];
  t: SiteCopy;
  language: "tr" | "en";
  bookHref: string;
  canBook: boolean;
  telHref: string | null;
};

/** The price list is the first step of booking: tap services, see the total, go straight to choosing a time. */
export default function ServiceMenu({ groups, t, language, bookHref, canBook, telHref }: Props) {
  const [picked, setPicked] = useState<string[]>([]);
  const [heroGone, setHeroGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const all = groups.flatMap((group) => group.items);
  const chosen = all.filter((service) => picked.includes(service.id));
  // A long list opens on its first groups only, so photos and address stay within reach.
  const openCount = all.length > 16 ? 2 : groups.length;

  useEffect(() => {
    const hero = document.querySelector("[data-hero-action]");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setHeroGone(!entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const toggle = (id: string) =>
    setPicked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  const totalMinutes = chosen.reduce((sum, service) => sum + (service.duration_min ?? 0), 0);
  const priced = chosen.every((service) => service.price != null) && new Set(chosen.map((s) => s.currency)).size === 1;
  const total = priced && chosen.length ? money(chosen.reduce((sum, s) => sum + Number(s.price), 0), chosen[0].currency, language) : null;
  const href = chosen.length
    ? `${bookHref}${bookHref.includes("?") ? "&" : "?"}services=${chosen.map((s) => s.id).join(",")}`
    : bookHref;

  return (
    <div ref={root} className="menu">
      {groups.map((group, index) => (
        <details key={group.name} className="menu-group" open={index < openCount}>
          <summary>
            <h3>{group.name}</h3>
            <span className="menu-count">{group.items.length}</span>
          </summary>
          <ul>
            {group.items.map((service) => {
              const active = picked.includes(service.id);
              const inner = (
                <>
                  <span className="row-main">
                    <span className="row-name">{service.name}</span>
                    {service.description ? <span className="row-text">{service.description}</span> : null}
                  </span>
                  <span className="row-time">{service.duration_min ? duration(service.duration_min, t) : ""}</span>
                  <span className="row-price">{service.price != null ? money(Number(service.price), service.currency, language) : t.from}</span>
                  {canBook ? (
                    <span className="row-mark" aria-hidden>
                      <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d={active ? "M4.5 10.5l3.5 3.5 7.5-8" : "M10 4.5v11M4.5 10h11"} />
                      </svg>
                    </span>
                  ) : null}
                </>
              );
              return (
                <li key={service.id}>
                  {canBook ? (
                    <button type="button" className="row" aria-pressed={active} onClick={() => toggle(service.id)}>{inner}</button>
                  ) : (
                    <div className="row">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </details>
      ))}

      <div className="tray" data-open={chosen.length > 0 || undefined} data-idle={(heroGone && !chosen.length) || undefined}>
        {chosen.length ? (
          <>
            <p aria-live="polite">
              <strong>{total ?? `${chosen.length} ${t.selected}`}</strong>
              <span>{[total ? `${chosen.length} ${t.selected}` : "", totalMinutes ? duration(totalMinutes, t) : ""].filter(Boolean).join(" · ")}</span>
            </p>
            <button type="button" className="tray-clear" onClick={() => setPicked([])} aria-label={t.clear}>
              <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M5 5l10 10M15 5L5 15" /></svg>
            </button>
            <a className="button" href={href}>{t.chooseTime}</a>
          </>
        ) : canBook ? (
          <a className="button" href={bookHref}>{t.book}</a>
        ) : telHref ? (
          <a className="button" href={telHref}>{t.call}</a>
        ) : null}
      </div>
    </div>
  );
}
