import { extras } from "./Extras";
import Gallery from "./Gallery";
import { BookButton, Footer, Ordered, Stars, type TemplateProps, Visit, writtenReviews } from "./parts";
import ReviewButton from "./ReviewButton";
import SalonName from "./SalonName";
import ServiceMenu from "./ServiceMenu";
import { photoRows } from "./view";

/** "Menu": the prices are on screen from the first second, the salon's card stays beside them. */
export default function Menu({ data, view }: TemplateProps) {
  const { site, salon } = data;
  const { t } = view;
  const reviews = writtenReviews(data.reviews);
  return (
    <div className="menukart">
      {view.isPreview ? <p className="preview-note">{t.preview}</p> : null}
      <div className="m-split">
        <header className="m-card" data-photo={site.cover_url ? true : undefined}>
          {site.cover_url ? <div className="m-photo"><img src={site.cover_url} alt={view.photoAlt} fetchPriority="high" /></div> : null}
          <div className="m-title">
            <h1 data-long={salon.name.length > 22 || undefined}><SalonName data={data} on="field" /></h1>
            {site.tagline ? <p className="m-tagline">{site.tagline}</p> : null}
            <p className="m-facts">
              {view.area ? <span>{view.area}</span> : null}
              {view.todayLine ? <span>{view.todayLine}</span> : null}
            </p>
          </div>
          <BookButton view={view} />
        </header>

        <main className="m-page">
          <Ordered site={site} sections={{
            services: data.services.length ? (
              <section id="hizmetler" className="m-services">
                <h2>{t.services}</h2>
                {view.canBook ? <p className="m-hint">{t.pick}</p> : null}
                <ServiceMenu groups={view.groups} t={t} language={site.language} bookHref={view.bookHref} canBook={view.canBook} telHref={view.telHref} />
              </section>
            ) : null,
            about: site.about ? (
              <section id="hakkimizda" className="m-about">
                <h2>{t.about}</h2>
                <p>{site.about}</p>
              </section>
            ) : null,
            gallery: site.gallery_urls.length ? (
              <section id="fotograflar" className="m-gallery">
                <h2 className="sr">{t.photos}</h2>
                <Gallery photos={site.gallery_urls} rows={photoRows(site.gallery_urls.length)} name={view.photoAlt} t={t} />
              </section>
            ) : null,
            reviews: (
              <section id="yorumlar" className="m-reviews">
                <div className="reviews-head">
                  <h2>{t.reviews}</h2>
                  <ReviewButton slug={salon.slug} googleHref={site.google_review_url} t={t} />
                </div>
                {reviews.length ? <ul>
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
              <section id="iletisim" className="m-visit">
                <h2>{t.visit}</h2>
                <Visit data={data} view={view} />
              </section>
            ),
            ...extras({ data, view }),
          }} />
          <Footer data={data} view={view} on="page" />
        </main>
      </div>
    </div>
  );
}
