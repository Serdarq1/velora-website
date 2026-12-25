import type { CSSProperties } from "react";

import { extras } from "./Extras";
import Gallery from "./Gallery";
import { splitWords } from "./name-lines";
import { BookButton, Footer, Ordered, Sections, Stars, type TemplateProps, Visit, writtenReviews } from "./parts";
import ReviewButton from "./ReviewButton";
import SalonName from "./SalonName";
import ServiceMenu from "./ServiceMenu";
import { photoRows } from "./view";

/** "Magazine": the name is the masthead, the photo a framed portrait with the words set beside it. */
export default function Dergi({ data, view }: TemplateProps) {
  const { site, salon } = data;
  const { t } = view;
  const reviews = writtenReviews(data.reviews);
  const lines = splitWords(salon.name.trim().replace(/\s+/g, " "), salon.name.length > 20 ? 2 : 1);
  const longest = Math.max(...lines.map((line) => line.length), 5);
  return (
    <div className="dergi">
      {view.isPreview ? <p className="preview-note">{t.preview}</p> : null}
      <header className="d-hero wrap" data-photo={site.cover_url ? true : undefined}>
        <Sections data={data} view={view} />
        <h1 style={{ "--chars": longest, "--lines": lines.length } as CSSProperties}>
          <SalonName data={data} on="page">{lines.map((line, index) => <span key={index}>{line} </span>)}</SalonName>
        </h1>
        <div className="d-spread">
          <div className="d-left">
            {site.tagline ? <p className="d-tagline">{site.tagline}</p> : null}
            <BookButton view={view} />
          </div>
          {site.cover_url ? <div className="d-photo"><img src={site.cover_url} alt={view.photoAlt} fetchPriority="high" /></div> : null}
          <p className="d-facts">
            {view.area ? <span>{view.area}</span> : null}
            {view.todayLine ? <span>{view.todayLine}</span> : null}
          </p>
        </div>
      </header>

      <main>
        <Ordered site={site} sections={{
          about: site.about ? (
            <section id="hakkimizda" className="d-about wrap plain">
              <h2 className="sr">{t.about}</h2>
              <p>{site.about}</p>
            </section>
          ) : null,
          services: data.services.length ? (
            <section id="hizmetler" className="d-services">
              <div className="wrap">
                <h2>{t.services}</h2>
                {view.canBook ? <p className="d-hint">{t.pick}</p> : null}
                <ServiceMenu groups={view.groups} t={t} language={site.language} bookHref={view.bookHref} canBook={view.canBook} telHref={view.telHref} />
              </div>
            </section>
          ) : null,
          gallery: site.gallery_urls.length ? (
            <section id="fotograflar" className="d-gallery wrap plain">
              <h2 className="sr">{t.photos}</h2>
              <Gallery photos={site.gallery_urls} rows={photoRows(site.gallery_urls.length)} name={view.photoAlt} t={t} />
            </section>
          ) : null,
          reviews: (
            <section id="yorumlar" className="d-reviews wrap plain">
              <div className="reviews-head">
                <h2>{t.reviews}</h2>
                <ReviewButton slug={salon.slug} googleHref={site.google_review_url} t={t} />
              </div>
              {reviews.length ? <ul data-count={Math.min(reviews.length, 3)}>
                {reviews.map((review, index) => (
                  <li key={index}>
                    <blockquote>{review.comment}</blockquote>
                    <p><Stars value={review.rating} label={t.stars} /><span>{review.name}</span></p>
                  </li>
                ))}
              </ul> : null}
            </section>
          ),
          visit: (
            <section id="iletisim" className="d-visit">
              <div className="wrap">
                <h2>{t.visit}</h2>
                <Visit data={data} view={view} />
              </div>
            </section>
          ),
          ...extras({ data, view }, "wrap plain"),
        }} />
      </main>
      <Footer data={data} view={view} on="page" />
    </div>
  );
}
