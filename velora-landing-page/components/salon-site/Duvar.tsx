import { extras } from "./Extras";
import Gallery from "./Gallery";
import { BookButton, Footer, Ordered, Sections, Stars, type TemplateProps, Visit, writtenReviews } from "./parts";
import ReviewButton from "./ReviewButton";
import SalonName from "./SalonName";
import ServiceMenu from "./ServiceMenu";
import { photoRows } from "./view";

/** "Wall": columns of the salon's work stand on both sides of its name. */
export default function Duvar({ data, view }: TemplateProps) {
  const { site, salon } = data;
  const { t } = view;
  const reviews = writtenReviews(data.reviews);
  const photos = [...(site.cover_url ? [site.cover_url] : []), ...site.gallery_urls];
  // Four photos on the wall; with a single one, it stands on the right alone. The rest go to the gallery.
  const wall = photos.slice(0, 4);
  const columns = wall.length < 2 ? [[], wall] : wall.length < 4 ? [wall.slice(1, 2), [wall[0], ...wall.slice(2)]] : [[wall[1], wall[2]], [wall[0], wall[3]]];
  const rest = photos.slice(4);
  const shown = { ...data, site: { ...site, gallery_urls: rest } };
  return (
    <div className="duvar">
      {view.isPreview ? <p className="preview-note">{t.preview}</p> : null}
      <header className="w-hero" data-photos={wall.length}>
        {columns.map((column, side) => column.length ? (
          <div key={side} className={side ? "w-column w-right" : "w-column w-left"}>
            {column.map((photo) => (
              <div key={photo} className="w-photo"><img src={photo} alt={view.photoAlt} fetchPriority={photo === site.cover_url ? "high" : undefined} /></div>
            ))}
          </div>
        ) : null)}
        <div className="w-panel">
          <Sections data={shown} view={view} />
          <div className="w-title">
            <h1 data-long={salon.name.length > 22 || undefined}><SalonName data={data} on="field" /></h1>
            {site.tagline ? <p className="w-tagline">{site.tagline}</p> : null}
            <BookButton view={view} />
          </div>
          <p className="w-facts">
            {view.area ? <span>{view.area}</span> : null}
            {view.todayLine ? <span>{view.todayLine}</span> : null}
          </p>
        </div>
      </header>

      <main>
        <Ordered site={site} sections={{
          about: site.about ? (
            <section id="hakkimizda" className="w-about wrap plain">
              <h2 className="sr">{t.about}</h2>
              <p>{site.about}</p>
            </section>
          ) : null,
          services: data.services.length ? (
            <section id="hizmetler" className="w-services wrap plain">
              <h2>{t.services}</h2>
              {view.canBook ? <p className="w-hint">{t.pick}</p> : null}
              <ServiceMenu groups={view.groups} t={t} language={site.language} bookHref={view.bookHref} canBook={view.canBook} telHref={view.telHref} />
            </section>
          ) : null,
          gallery: rest.length ? (
            <section id="fotograflar" className="w-gallery">
              <h2 className="sr">{t.photos}</h2>
              <Gallery photos={rest} rows={photoRows(rest.length)} name={view.photoAlt} t={t} />
            </section>
          ) : null,
          reviews: (
            <section id="yorumlar" className="w-reviews wrap plain">
              <div className="reviews-head">
                <h2>{t.reviews}</h2>
                <ReviewButton slug={salon.slug} googleHref={site.google_review_url} t={t} />
              </div>
              {reviews.length ? <ul data-few={reviews.length < 3 || undefined}>
                {reviews.map((review, index) => (
                  <li key={index}>
                    <Stars value={review.rating} label={t.stars} />
                    <blockquote>{review.comment}</blockquote>
                    <p>{review.name}</p>
                  </li>
                ))}
              </ul> : null}
            </section>
          ),
          visit: (
            <section id="iletisim" className="w-visit">
              <div>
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
