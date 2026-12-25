import { extras } from "./Extras";
import Gallery from "./Gallery";
import { BookButton, Footer, Ordered, Sections, Stars, type TemplateProps, Visit, writtenReviews } from "./parts";
import ReviewButton from "./ReviewButton";
import SalonName from "./SalonName";
import ServiceMenu from "./ServiceMenu";
import { photoRows } from "./view";

/** "Shop window": the salon's own photo stands tall beside its name, nothing printed over it. */
export default function Vitrin({ data, view }: TemplateProps) {
  const { site, salon } = data;
  const { t } = view;
  const reviews = writtenReviews(data.reviews);
  return (
    <div className="vitrin">
      {view.isPreview ? <p className="preview-note">{t.preview}</p> : null}
      <header className="v-hero" data-photo={site.cover_url ? true : undefined}>
        <div className="v-panel">
          <Sections data={data} view={view} />
          <div className="v-title">
            <h1 data-long={salon.name.length > 22 || undefined}><SalonName data={data} on="field" /></h1>
            {site.tagline ? <p className="v-tagline">{site.tagline}</p> : null}
            <div className="v-action">
              <BookButton view={view} />
              <p>
                {view.area ? <span>{view.area}</span> : null}
                {view.todayLine ? <span>{view.todayLine}</span> : null}
              </p>
            </div>
          </div>
        </div>
        {site.cover_url ? <div className="v-photo"><img src={site.cover_url} alt={view.photoAlt} fetchPriority="high" /></div> : null}
      </header>

      <main>
        <Ordered site={site} sections={{
          about: site.about ? (
            <section id="hakkimizda" className="v-about wrap plain">
              <h2 className="sr">{t.about}</h2>
              <p>{site.about}</p>
            </section>
          ) : null,
          services: data.services.length ? (
            <section id="hizmetler" className="v-services wrap plain">
              <div className="v-side">
                <h2>{t.services}</h2>
                {view.canBook ? <p>{t.pick}</p> : null}
              </div>
              <ServiceMenu groups={view.groups} t={t} language={site.language} bookHref={view.bookHref} canBook={view.canBook} telHref={view.telHref} />
            </section>
          ) : null,
          gallery: site.gallery_urls.length ? (
            <section id="fotograflar" className="v-gallery">
              <h2 className="sr">{t.photos}</h2>
              <Gallery photos={site.gallery_urls} rows={photoRows(site.gallery_urls.length)} name={view.photoAlt} t={t} />
            </section>
          ) : null,
          reviews: (
            <section id="yorumlar" className="v-reviews wrap plain">
              <div className="reviews-head">
                <h2>{t.reviews}</h2>
                <ReviewButton slug={salon.slug} googleHref={site.google_review_url} t={t} />
              </div>
              {reviews.length ? <ul data-few={reviews.length < 3 || undefined}>
                {reviews.map((review, index) => (
                  <li key={index}>
                    <blockquote>{review.comment}</blockquote>
                    <p><span>{review.name}</span><Stars value={review.rating} label={t.stars} /></p>
                  </li>
                ))}
              </ul> : null}
            </section>
          ),
          visit: (
            <section id="iletisim" className="v-visit">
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
