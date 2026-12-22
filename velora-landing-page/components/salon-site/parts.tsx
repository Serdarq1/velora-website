import { Fragment, type ReactNode } from "react";
import { FaInstagram } from "react-icons/fa6";

import type { SalonSite, SectionKey, SiteReview } from "@/lib/salon-site";
import SalonName from "./SalonName";
import { sectionOrder, type SiteView } from "./view";

export type TemplateProps = { data: SalonSite; view: SiteView };

export function BookButton({ view }: { view: SiteView }) {
  if (view.canBook) return <a className="button" data-hero-action href={view.bookHref}>{view.t.book}</a>;
  return view.telHref ? <a className="button" data-hero-action href={view.telHref}>{view.t.call}</a> : null;
}

/** The page's sections in the owner's order. */
export function Ordered({ site, sections }: { site: SalonSite["site"]; sections: Partial<Record<SectionKey, ReactNode>> }) {
  return sectionOrder(site).map((key) => <Fragment key={key}>{sections[key]}</Fragment>);
}

export function Sections({ data, view }: TemplateProps) {
  const { t } = view;
  const links: Partial<Record<SectionKey, [string, string]>> = {
    services: data.services.length ? ["#hizmetler", t.services] : undefined,
    gallery: data.site.gallery_urls.length ? ["#fotograflar", t.photos] : undefined,
    reviews: ["#yorumlar", t.reviews],
    visit: ["#iletisim", t.visit],
  };
  return (
    <nav aria-label={t.menu}>
      {sectionOrder(data.site).map((key) => links[key] ? <a key={key} href={links[key][0]}>{links[key][1]}</a> : null)}
    </nav>
  );
}

/** Only reviews with words: a lone row of stars tells a client nothing. */
export const writtenReviews = (reviews: SiteReview[]) => reviews.filter((review) => review.comment?.trim());

export function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className="stars" role="img" aria-label={`${value} ${label}`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 20 20" width="16" height="16" fill={n <= value ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <path d="M10 2.4l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2L2.500 7.900l5.200-.7z" />
        </svg>
      ))}
    </span>
  );
}

export function Visit({ data, view }: TemplateProps) {
  const { t } = view;
  const { salon, site } = data;
  return (
    <>
      <div className="visit-place">
        {salon.address || view.area ? (
          <address>
            {salon.address ? <span>{salon.address}</span> : null}
            {view.area ? <span>{view.area}</span> : null}
          </address>
        ) : null}
        <ul className="visit-links">
          {view.mapHref ? <li><a href={view.mapHref} target="_blank" rel="noopener noreferrer">{t.map}</a></li> : null}
          {view.telHref ? <li><a href={view.telHref}>{salon.phone}</a></li> : null}
          {view.instagramHref ? <li><a href={view.instagramHref} target="_blank" rel="noopener noreferrer"><FaInstagram size={20} aria-hidden />@{site.instagram_handle}</a></li> : null}
        </ul>
      </div>
      {view.week.length ? (
        <table className="hours">
          <caption className="sr">{t.hours}</caption>
          <tbody>
            {view.week.map((row) => (
              <tr key={row.day} data-today={row.today || undefined}>
                <th scope="row">{row.day}</th>
                <td>{row.label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </>
  );
}

export function Footer({ data, view, on }: TemplateProps & { on: "page" | "ink" }) {
  const { t } = view;
  const mark = <span className="made-logo" role="img" aria-label="Velora" />;
  return (
    <footer className="foot">
      <span className="foot-name"><SalonName data={data} on={on} /></span>
      {data.site.show_velora_link ? (
        <a className="made" href={view.madeHref}>{data.site.language === "tr" ? <>{mark}<span>{t.made}</span></> : <><span>{t.made}</span>{mark}</>}</a>
      ) : null}
      {view.canBook ? <a className="foot-book" href={view.bookHref}>{t.book}</a> : null}
    </footer>
  );
}
